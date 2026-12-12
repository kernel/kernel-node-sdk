// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { OffsetPagination, type OffsetPaginationParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Issuers extends APIResource {
  /**
   * Trusts an issuer of identity assertions. An issuer URL can be trusted by one
   * organization only; a URL another organization trusts is refused with 409.
   * Signed-in organization administrators only. API keys, OAuth and Enterprise
   * Managed Auth access tokens, and service accounts are refused.
   */
  create(body: IssuerCreateParams, options?: RequestOptions): APIPromise<EnterpriseManagedAuthIssuer> {
    return this._client.post('/org/enterprise_managed_auth/issuers', { body, ...options });
  }

  /**
   * Signed-in organization administrators only. API keys, OAuth and Enterprise
   * Managed Auth access tokens, and service accounts are refused.
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<EnterpriseManagedAuthIssuer> {
    return this._client.get(path`/org/enterprise_managed_auth/issuers/${id}`, options);
  }

  /**
   * Partially updates the issuer's editable configuration. Omitted fields stay
   * unchanged; pass null to clear nullable fields. Disabling an issuer with only
   * enabled=false skips project and enterprise connection revalidation and skips
   * subject-link indexing. Any change other than the name ends the access tokens
   * issued through the issuer. Signed-in organization administrators only. API keys,
   * OAuth and Enterprise Managed Auth access tokens, and service accounts are
   * refused.
   */
  update(
    id: string,
    body: IssuerUpdateParams,
    options?: RequestOptions,
  ): APIPromise<EnterpriseManagedAuthIssuer> {
    return this._client.patch(path`/org/enterprise_managed_auth/issuers/${id}`, { body, ...options });
  }

  /**
   * Signed-in organization administrators only. API keys, OAuth and Enterprise
   * Managed Auth access tokens, and service accounts are refused.
   */
  list(
    query: IssuerListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<EnterpriseManagedAuthIssuersOffsetPagination, EnterpriseManagedAuthIssuer> {
    return this._client.getAPIList(
      '/org/enterprise_managed_auth/issuers',
      OffsetPagination<EnterpriseManagedAuthIssuer>,
      { query, ...options },
    );
  }

  /**
   * Stops trusting the issuer, ends the access tokens issued through it, and frees
   * its URL for other organizations. Signed-in organization administrators only. API
   * keys, OAuth and Enterprise Managed Auth access tokens, and service accounts are
   * refused.
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/org/enterprise_managed_auth/issuers/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type EnterpriseManagedAuthIssuersOffsetPagination = OffsetPagination<EnterpriseManagedAuthIssuer>;

export interface EnterpriseManagedAuthIssuer {
  id: string;

  /**
   * Permission option keys granted to organization administrators, or null when
   * administrators receive the member policy.
   */
  admin_policy_options: Array<string> | null;

  /**
   * Client IDs that may present this issuer's assertions. Empty is valid only for a
   * claude issuer and allows Claude's public client alone.
   */
  allowed_client_ids: Array<string>;

  created_at: string;

  created_by_user_id: string | null;

  enabled: boolean;

  /**
   * Who signs the issuer's assertions. claude: a Claude organization, at
   * https://identity.anthropic.com/issuers/<issuer-id>, a host reserved for this
   * kind; members are matched by verified email. idp: any other identity provider.
   * With sso set, members are matched by the single sign-on subject of the bound
   * enterprise connection and never by email. Without sso, members are matched by
   * verified email and only confidential clients listed in allowed_client_ids may
   * present its assertions.
   */
  issuer_kind: EnterpriseManagedAuthIssuerKind;

  /**
   * The exact iss of the issuer's assertions. An issuer URL is trusted by at most
   * one organization.
   */
  issuer_url: string;

  /**
   * Whether a member's personal project is created on first use. Applies to
   * per_user_project.
   */
  jit_project_auto_create: boolean;

  /**
   * Permission option keys granted to members.
   */
  member_policy_options: Array<string>;

  name: string;

  org_id: string;

  /**
   * Why a trusted issuer cannot currently exchange assertions. connection_inactive:
   * the bound enterprise single sign-on connection is no longer active.
   * project_inactive: the selected project is no longer active.
   */
  problem: EnterpriseManagedAuthIssuerProblem | null;

  /**
   * Which project an issuer's access tokens are bound to. selected_project: one
   * chosen project. all_projects: every project of the organization, including
   * future ones. per_user_project: each member's own personal project.
   */
  project_scope_mode: EnterpriseManagedAuthProjectScopeMode;

  /**
   * Authority revision. It changes on every edit that changes what the issuer's
   * assertions may do.
   */
  security_version: number;

  selected_project_id: string | null;

  updated_at: string;

  /**
   * The enterprise connection an idp issuer's members sign in through and the
   * subject namespace of that connection.
   */
  sso?: EnterpriseManagedAuthSSO;

  /**
   * Present on creating an SSO-bound idp issuer, or on a non-disable update when sso
   * is supplied or the resolved enterprise connection changed. False means the
   * issuer was saved but indexing its single sign-on users could not be started;
   * save the issuer with sso again to retry.
   */
  sso_index_started?: boolean;
}

