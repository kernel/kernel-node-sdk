// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ItemsAPI from './items';
import {
  AddPaymentMethodVaultItemOperationRequest,
  AddPaymentMethodVaultItemOperationResult,
  AgentcardCheckoutAuthorization,
  AgentcardCheckoutPreparation,
  AgentcardPreparedProcessor,
  ArmPasskeyVaultItemOperationRequest,
  AuthorizeVaultItemOperationRequest,
  CardVaultItemSpec,
  CardVaultItemState,
  CollectVaultItemOperationRequest,
  ConfirmTransactionVaultItemOperationRequest,
  CredentialAccountVaultItem,
  CredentialAccountVaultItemRequest,
  CredentialCollectionAction,
  CredentialVaultFieldDefinition,
  CredentialVaultFieldDefinitionInput,
  CredentialVaultFieldInput,
  CredentialVaultFieldState,
  CredentialVaultFieldType,
  CredentialVaultFieldUpdate,
  CredentialVaultItem,
  CredentialVaultItemRequest,
  CredentialVaultItemSpec,
  CredentialVaultItemSpecInput,
  CredentialVaultItemSpecUpdate,
  CredentialVaultItemState,
  CredentialVaultItemUpdateRequest,
  DisarmPasskeyVaultItemOperationRequest,
  FillVaultItemOperationRequest,
  FillVaultItemOperationResult,
  ItemDeleteParams,
  ItemEventsParams,
  ItemEventsResponse,
  ItemListResponse,
  ItemPerformOperationParams,
  ItemRetrieveParams,
  ItemUpdateParams,
  ItemUpsertParams,
  Items,
  KernelCardState,
  KernelCardVaultItemSpec,
  KernelCredentialVaultItemSpec,
  KernelCredentialVaultItemSpecInput,
  KernelCredentialVaultItemState,
  KernelPaymentRequestVaultItemSpec,
  KernelSingleUseCard,
  KernelWalletState,
  KernelWalletVaultItemSpec,
  LinkBalanceSetupVaultItemOperationRequest,
  LinkBalanceSetupVaultItemOperationResult,
  LinkShippingAddress,
  LinkUserInfo,
  ManagedAuthCredentialVaultField,
  ManagedAuthCredentialVaultItemSpec,
  ManagedAuthCredentialVaultItemSpecInput,
  ManagedAuthCredentialVaultItemState,
  OnePasswordCredentialAccountSpec,
  OnePasswordCredentialAccountState,
  OnePasswordCredentialVaultItemSpec,
  OnePasswordCredentialVaultItemSpecInput,
  OnePasswordCredentialVaultItemState,
  OnePasswordFillVaultItemOperationRequest,
  OnePasswordFillVaultItemOperationResult,
  OnePasswordOAuthAction,
  OnePasswordRecoverVaultItemOperationRequest,
  OnePasswordRequestAccessVaultItemOperationRequest,
  PasskeyVaultItemOperationResult,
  PaymentRequestVaultItem,
  PaymentRequestVaultItemSpec,
  PaymentRequestVaultItemState,
  PrepareCheckoutVaultItemOperationRequest,
  RegisterPasskeyVaultItemOperationRequest,
  RemovePaymentMethodVaultItemOperationRequest,
  RemovePaymentMethodVaultItemOperationResult,
  RestartVerificationVaultItemOperationRequest,
  ShopPayCardState,
  ShopPayCardVaultItemSpec,
  ShopPayWalletState,
  ShopPayWalletVaultItemSpec,
  SingleUseCardBillingAddress,
  VaultCardAliases,
  VaultCardFillField,
  VaultCheckoutContext,
  VaultFillField,
  VaultFillFieldResult,
  VaultItem,
  VaultItemAction,
  VaultItemEvent,
  VaultItemOperationResponse,
  VaultPaymentMethod,
  VaultPaymentMethodAmount,
  VaultPaymentMethodBalance,
  VaultWebmcpBinding,
  VgsCardInput,
  VgsCardState,
  VgsCardVaultItemSpec,
  VgsWalletState,
  VgsWalletVaultItemSpec,
  WalletVaultItemSpec,
  WalletVaultItemState,
  WebmcpInvokeVaultItemOperationRequest,
  WebmcpInvokeVaultItemOperationResult,
} from './items';
import { APIPromise } from '../../core/api-promise';
import { OffsetPagination, type OffsetPaginationParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Vaults extends APIResource {
  items: ItemsAPI.Items = new ItemsAPI.Items(this._client);

  /**
   * Get a vault
   *
   * @example
   * ```ts
   * const vault = await client.vaults.retrieve('id_or_name');
   * ```
   */
  retrieve(idOrName: string, options?: RequestOptions): APIPromise<Vault> {
    return this._client.get(path`/vaults/${idOrName}`, options);
  }

  /**
   * List vaults in the current project
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const vault of client.vaults.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: VaultListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<VaultsOffsetPagination, Vault> {
    return this._client.getAPIList('/vaults', OffsetPagination<Vault>, { query, ...options });
  }

  /**
   * Unresolved payment operations block deletion. Deleting a connected Kernel wallet
   * first blocks new payments on it, then removes its enrolled card. If that fails,
   * the wallet is kept and keeps refusing payments; retry the deletion. Reconcile
   * the original attempt with the provider or support first; deleting or recreating
   * an item is not proof that a payment did not occur. Each 1Password
   * credential_account in the vault is ended the same way as deleting it; the vault
   * is kept and this returns 409 provider_revocation_pending while 1Password has not
   * confirmed a revoke.
   *
   * @example
   * ```ts
   * await client.vaults.delete('id_or_name');
   * ```
   */
  delete(idOrName: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/vaults/${idOrName}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns the public key that custom credential collection web apps use to encrypt
   * values in the browser. Use this only if you run your own credential collection
   * web app and want values encrypted in the browser, sent to your backend still
   * encrypted, and forwarded to Kernel's API still encrypted. In every other case,
   * including server-side code that already holds the plaintext, use value. The page
   * encrypts each value to this key, your backend forwards the ciphertext unchanged
   * as encrypted_value when creating or updating a credential item in this vault,
   * and Kernel decrypts it.
   *
   * @example
   * ```ts
   * const vaultEncryptionKey = await client.vaults.retrieveEncryptionKey('my-vault', {
   *   alg: 'RSA-OAEP-256',
   * });
   * ```
   */
  retrieveEncryptionKey(
    idOrName: string,
    query: VaultRetrieveEncryptionKeyParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<VaultEncryptionKey> {
    return this._client.get(path`/vaults/${idOrName}/encryption_key`, { query, ...options });
  }

  /**
   * Free organizations can store up to 3 non-deleted vaults across all projects.
   * Paid plans and active trials have no vault cap. Retrieving an existing vault by
   * name succeeds even at the limit.
   *
   * @example
   * ```ts
   * const vault = await client.vaults.upsert({
   *   name: 'checkout',
   * });
   * ```
   */
  upsert(body: VaultUpsertParams, options?: RequestOptions): APIPromise<Vault> {
    return this._client.post('/vaults', { body, ...options });
  }
}

export type VaultsOffsetPagination = OffsetPagination<Vault>;

export interface Vault {
  id: string;

  created_at: string;

  /**
   * Immutable name assigned when the vault is created.
   */
  name: string;

  updated_at: string;
}

export interface VaultEcEncryptionKey {
  /**
   * JWE key management algorithm.
   */
  alg: 'ECDH-ES';

  /**
   * JWE content encryption algorithm.
   */
  enc: 'A256GCM';

  /**
   * P-256 public key in JWK form.
   */
  jwk: VaultEcEncryptionKey.Jwk;

  /**
   * Key ID. Set it as the kid protected header of every encrypted_value.
   */
  kid: string;
}

export namespace VaultEcEncryptionKey {
  /**
   * P-256 public key in JWK form.
   */
  export interface Jwk {
    crv: 'P-256';

    kty: 'EC';

    /**
     * Base64url-encoded x coordinate.
     */
    x: string;

    /**
     * Base64url-encoded y coordinate.
     */
    y: string;
  }
}

/**
 * Public key for browser-encrypted credential fields. Cache by vault and algorithm
 * for the lifetime of the vault. Use the response matching the requested
 * algorithm. HPKE uses a versioned envelope instead of compact JWE.
 */
export type VaultEncryptionKey = VaultEcEncryptionKey | VaultRsaEncryptionKey | VaultHpkeEncryptionKey;

/**
 * Outside JOSE, use HPKE base mode with ML-KEM-768, HKDF-SHA256 and AES-256-GCM.
 * Use a fresh sender per field, empty AAD and UTF-8 info
 * "kernel.vault.credential.hpke-v1." followed by kid. Send hpke-v1.<kid>.<payload>
 * as encrypted_value, where payload is unpadded base64url of the 1088-byte
 * encapsulation followed by the ciphertext including its tag.
 */
export interface VaultHpkeEncryptionKey {
  alg: 'HPKE-ML-KEM-768';

  enc: 'A256GCM';

  /**
   * ML-KEM-768 encapsulation key in the AKP format supported by hpke-js.
   */
  jwk: VaultHpkeEncryptionKey.Jwk;

  /**
   * Vault key ID used in the HPKE envelope and info.
   */
  kid: string;
}

export namespace VaultHpkeEncryptionKey {
  /**
   * ML-KEM-768 encapsulation key in the AKP format supported by hpke-js.
   */
  export interface Jwk {
    alg: 'ML-KEM-768';

    kty: 'AKP';

    /**
     * Unpadded base64url of the 1184-byte public key.
     */
    pub: string;
  }
}

export interface VaultRsaEncryptionKey {
  /**
   * JWE key management algorithm.
   */
  alg: 'RSA-OAEP-256';

  /**
   * JWE content encryption algorithm.
   */
  enc: 'A256GCM';

  /**
   * RSA public key in JWK form.
   */
  jwk: VaultRsaEncryptionKey.Jwk;

  /**
   * Key ID. Set it as the kid protected header of every encrypted_value.
   */
  kid: string;
}

export namespace VaultRsaEncryptionKey {
  /**
   * RSA public key in JWK form.
   */
  export interface Jwk {
    /**
     * Base64url-encoded public exponent.
     */
    e: string;

    kty: 'RSA';

    /**
     * Base64url-encoded modulus.
     */
    n: string;
  }
}

export interface VaultListParams extends OffsetPaginationParams {
  /**
   * Case-insensitive substring match against vault name. IDs match by exact value.
   */
  query?: string;
}

export interface VaultRetrieveEncryptionKeyParams {
  /**
   * Request RSA-OAEP-256 for compact JWE or HPKE-ML-KEM-768 for the hpke-v1
   * envelope.
   */
  alg?: 'ECDH-ES' | 'RSA-OAEP-256' | 'HPKE-ML-KEM-768';
}

export interface VaultUpsertParams {
  /**
   * Immutable name used to create or retrieve the vault.
   */
  name: string;
}

Vaults.Items = Items;

export declare namespace Vaults {
  export {
    type Vault as Vault,
    type VaultEcEncryptionKey as VaultEcEncryptionKey,
    type VaultEncryptionKey as VaultEncryptionKey,
    type VaultHpkeEncryptionKey as VaultHpkeEncryptionKey,
    type VaultRsaEncryptionKey as VaultRsaEncryptionKey,
    type VaultsOffsetPagination as VaultsOffsetPagination,
    type VaultListParams as VaultListParams,
    type VaultRetrieveEncryptionKeyParams as VaultRetrieveEncryptionKeyParams,
    type VaultUpsertParams as VaultUpsertParams,
  };

  export {
    Items as Items,
    type AddPaymentMethodVaultItemOperationRequest as AddPaymentMethodVaultItemOperationRequest,
    type AddPaymentMethodVaultItemOperationResult as AddPaymentMethodVaultItemOperationResult,
    type AgentcardCheckoutAuthorization as AgentcardCheckoutAuthorization,
    type AgentcardCheckoutPreparation as AgentcardCheckoutPreparation,
    type AgentcardPreparedProcessor as AgentcardPreparedProcessor,
    type ArmPasskeyVaultItemOperationRequest as ArmPasskeyVaultItemOperationRequest,
    type AuthorizeVaultItemOperationRequest as AuthorizeVaultItemOperationRequest,
    type CardVaultItemSpec as CardVaultItemSpec,
    type CardVaultItemState as CardVaultItemState,
    type CollectVaultItemOperationRequest as CollectVaultItemOperationRequest,
    type ConfirmTransactionVaultItemOperationRequest as ConfirmTransactionVaultItemOperationRequest,
    type CredentialAccountVaultItem as CredentialAccountVaultItem,
    type CredentialAccountVaultItemRequest as CredentialAccountVaultItemRequest,
    type CredentialCollectionAction as CredentialCollectionAction,
    type CredentialVaultFieldDefinition as CredentialVaultFieldDefinition,
    type CredentialVaultFieldDefinitionInput as CredentialVaultFieldDefinitionInput,
    type CredentialVaultFieldInput as CredentialVaultFieldInput,
    type CredentialVaultFieldState as CredentialVaultFieldState,
    type CredentialVaultFieldType as CredentialVaultFieldType,
    type CredentialVaultFieldUpdate as CredentialVaultFieldUpdate,
    type CredentialVaultItem as CredentialVaultItem,
    type CredentialVaultItemRequest as CredentialVaultItemRequest,
    type CredentialVaultItemSpec as CredentialVaultItemSpec,
    type CredentialVaultItemSpecInput as CredentialVaultItemSpecInput,
    type CredentialVaultItemSpecUpdate as CredentialVaultItemSpecUpdate,
    type CredentialVaultItemState as CredentialVaultItemState,
    type CredentialVaultItemUpdateRequest as CredentialVaultItemUpdateRequest,
    type DisarmPasskeyVaultItemOperationRequest as DisarmPasskeyVaultItemOperationRequest,
    type FillVaultItemOperationRequest as FillVaultItemOperationRequest,
    type FillVaultItemOperationResult as FillVaultItemOperationResult,
    type KernelCardState as KernelCardState,
    type KernelCardVaultItemSpec as KernelCardVaultItemSpec,
    type KernelCredentialVaultItemSpec as KernelCredentialVaultItemSpec,
    type KernelCredentialVaultItemSpecInput as KernelCredentialVaultItemSpecInput,
    type KernelCredentialVaultItemState as KernelCredentialVaultItemState,
    type KernelPaymentRequestVaultItemSpec as KernelPaymentRequestVaultItemSpec,
    type KernelSingleUseCard as KernelSingleUseCard,
    type KernelWalletState as KernelWalletState,
    type KernelWalletVaultItemSpec as KernelWalletVaultItemSpec,
    type LinkBalanceSetupVaultItemOperationRequest as LinkBalanceSetupVaultItemOperationRequest,
    type LinkBalanceSetupVaultItemOperationResult as LinkBalanceSetupVaultItemOperationResult,
    type LinkShippingAddress as LinkShippingAddress,
    type LinkUserInfo as LinkUserInfo,
    type ManagedAuthCredentialVaultField as ManagedAuthCredentialVaultField,
    type ManagedAuthCredentialVaultItemSpec as ManagedAuthCredentialVaultItemSpec,
    type ManagedAuthCredentialVaultItemSpecInput as ManagedAuthCredentialVaultItemSpecInput,
    type ManagedAuthCredentialVaultItemState as ManagedAuthCredentialVaultItemState,
    type OnePasswordCredentialAccountSpec as OnePasswordCredentialAccountSpec,
    type OnePasswordCredentialAccountState as OnePasswordCredentialAccountState,
    type OnePasswordCredentialVaultItemSpec as OnePasswordCredentialVaultItemSpec,
    type OnePasswordCredentialVaultItemSpecInput as OnePasswordCredentialVaultItemSpecInput,
    type OnePasswordCredentialVaultItemState as OnePasswordCredentialVaultItemState,
    type OnePasswordFillVaultItemOperationRequest as OnePasswordFillVaultItemOperationRequest,
    type OnePasswordFillVaultItemOperationResult as OnePasswordFillVaultItemOperationResult,
    type OnePasswordOAuthAction as OnePasswordOAuthAction,
    type OnePasswordRecoverVaultItemOperationRequest as OnePasswordRecoverVaultItemOperationRequest,
    type OnePasswordRequestAccessVaultItemOperationRequest as OnePasswordRequestAccessVaultItemOperationRequest,
    type PasskeyVaultItemOperationResult as PasskeyVaultItemOperationResult,
    type PaymentRequestVaultItem as PaymentRequestVaultItem,
    type PaymentRequestVaultItemSpec as PaymentRequestVaultItemSpec,
    type PaymentRequestVaultItemState as PaymentRequestVaultItemState,
    type PrepareCheckoutVaultItemOperationRequest as PrepareCheckoutVaultItemOperationRequest,
    type RegisterPasskeyVaultItemOperationRequest as RegisterPasskeyVaultItemOperationRequest,
    type RemovePaymentMethodVaultItemOperationRequest as RemovePaymentMethodVaultItemOperationRequest,
    type RemovePaymentMethodVaultItemOperationResult as RemovePaymentMethodVaultItemOperationResult,
    type RestartVerificationVaultItemOperationRequest as RestartVerificationVaultItemOperationRequest,
    type ShopPayCardState as ShopPayCardState,
    type ShopPayCardVaultItemSpec as ShopPayCardVaultItemSpec,
    type ShopPayWalletState as ShopPayWalletState,
    type ShopPayWalletVaultItemSpec as ShopPayWalletVaultItemSpec,
    type SingleUseCardBillingAddress as SingleUseCardBillingAddress,
    type VaultCardAliases as VaultCardAliases,
    type VaultCardFillField as VaultCardFillField,
    type VaultCheckoutContext as VaultCheckoutContext,
    type VaultFillField as VaultFillField,
    type VaultFillFieldResult as VaultFillFieldResult,
    type VaultItem as VaultItem,
    type VaultItemAction as VaultItemAction,
    type VaultItemEvent as VaultItemEvent,
    type VaultItemOperationResponse as VaultItemOperationResponse,
    type VaultPaymentMethod as VaultPaymentMethod,
    type VaultPaymentMethodAmount as VaultPaymentMethodAmount,
    type VaultPaymentMethodBalance as VaultPaymentMethodBalance,
    type VaultWebmcpBinding as VaultWebmcpBinding,
    type VgsCardInput as VgsCardInput,
    type VgsCardState as VgsCardState,
    type VgsCardVaultItemSpec as VgsCardVaultItemSpec,
    type VgsWalletState as VgsWalletState,
    type VgsWalletVaultItemSpec as VgsWalletVaultItemSpec,
    type WalletVaultItemSpec as WalletVaultItemSpec,
    type WalletVaultItemState as WalletVaultItemState,
    type WebmcpInvokeVaultItemOperationRequest as WebmcpInvokeVaultItemOperationRequest,
    type WebmcpInvokeVaultItemOperationResult as WebmcpInvokeVaultItemOperationResult,
    type ItemListResponse as ItemListResponse,
    type ItemEventsResponse as ItemEventsResponse,
    type ItemRetrieveParams as ItemRetrieveParams,
    type ItemUpdateParams as ItemUpdateParams,
    type ItemDeleteParams as ItemDeleteParams,
    type ItemEventsParams as ItemEventsParams,
    type ItemPerformOperationParams as ItemPerformOperationParams,
    type ItemUpsertParams as ItemUpsertParams,
  };
}
