// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Kernel from '@onkernel/sdk';

const client = new Kernel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource connections', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.auth.connections.create({
      domain: 'netflix.com',
      profile_name: 'user-123',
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
  test.skip('create: required and optional params', async () => {
    const response = await client.auth.connections.create({
      domain: 'netflix.com',
      profile_name: 'user-123',
      allowed_domains: ['login.netflix.com', 'auth.netflix.com'],
      auto_reauth: true,
      browser: {
        captcha_solver: { enabled: true },
        challenge_handling: { enabled: true },
        location: { locale: 'sv-SE' },
        proxy: {
          id: 'x',
          mode: 'direct',
          name: 'x',
        },
        region: 'us-east',
        stealth: false,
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
      },
      browser_telemetry: {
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
      credential: {
        auto: true,
        name: 'my-netflix-creds',
        path: 'Personal/Netflix',
        provider: 'my-1p',
      },
      health_check_interval: 3600,
      health_checks: true,
      hitl: false,
      login_url: 'https://netflix.com/login',
      proxy: { id: 'id', name: 'name' },
      record_session: false,
      save_credentials: true,
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.auth.connections.retrieve('id');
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
    const responsePromise = client.auth.connections.update('id', {});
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
    const responsePromise = client.auth.connections.list();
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
      client.auth.connections.list(
        {
          domain: 'domain',
          limit: 100,
          offset: 0,
          profile_name: 'profile_name',
          query: 'query',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.auth.connections.delete('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('follow', async () => {
    const responsePromise = client.auth.connections.follow('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('login', async () => {
    const responsePromise = client.auth.connections.login('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('login: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.auth.connections.login(
        'id',
        {
          browser: {
            captcha_solver: { enabled: true },
            challenge_handling: { enabled: true },
            location: { locale: 'sv-SE' },
            proxy: {
              id: 'x',
              mode: 'direct',
              name: 'x',
            },
            region: 'us-east',
            stealth: false,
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
          },
          browser_telemetry: {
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
          proxy: { id: 'id', name: 'name' },
          record_session: true,
          skill_mode: 'enabled',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('submit', async () => {
    const responsePromise = client.auth.connections.submit('id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('timeline', async () => {
    const responsePromise = client.auth.connections.timeline('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('timeline: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.auth.connections.timeline(
        'id',
        {
          limit: 100,
          offset: 0,
          type: 'login',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });
});