/**
 * Who signs the issuer's assertions. claude: a Claude organization, at
 * https://identity.anthropic.com/issuers/<issuer-id>, a host reserved for this
 * kind; members are matched by verified email. idp: any other identity provider.
 * With sso set, members are matched by the single sign-on subject of the bound
 * enterprise connection and never by email. Without sso, members are matched by
 * verified email and only confidential clients listed in allowed_client_ids may
 * present its assertions.
 */
export type EnterpriseManagedAuthIssuerKind = 'claude' | 'idp';

/**
 * Why a trusted issuer cannot currently exchange assertions. connection_inactive:
 * the bound enterprise single sign-on connection is no longer active.
 * project_inactive: the selected project is no longer active.
 */
export type EnterpriseManagedAuthIssuerProblem = 'connection_inactive' | 'project_inactive';

/**
 * Which project an issuer's access tokens are bound to. selected_project: one
 * chosen project. all_projects: every project of the organization, including
 * future ones. per_user_project: each member's own personal project.
 */
export type EnterpriseManagedAuthProjectScopeMode = 'selected_project' | 'all_projects' | 'per_user_project';

/**
 * The enterprise connection an idp issuer's members sign in through and the
 * subject namespace of that connection.
 */
export interface EnterpriseManagedAuthSSO {
  /**
   * ID of the organization's enterprise single sign-on connection.
   */
  sso_connection_id: string;

  sso_protocol: 'oidc' | 'saml';

  /**
   * OpenID Connect issuer of the connection. Present for oidc.
   */
  oidc_issuer?: string;

  /**
   * Entity ID of the SAML identity provider. Present for saml.
   */
  saml_issuer?: string;

  /**
   * NameQualifier the provider sends, when it sends one.
   */
  saml_name_qualifier?: string;

  /**
   * NameID format the provider sends. Present for saml.
   */
  saml_nameid_format?: string;

  /**
   * SPNameQualifier the provider sends, when it sends one.
   */
  saml_sp_name_qualifier?: string;
}

/**
 * Binds an idp issuer to one of the organization's active enterprise connections.
 * The protocol and issuer are read from the connection.
 */
export interface EnterpriseManagedAuthSSOConfig {
  /**
   * ID of one of the organization's active enterprise single sign-on connections, as
   * listed by the connections endpoint.
   */
  sso_connection_id: string;

  saml_name_qualifier?: string;

  /**
   * Required for a SAML connection. Transient NameID formats are not accepted.
   */
  saml_nameid_format?: string;

  saml_sp_name_qualifier?: string;
}

export interface IssuerCreateParams {
  /**
   * Who signs the issuer's assertions. claude: a Claude organization, at
   * https://identity.anthropic.com/issuers/<issuer-id>, a host reserved for this
   * kind; members are matched by verified email. idp: any other identity provider.
   * With sso set, members are matched by the single sign-on subject of the bound
   * enterprise connection and never by email. Without sso, members are matched by
   * verified email and only confidential clients listed in allowed_client_ids may
   * present its assertions.
   */
  issuer_kind: EnterpriseManagedAuthIssuerKind;

  issuer_url: string;

  name: string;

  /**
   * Which project an issuer's access tokens are bound to. selected_project: one
   * chosen project. all_projects: every project of the organization, including
   * future ones. per_user_project: each member's own personal project.
   */
  project_scope_mode: EnterpriseManagedAuthProjectScopeMode;

  admin_policy_options?: Array<string>;

  /**
   * Required for idp issuers, which must list every client. An idp issuer with sso
   * lists Claude's client ID when it serves Claude; one without sso may list
   * confidential clients only.
   */
  allowed_client_ids?: Array<string>;

  enabled?: boolean;

  jit_project_auto_create?: boolean;

  /**
   * Defaults to the permissions that view and use project resources.
   */
  member_policy_options?: Array<string>;

  /**
   * Required for selected_project.
   */
  selected_project_id?: string;

  /**
   * Binds an idp issuer to one of the organization's active enterprise connections.
   * The protocol and issuer are read from the connection.
   */
  sso?: EnterpriseManagedAuthSSOConfig;
}

export interface IssuerUpdateParams {
  /**
   * The security_version the caller read. The update is refused if the issuer
   * changed since.
   */
  expected_version: number;

  /**
   * Omit to leave unchanged; pass null to clear the administrator override.
   */
  admin_policy_options?: Array<string> | null;

  allowed_client_ids?: Array<string>;

  enabled?: boolean;

  /**
   * Omit to leave unchanged; set to false when switching project_scope_mode away
   * from per_user_project.
   */
  jit_project_auto_create?: boolean;

  member_policy_options?: Array<string>;

  name?: string;

  /**
   * Which project an issuer's access tokens are bound to. selected_project: one
   * chosen project. all_projects: every project of the organization, including
   * future ones. per_user_project: each member's own personal project.
   */
  project_scope_mode?: EnterpriseManagedAuthProjectScopeMode;

  /**
   * Omit to leave unchanged; pass null when switching away from selected_project.
   */
  selected_project_id?: string | null;

  /**
   * Binds an idp issuer to one of the organization's active enterprise connections.
   * The protocol and issuer are read from the connection.
   */
  sso?: EnterpriseManagedAuthSSOConfig | null;
}

export interface IssuerListParams extends OffsetPaginationParams {}

export declare namespace Issuers {
  export {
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
}
