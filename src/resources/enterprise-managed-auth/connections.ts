// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Connections extends APIResource {
  /**
   * Lists the organization's active enterprise single sign-on connections an idp
   * issuer can be bound to. Signed-in organization administrators only. API keys,
   * OAuth and Enterprise Managed Auth access tokens, and service accounts are
   * refused.
   */
  list(options?: RequestOptions): APIPromise<ConnectionListResponse> {
    return this._client.get('/org/enterprise_managed_auth/connections', options);
  }
}

/**
 * An active enterprise single sign-on connection of the organization.
 */
export interface EnterpriseManagedAuthConnection {
  name: string;

  /**
   * The value to set as sso_connection_id on an idp issuer.
   */
  sso_connection_id: string;

  sso_protocol: 'oidc' | 'saml';

  oidc_issuer?: string;

  saml_issuer?: string;
}

export type ConnectionListResponse = Array<EnterpriseManagedAuthConnection>;

export declare namespace Connections {
  export {
    type EnterpriseManagedAuthConnection as EnterpriseManagedAuthConnection,
    type ConnectionListResponse as ConnectionListResponse,
  };
}
