// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Kernel from '@onkernel/sdk';

const client = new Kernel({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource issuers', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.enterpriseManagedAuth.issuers.create({
      issuer_kind: 'claude',
      issuer_url: 'x',
      name: 'x',
      project_scope_mode: 'selected_project',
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
    const response = await client.enterpriseManagedAuth.issuers.create({
      issuer_kind: 'claude',
      issuer_url: 'x',
      name: 'x',
      project_scope_mode: 'selected_project',
      admin_policy_options: ['string'],
      allowed_client_ids: ['x'],
      enabled: true,
      jit_project_auto_create: true,
      member_policy_options: ['string'],
      selected_project_id: 'selected_project_id',
      sso: {
        sso_connection_id: 'x',
        saml_name_qualifier: 'saml_name_qualifier',
        saml_nameid_format: 'saml_nameid_format',
        saml_sp_name_qualifier: 'saml_sp_name_qualifier',
      },
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.enterpriseManagedAuth.issuers.retrieve('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.enterpriseManagedAuth.issuers.update('id', { expected_version: 1 });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: required and optional params', async () => {
    const response = await client.enterpriseManagedAuth.issuers.update('id', {
      expected_version: 1,
      admin_policy_options: ['string'],
      allowed_client_ids: ['x'],
      enabled: true,
      jit_project_auto_create: true,
      member_policy_options: ['string'],
      name: 'x',
      project_scope_mode: 'selected_project',
      selected_project_id: 'selected_project_id',
      sso: {
        sso_connection_id: 'x',
        saml_name_qualifier: 'saml_name_qualifier',
        saml_nameid_format: 'saml_nameid_format',
        saml_sp_name_qualifier: 'saml_sp_name_qualifier',
      },
    });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.enterpriseManagedAuth.issuers.list();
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
      client.enterpriseManagedAuth.issuers.list(
        { limit: 1, offset: 0 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Kernel.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.enterpriseManagedAuth.issuers.delete('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
