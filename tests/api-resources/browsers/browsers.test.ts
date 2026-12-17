// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Kernel, { toFile } from '@onkernel/sdk';

const client = new Kernel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource browsers', () => {
  // Mock server tests are disabled
  test.skip('create', async () => {
    const responsePromise = client.browsers.create();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.browsers.create(
        {
          bandwidth: { download_mbps: 50, upload_mbps: 50 },
          captcha_solver: { enabled: true },
          challenge_handling: { enabled: true },
          chrome_policy: { foo: 'bar' },
          extensions: [{ id: 'id', name: 'name' }],
          fingerprint: { os: 'macos' },
          gpu: false,
          headless: false,
          invocation_id: 'rr33xuugxj9h0bkf1rdt2bet',
          kiosk_mode: true,
          location: { locale: 'en-US', timezone: 'America/Los_Angeles' },
          memory: '8GiB',
          name: 'checkout-flow-1',
          network: {
            allowed_hosts: ['example.com', '*.example.com'],
            private_hosts: ['*.example.ts.net', '100.64.0.0/10'],
            proxy_routes: [
              {
                hosts: ['string'],
                proxy: { id: 'x', name: 'x' },
              },
            ],
          },
          platform: { os: 'linux' },
          profile: {
            id: 'id',
            name: 'name',
            save_changes: true,
          },
          proxy: {
            id: 'x',
            mode: 'direct',
            name: 'x',
          },
          proxy_id: 'proxy_id',
          region: 'us-east',
          standby_idle_timeout_seconds: 10,
          start_replay: true,
          start_url: 'https://example.com',
          stealth: true,
          tags: { team: 'backend', env: 'staging' },
          telemetry: {
            browser: {
              captcha: { enabled: true },
              connection: { enabled: true },
              console: { enabled: true },
              control: {
                cdp: { excluded_methods: ['Input.dispatchMouseEvent'] },
                enabled: true,
              },
              interaction: { enabled: true },
              network: { enabled: true },
              page: { enabled: true },
              platform: { enabled: true },
              screenshot: { enabled: true },
              system: { enabled: true },
            },
            enabled: true,
            export: {
              otlp: {
                destination: { id: 'id', name: 'name' },
                enabled: true,
              },
            },
            storage: { enabled: true },
          },
          timeout_seconds: 10,
          vaults: [{ id: 'id', name: 'x' }],
          video_memory: '3GiB',
          viewport: {
            height: 800,
            width: 1280,
            refresh_rate: 60,
          },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.browsers.retrieve('htzv5orfit78e1m2biiifpbv');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.browsers.retrieve(
        'htzv5orfit78e1m2biiifpbv',
        { include_cost: true, include_deleted: true },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.browsers.update('htzv5orfit78e1m2biiifpbv', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.browsers.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.browsers.list(
        {
          include_deleted: true,
          limit: 1,
          offset: 0,
          page_token: 'page_token',
          query: 'query',
          region: 'us-east',
          status: 'active',
          tags: { foo: 'string' },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('curl: only required params', async () => {
    const responsePromise = client.browsers.curl('htzv5orfit78e1m2biiifpbv', { url: 'url' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('curl: required and optional params', async () => {
    const response = await client.browsers.curl('htzv5orfit78e1m2biiifpbv', {
      url: 'url',
      body: 'body',
      headers: { foo: 'string' },
      method: 'GET',
      response_encoding: 'utf8',
      timeout_ms: 1000,
    });
  });

  // Mock server tests are disabled
  test.skip('deleteByID', async () => {
    const responsePromise = client.browsers.deleteByID('htzv5orfit78e1m2biiifpbv');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('loadExtensions: only required params', async () => {
    const responsePromise = client.browsers.loadExtensions('htzv5orfit78e1m2biiifpbv', {
      extensions: [{ name: 'name', zip_file: await toFile(Buffer.from('Example data'), 'README.md') }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('loadExtensions: required and optional params', async () => {
    const response = await client.browsers.loadExtensions('htzv5orfit78e1m2biiifpbv', {
      extensions: [{ name: 'name', zip_file: await toFile(Buffer.from('Example data'), 'README.md') }],
    });
  });

  // Mock server tests are disabled
  test.skip('repl: only required params', async () => {
    const responsePromise = client.browsers.repl('htzv5orfit78e1m2biiifpbv', { code: 'code' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('repl: required and optional params', async () => {
    const response = await client.browsers.repl('htzv5orfit78e1m2biiifpbv', {
      code: 'code',
      reset: true,
      timeout_sec: 1,
    });
  });

  // Mock server tests are disabled
  test.skip('saveProfile', async () => {
    const responsePromise = client.browsers.saveProfile('htzv5orfit78e1m2biiifpbv', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
