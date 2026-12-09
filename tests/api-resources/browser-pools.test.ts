// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Kernel from '@onkernel/sdk';

const client = new Kernel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource browserPools', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.browserPools.create({ size: 10 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.browserPools.create({
      size: 10,
      captcha_solver: { enabled: true },
      challenge_handling: { enabled: true },
      chrome_policy: { foo: 'bar' },
      extensions: [{ id: 'id', name: 'name' }],
      fill_rate_per_minute: 0,
      headless: false,
      kiosk_mode: true,
      memory: '8GiB',
      name: 'my-pool',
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
      profile: { id: 'id', name: 'name' },
      proxy: {
        id: 'x',
        mode: 'direct',
        name: 'x',
      },
      proxy_id: 'proxy_id',
      refresh_on_profile_update: true,
      region: 'us-east',
      standby_idle_timeout_seconds: 10,
      start_replay: true,
      start_url: 'https://example.com',
      stealth: true,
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
      viewport: {
        height: 800,
        width: 1280,
        refresh_rate: 60,
      },
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.browserPools.retrieve('id_or_name');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.browserPools.update('id_or_name', {});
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
    const responsePromise = client.browserPools.list();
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
      client.browserPools.list(
        {
          limit: 1,
          name: 'name',
          offset: 0,
          query: 'query',
          region: 'us-east',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.browserPools.delete('id_or_name');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.browserPools.delete('id_or_name', { force: true }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('acquire', async () => {
    const responsePromise = client.browserPools.acquire('id_or_name', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('flush', async () => {
    const responsePromise = client.browserPools.flush('id_or_name');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('release: only required params', async () => {
    const responsePromise = client.browserPools.release('id_or_name', {
      session_id: 'ts8iy3sg25ibheguyni2lg9t',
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
  test.skip('release: required and optional params', async () => {
    const response = await client.browserPools.release('id_or_name', {
      session_id: 'ts8iy3sg25ibheguyni2lg9t',
      reuse: false,
    });
  });
});
