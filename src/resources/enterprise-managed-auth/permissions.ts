// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Permissions extends APIResource {
  /**
   * Returns the permission options for member_policy_options and
   * admin_policy_options. Signed-in organization administrators only. API keys,
   * OAuth and Enterprise Managed Auth access tokens, and service accounts are
   * refused.
   */
  retrieve(options?: RequestOptions): APIPromise<EnterpriseManagedAuthPermissionCatalog> {
    return this._client.get('/org/enterprise_managed_auth/permissions', options);
  }
}

export interface EnterpriseManagedAuthPermissionCatalog {
  groups: Array<EnterpriseManagedAuthPermissionGroup>;
}

export interface EnterpriseManagedAuthPermissionGroup {
  hint: string;

  key: string;

  options: Array<EnterpriseManagedAuthPermissionOption>;

  /**
   * Whether the group applies to the whole organization. Such groups can be selected
   * only for all_projects.
   */
  organization: boolean;

  title: string;
}

export interface EnterpriseManagedAuthPermissionOption {
  /**
   * Whether a new issuer starts with the option selected.
   */
  default: boolean;

  key: string;

  label: string;

  /**
   * Key of the option that must also be selected, for an option that adds to
   * another.
   */
  requires?: string;
}

export declare namespace Permissions {
  export {
    type EnterpriseManagedAuthPermissionCatalog as EnterpriseManagedAuthPermissionCatalog,
    type EnterpriseManagedAuthPermissionGroup as EnterpriseManagedAuthPermissionGroup,
    type EnterpriseManagedAuthPermissionOption as EnterpriseManagedAuthPermissionOption,
  };
}
