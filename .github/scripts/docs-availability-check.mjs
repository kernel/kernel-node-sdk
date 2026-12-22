// Fails when a docs update adds an API name that isn't confirmed as generally
// available. Run from the docs checkout with MAIN_SHA set; the argument is the
// SDK checkout.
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
const normalize = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
// Compound words anywhere, and single words only when quoted or used as a key.
const names = (text) => [
  ...(text.match(/\w+/g) ?? []).map(normalize).filter((name) => /[a-z0-9]_[a-z0-9]/.test(name)),
  ...[...text.matchAll(/(?<=[`'"])[a-z]\w*(?=[`'"])|\b[a-z]\w*(?=\??: )/g)]
    .map(([name]) => normalize(name))
    .filter((name) => !name.includes('_')),
];
const count = (text) => {
  const counts = new Map();
  for (const name of names(text)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return counts;
};

const sdkNames = new Set();
const limited = new Set();
const sources = globSync('src/resources/**/*.ts', { cwd: sdk });
if (sources.length === 0) throw new Error(`no SDK sources in ${sdk}`);
for (const file of sources) {
  const source = readFileSync(join(sdk, file), 'utf8');
  for (const name of names(source)) sdkNames.add(name);
  for (const [, comment, name] of source.matchAll(/\/\*\*((?:(?!\*\/)[^])*)\*\/\s*(\w+)\??:/g)) {
    if (LIMITED.test(comment.replace(/\s*\n\s*\*\s*/g, ' '))) limited.add(normalize(name));
  }
}

const confirmed = new Set();
const mainPages = git('ls-tree', '-r', '-z', '--name-only', main)
  .split('\0')
  .filter((path) => path.endsWith('.mdx'));
const onMain = new Map(mainPages.map((path) => [path, git('show', `${main}:${path}`)]));
for (const text of onMain.values()) {
  if (LIMITED_PAGE.test(text)) continue;
  for (const line of text.split('\n')) {
    if (LIMITED.test(line) || UNSUPPORTED.test(line)) continue;
    for (const name of names(line)) if (!limited.has(name)) confirmed.add(name);
  }
}
for (const entry of git('log', '--no-merges', '--format=%H %ae', `${main}..HEAD`).split('\n')) {
  const [sha, email] = entry.split(' ');
  if (!sha || email === BOT) continue;
  const added = git('show', '--format=', '--unified=0', sha, '--', '*.mdx').match(/^\+(?!\+\+).*/gm);
  for (const name of names((added ?? []).join('\n'))) confirmed.add(name);
}

const problems = [];
const changed = git('diff', '--name-only', '--no-renames', '-z', main, '--', '*.mdx');
const untracked = git('ls-files', '--others', '--exclude-standard', '-z', '--', '*.mdx');
for (const path of `${changed}${untracked}`.split('\0').filter(Boolean)) {
  if (!existsSync(path)) continue;
  const before = count(onMain.get(path) ?? '');
  for (const [name, uses] of count(readFileSync(path, 'utf8'))) {
    if (sdkNames.has(name) && !confirmed.has(name) && uses > (before.get(name) ?? 0)) {
      problems.push(`${path}: ${name}`);
    }
  }
}
if (problems.length > 0) {
  console.error(`Not confirmed as generally available:\n${problems.join('\n')}`);
  process.exit(1);
}
