// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ConnectionsAPI from './connections';
import { ConnectionListResponse, Connections, EnterpriseManagedAuthConnection } from './connections';
import * as IssuersAPI from './issuers';
import {
  EnterpriseManagedAuthIssuer,
  EnterpriseManagedAuthIssuerKind,
  EnterpriseManagedAuthIssuerProblem,
  EnterpriseManagedAuthIssuersOffsetPagination,
  EnterpriseManagedAuthProjectScopeMode,
  EnterpriseManagedAuthSSO,
  EnterpriseManagedAuthSSOConfig,
  IssuerCreateParams,
  IssuerListParams,
  IssuerUpdateParams,
  Issuers,
} from './issuers';
import * as PermissionsAPI from './permissions';
import {
  EnterpriseManagedAuthPermissionCatalog,
  EnterpriseManagedAuthPermissionGroup,
  EnterpriseManagedAuthPermissionOption,
  Permissions,
} from './permissions';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class EnterpriseManagedAuth extends APIResource {
  issuers: IssuersAPI.Issuers = new IssuersAPI.Issuers(this._client);
  connections: ConnectionsAPI.Connections = new ConnectionsAPI.Connections(this._client);
  permissions: PermissionsAPI.Permissions = new PermissionsAPI.Permissions(this._client);

  /**
   * Returns whether the organization accepts identity assertions and the tenant ID
   * to give an issuer. Signed-in organization administrators only. API keys, OAuth
   * and Enterprise Managed Auth access tokens, and service accounts are refused.
   */
  retrieve(options?: RequestOptions): APIPromise<EnterpriseManagedAuthSettings> {
    return this._client.get('/org/enterprise_managed_auth', options);
  }

  /**
   * Turning it off ends every access token issued through it. Signed-in organization
   * administrators only. API keys, OAuth and Enterprise Managed Auth access tokens,
   * and service accounts are refused.
   */
  update(
    body: EnterpriseManagedAuthUpdateParams,
    options?: RequestOptions,
  ): APIPromise<EnterpriseManagedAuthSettings> {
    return this._client.patch('/org/enterprise_managed_auth', { body, ...options });
  }
}

export interface EnterpriseManagedAuthSettings {
  /**
   * Whether this deployment exchanges identity assertions. When false, settings can
   * be prepared but no assertion is accepted yet.
   */
  available: boolean;

  /**
   * Whether the organization accepts identity assertions from its trusted issuers.
   */
  enabled: boolean;

  /**
   * The organization's ID. Enter it where an issuer asks for Kernel's tenant ID; an
   * assertion that carries aud_tenant is accepted only when it equals this value.
   */
  org_id: string;

  /**
   * When the settings last changed, or null when they were never changed.
   */
  updated_at: string | null;
}

export interface EnterpriseManagedAuthUpdateParams {
  /**
   * Turning Enterprise Managed Auth off ends every access token issued through it.
   */
  enabled: boolean;
}

EnterpriseManagedAuth.Issuers = Issuers;
EnterpriseManagedAuth.Connections = Connections;
EnterpriseManagedAuth.Permissions = Permissions;

export declare namespace EnterpriseManagedAuth {
  export {
    type EnterpriseManagedAuthSettings as EnterpriseManagedAuthSettings,
    type EnterpriseManagedAuthUpdateParams as EnterpriseManagedAuthUpdateParams,
  };

  export {
    Issuers as Issuers,
    type EnterpriseManagedAuthIssuer as EnterpriseManagedAuthIssuer,
    type EnterpriseManagedAuthIssuerKind as EnterpriseManagedAuthIssuerKind,
    type EnterpriseManagedAuthIssuerProblem as EnterpriseManagedAuthIssuerProblem,
    type EnterpriseManagedAuthProjectScopeMode as EnterpriseManagedAuthProjectScopeMode,
    type EnterpriseManagedAuthSSO as EnterpriseManagedAuthSSO,
    type EnterpriseManagedAuthSSOConfig as EnterpriseManagedAuthSSOConfig,
    type EnterpriseManagedAuthIssuersOffsetPagination as EnterpriseManagedAuthIssuersOffsetPagination,
    type IssuerCreateParams as IssuerCreateParams,
    type IssuerUpdateParams as IssuerUpdateParams,
    type IssuerListParams as IssuerListParams,
  };

  export {
    Connections as Connections,
    type EnterpriseManagedAuthConnection as EnterpriseManagedAuthConnection,
    type ConnectionListResponse as ConnectionListResponse,
  };

  export {
    Permissions as Permissions,
    type EnterpriseManagedAuthPermissionCatalog as EnterpriseManagedAuthPermissionCatalog,
    type EnterpriseManagedAuthPermissionGroup as EnterpriseManagedAuthPermissionGroup,
    type EnterpriseManagedAuthPermissionOption as EnterpriseManagedAuthPermissionOption,
  };
}
