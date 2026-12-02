import { inspect } from 'node:util';
import Kernel, { APIConnectionError, BadRequestError } from '@onkernel/sdk';

function captureLogs() {
  const logger = { debug: jest.fn(), info: jest.fn(), warn: jest.fn(), error: jest.fn() };
  return {
    logger,
    output: () =>
      inspect(
        Object.values(logger).flatMap((level) => level.mock.calls),
        { depth: null },
      ),
  };
}

test('DEBUG keeps request and issued API key data out of logs', async () => {
  const { logger, output } = captureLogs();
  const client = new Kernel({
    apiKey: 'synthetic-client-key',
    logLevel: 'debug',
    logger,
    fetch: async (input, init) => {
      expect(String(input)).toBe('https://api.onkernel.com/org/api_keys');
      expect(init?.method).toBe('POST');
      expect(new Headers(init?.headers).get('authorization')).toBe('Bearer synthetic-override');
      expect(new Headers(init?.headers).get('x-credential')).toBe('synthetic-custom-header');
      expect(JSON.parse(String(init?.body))).toEqual({ name: 'synthetic-request-body' });
      return Response.json(
        { key: 'synthetic-issued-key' },
        {
          status: 201,
          headers: { 'set-cookie': 'session=synthetic-cookie' },
        },
      );
    },
  });

  const { data, response } = await client.apiKeys
    .create(
      { name: 'synthetic-request-body' },
      { headers: { authorization: 'Bearer synthetic-override', 'x-credential': 'synthetic-custom-header' } },
    )
    .withResponse();
  expect(data.key).toBe('synthetic-issued-key');
  expect(response.headers.get('set-cookie')).toBe('session=synthetic-cookie');
  expect(output()).toContain('response parsed');
  expect(output()).toContain('post https://api.onkernel.com succeeded with status 201');
  expect(output()).not.toContain('synthetic-');
});

test.each(['status error', 'connection error', 'stream parse error'])(
  'DEBUG logs safe diagnostics for %s',
  async (mode) => {
    const { logger, output } = captureLogs();
    const client = new Kernel({
      apiKey: 'synthetic-client-key',
      logLevel: 'debug',
      maxRetries: 0,
      logger,
      fetch: async () => {
        if (mode === 'connection error') throw new Error('synthetic-connection-detail');
        if (mode === 'stream parse error') {
          return new Response('data: synthetic-sse-body\n\n', {
            headers: { 'x-credential': 'synthetic-stream-header' },
          });
        }
        return new Response('synthetic-error-body', { status: 400 });
      },
    });

    if (mode === 'stream parse error') {
      const stream = await client.browsers.telemetry.stream('session');
      await expect(stream[Symbol.asyncIterator]().next()).rejects.toThrow(SyntaxError);
      expect(output()).toContain('Could not parse SSE message into JSON');
    } else {
      await expect(client.get('/test', { query: { token: 'synthetic-query' } })).rejects.toThrow(
        mode === 'status error' ? BadRequestError : APIConnectionError,
      );
      expect(output()).toContain(mode === 'status error' ? 'status 400' : 'connection failed');
    }
    expect(output()).not.toContain('synthetic-');
  },
);

test.each(['info', 'debug'] as const)(
  'browser fetch keeps the routing query out of %s logs',
  async (logLevel) => {
    const { logger, output } = captureLogs();
    const target = 'https://destination.test/callback?token=destination%2Bsecret%26value';
    const jwt = 'session+secret&value';
    let attempts = 0;
    const fetch = async (input: string | URL | Request, init?: RequestInit) => {
      const routed = new URL(String(input));
      expect(routed.origin + routed.pathname).toBe('https://browser.test/browser/kernel/curl/raw');
      expect(routed.searchParams.get('jwt')).toBe(jwt);
      expect(routed.searchParams.get('url')).toBe(target);
      expect(routed.searchParams.get('timeout_ms')).toBe('50');
      expect(new Headers(init?.headers).get('authorization')).toBeNull();
      expect(JSON.parse(String(init?.body))).toBe('synthetic-browser-body');
      return ++attempts === 1 ?
          new Response('synthetic-retry-body', { status: 503, headers: { 'retry-after-ms': '1' } })
        : new Response('browser response', {
            status: 200,
            headers: { 'set-cookie': 'session=synthetic-browser-cookie' },
          });
    };
    const client = new Kernel({ apiKey: 'synthetic-client-key', logLevel, logger, fetch, maxRetries: 1 });
    client.browserRouteCache.set({
      sessionId: 'session',
      baseURL: 'https://browser.test/browser/kernel',
      jwt,
    });

    const response = await client.browsers.fetch('session', target, {
      method: 'POST',
      body: 'synthetic-browser-body',
      timeout_ms: 50,
    });
    expect(await response.text()).toBe('browser response');
    expect(response.headers.get('set-cookie')).toBe('session=synthetic-browser-cookie');
    expect(attempts).toBe(2);
    expect(output()).toContain('post https://browser.test failed with status 503');
    expect(output()).toContain('post https://browser.test succeeded with status 200');
    expect(output()).not.toMatch(/session[+%]|destination|token=|synthetic-/);
    if (logLevel === 'info') expect(logger.debug).not.toHaveBeenCalled();
  },
);

test.each(['info', 'debug'] as const)(
  'keeps short live view credentials out of %s logs',
  async (logLevel) => {
    const { logger, output } = captureLogs();
    const url = 'https://browser.test/browser/live/synthetic-bearer-slug?token=synthetic-query';
    const client = new Kernel({
      apiKey: 'synthetic-client-key',
      logLevel,
      logger,
      fetch: async (input, init) => {
        expect(String(input)).toBe(url);
        expect(new Headers(init?.headers).get('authorization')).toBeNull();
        return Response.json({ ok: true });
      },
    });

    await expect(client.get(url, { headers: { authorization: null } })).resolves.toEqual({ ok: true });
    expect(output()).toContain('get https://browser.test succeeded with status 200');
    expect(output()).not.toContain('synthetic-');
  },
);
