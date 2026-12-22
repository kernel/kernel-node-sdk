// Fails when a docs update writes about an API name that isn't confirmed as
// generally available. Run from the docs checkout with MAIN_SHA set; the argument
// is the SDK checkout.
//
// The SDK ships features before they are generally available and usually doesn't
// say so. Only people's writing confirms a name: docs on main, or a commit a
// person pushed to the update branch.
import { execFileSync } from 'node:child_process';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT = '260533166+kernel-internal[bot]@users.noreply.github.com';
const LIMITED =
  /\b((closed|private|public|in) (beta|preview)\b|beta[.:]|early access\b|only (to|for) (org|customer))|\| preview \|/i;
const UNSUPPORTED = /(n't|\bnot|\bno longer) (yet )?(support|accept|available|enabled)/i;
const LIMITED_PAGE = /\b(is|are) in (an? )?((closed|private|public|limited) )?(beta|preview)\b/i;

const sdk = process.argv[2];
const main = process.env.MAIN_SHA;
if (!sdk || !main) throw new Error('usage: MAIN_SHA=<sha> docs-availability-check.mjs <sdk checkout>');

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
// startReplay, StartReplay and start_replay are one name across the SDK languages.
const normalize = (name) => name.replaceAll('_', '').toLowerCase();
// Compound words anywhere, single words only when quoted or used as a key, and
// method calls with their resource, such as browsers.create. Maps each normalized
// name to how it was written.
const names = (text) =>
  new Map(
    [
      ...(text.match(/\w+/g) ?? []).filter((word) => /[a-z0-9](_[a-z0-9]|[A-Z])/.test(word)),
      ...(text.match(/(?<=[`'"])[a-z]\w*(?=[`'"])|\b[a-z]\w*(?=\??: )/g) ?? []),
      ...(text.match(/\w+\.\w+(?=\()/g) ?? []),
    ].map((name) => [normalize(name), name]),
  );

const sdkNames = new Map();
const limited = new Set();
const sources = globSync('src/resources/**/*.ts', { cwd: sdk });
if (sources.length === 0) throw new Error(`no SDK sources in ${sdk}`);
for (const file of sources) {
  const source = readFileSync(join(sdk, file), 'utf8');
  for (const name of names(source)) sdkNames.set(...name);
  let resource = '';
  const declarations =
    /(?:\/\*\*((?:(?!\*\/)[^])*)\*\/\s*)?^ *(export class |async )?(\w+)(\??:|\(| extends)/gm;
  for (const [, comment = '', prefix, word, kind] of source.matchAll(declarations)) {
    const isClass = prefix === 'export class ';
    // The client exposes SearchResource as client.search.
    const name = isClass ? word.replace(/(?<=\w)Resource$/, '') : word;
    if (isClass) resource = name;
    const declared = kind === '(' ? `${resource}.${name}` : name;
    if (kind === '(') sdkNames.set(normalize(declared), declared);
    if (LIMITED.test(comment.replace(/\s*\n\s*\*\s*/g, ' '))) limited.add(normalize(declared));
  }
}
const isLimited = (name) => limited.has(name) || limited.has(name.split('.')[0]);

const isRestriction = (line) => LIMITED.test(line) || UNSUPPORTED.test(line);

const confirmed = new Set();
const mainLines = new Map();
for (const path of git('ls-tree', '-r', '-z', '--name-only', main).split('\0')) {
  if (!path.endsWith('.mdx')) continue;
  const text = git('show', `${main}:${path}`);
  mainLines.set(path, text.split('\n'));
  if (LIMITED_PAGE.test(text)) continue;
  for (const line of text.split('\n')) {
    if (isRestriction(line)) continue;
    for (const name of names(line).keys()) if (!isLimited(name)) confirmed.add(name);
  }
}
const onMain = new Set([...mainLines.values()].flat());
const personLines = new Set();
for (const entry of git('log', '--no-merges', '--format=%H %ae', `${main}..HEAD`).split('\n')) {
  const [sha, email] = entry.split(' ');
  if (!sha || email === BOT) continue;
  const added = new Map();
  const diff = git('show', '--format=', '--unified=0', sha, '--', '*.mdx');
  for (const [, sign, line] of diff.matchAll(/^([+-])(?!\+\+ |-- )(.*)/gm)) {
    // A line that repeats main or states a restriction can stay as a person wrote it,
    // but doesn't confirm its names anywhere else.
    if (onMain.has(line) || isRestriction(line)) {
      if (sign === '+') personLines.add(line);
      continue;
    }
    // Editing a line that only the update branch has doesn't confirm its names.
    for (const name of names(line).keys()) added.set(name, (added.get(name) ?? 0) + (sign === '+' ? 1 : -1));
  }
  for (const [name, lines] of added) if (lines > 0) confirmed.add(name);
}

const problems = new Set();
const changed = git('diff', '--name-only', '--no-renames', '-z', main, '--', '*.mdx');
const untracked = git('ls-files', '--others', '--exclude-standard', '-z', '--', '*.mdx');
for (const path of `${changed}${untracked}`.split('\0').filter(Boolean)) {
  if (!existsSync(path)) continue;
  // Each line on main accounts for one line here, so moving it passes and copying it doesn't.
  const unchanged = new Map();
  for (const line of mainLines.get(path) ?? []) unchanged.set(line, (unchanged.get(line) ?? 0) + 1);
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const left = unchanged.get(line) ?? 0;
    unchanged.set(line, left - 1);
    if (left > 0 || personLines.has(line)) continue;
    for (const [name, written] of names(line)) {
      if (sdkNames.has(name) && !confirmed.has(name)) problems.add(`${path}: ${written}`);
    }
  }
}
if (problems.size > 0) {
  console.error(`Not confirmed as generally available:\n${[...problems].join('\n')}`);
  process.exit(1);
}
