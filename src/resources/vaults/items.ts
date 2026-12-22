// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ItemsAPI from './items';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Items extends APIResource {
  /**
   * The response advertises operations that are valid in the item's current state
   * and live data that can be requested through `expand`. Read each operation's
   * description before using it. Expanded data is fetched from the provider and is
   * not persisted in the vault item. Requesting an unavailable expansion returns 409
   * instead of a partial item. Pending credential items return a collection action.
   * Kernel-hosted active collection links are renewed atomically on expiry for ready
   * or pending items without changing the item version. Invoke collect to open a
   * form for a ready item without clearing values. Sensitive credential values are
   * never returned.
   *
   * @example
   * ```ts
   * const vaultItem = await client.vaults.items.retrieve('x', {
   *   id_or_name: 'id_or_name',
   * });
   * ```
   */
  retrieve(key: string, params: ItemRetrieveParams, options?: RequestOptions): APIPromise<VaultItem> {
    const { id_or_name, ...query } = params;
    return this._client.get(path`/vaults/${id_or_name}/items/${key}`, { query, ...options });
  }

  /**
   * Credential updates require type credential and the current version, and change
   * only values or description; omitted values are preserved, nonempty strings
   * replace, and null or empty strings clear supported fields. Clearing required
   * text/email/password values returns pending_collection; browser forms still
   * require nonempty required inputs. Card updates may omit type for compatibility
   * with legacy requests. Requested cards accept a replacement specification.
   * Pending issuance requests may update provider-supported fields on their existing
   * request, subject to atomic provider approval checks; omitted optional fields
   * remain unchanged and explicit empty lists clear them. Wallet/provider binding
   * and unsupported fields cannot change after authorization starts. An uncertain
   * update enters recovery_required; delete the card and create a new one rather
   * than retrying the update. Checkout cards may be edited between authorizations. A
   * Link card authorized with browser_id and page_url cannot be changed; delete it
   * and create a new card with the updated details.
   *
   * @example
   * ```ts
   * const vaultItem = await client.vaults.items.update('x', {
   *   id_or_name: 'id_or_name',
   *   spec: {
   *     provider: 'link',
   *     wallet: 'link-wallet',
   *     payment_method_id: 'pm_example',
   *     amount: 3000,
   *     currency: 'usd',
   *     merchant_name: 'Example Store',
   *     merchant_url: 'https://store.example.com',
   *     context:
   *       'The order total changed to USD 30.00 including shipping and taxes for one notebook. Update this unapproved request rather than creating a second payment.',
   *   },
   *   type: 'card',
   * });
   * ```
   */
  update(key: string, params: ItemUpdateParams, options?: RequestOptions): APIPromise<VaultItem> {
    const { id_or_name, ...body } = params;
    return this._client.patch(path`/vaults/${id_or_name}/items/${key}`, { body, ...options });
  }

  /**
   * Credential entries include safe field metadata and non-sensitive values. Listing
   * never creates or renews collection sessions; only an existing unexpired active
   * session is included. Use single-item GET or collect to obtain a fresh link.
   *
   * @example
   * ```ts
   * const vaultItems = await client.vaults.items.list(
   *   'id_or_name',
   * );
   * ```
   */
  list(idOrName: string, options?: RequestOptions): APIPromise<ItemListResponse> {
    return this._client.get(path`/vaults/${idOrName}/items`, options);
  }

  /**
   * Unresolved payment operations normally block deletion, including operations on
   * child cards of a wallet. Deleting a connected Kernel wallet first blocks new
   * payments on it, then removes its enrolled card. If that fails, the wallet is
   * kept and keeps refusing payments; retry the deletion. A Link, Kernel or Shop Pay
   * card in recovery_required for issuance, or an AgentCard card in
   * recovery_required whose checkout create response returned no authorization ID,
   * may be explicitly abandoned by deleting that card directly; deleting its wallet
   * or vault remains blocked until the card is deleted. Deleting or recreating an
   * item is not proof that a payment did not occur. Deleting a managed auth
   * credential item leaves the connection and its saved credential unchanged.
   * Deleting a 1Password credential_account stops its fills at once and, when no
   * other vault uses the person's connection, revokes it at 1Password; until
   * 1Password confirms, this returns 409 provider_revocation_pending and Kernel
   * keeps retrying.
   *
   * @example
   * ```ts
   * await client.vaults.items.delete('x', {
   *   id_or_name: 'id_or_name',
   * });
   * ```
   */
  delete(key: string, params: ItemDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { id_or_name } = params;
    return this._client.delete(path`/vaults/${id_or_name}/items/${key}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * List immutable audit events for a vault item
   *
   * @example
   * ```ts
   * const vaultItemEvents = await client.vaults.items.events(
   *   'key',
   *   { id_or_name: 'id_or_name' },
   * );
   * ```
   */
  events(key: string, params: ItemEventsParams, options?: RequestOptions): APIPromise<ItemEventsResponse> {
    const { id_or_name, ...query } = params;
    return this._client.get(path`/vaults/${id_or_name}/items/${key}/events`, { query, ...options });
  }

  /**
   * Retrieve the item first and invoke only an operation listed in
   * `available_operations`, following its natural-language description. Availability
   * is rechecked at execution time; unavailable operations return 409. Authorization
   * and preparation may call an external provider and return updated state. Link
   * cards advertise authorize; pass browser_id and page_url from the final checkout
   * page so Kernel can inspect the checkout. Eligible unused AgentCard cards
   * advertise prepare_checkout, which requires checkout context and obtains device
   * approval before native Square Pay. Keep the returned approval page open, poll
   * until ready_to_submit, then submit before preparation.expires_at. Unused
   * preparations expire automatically and cannot be reused. If spend-request
   * creation is rejected with a non-retryable provider error, the card item is
   * deleted and the provider's error code and message are returned. Rate limits
   * return HTTP 429 and retain the card item; stop, back off, and retry the same
   * authorize operation.
   *
   * Ready Kernel cards advertise fill. Fill delivers card details for a few minutes;
   * submit checkout promptly after filling. A repeated fill is safe.
   *
   * Fill returns a value-free execution result. Validation failures before writing
   * return 400 (invalid request or targets), 403 (access or destination denied), 404
   * (resource not found), or 409 (item or browser not ready). Once writing starts,
   * known partial failures and indeterminate field outcomes return 200 with status
   * `failed` or `unknown`. Fill never submits the page, so it is safe to retry after
   * a failure, an `unknown` outcome, or a transport error.
   *
   * Connected Kernel wallets may advertise add_payment_method, which returns a
   * single-use hosted card_enrollment link for a card, or with enrollment server a
   * single-use card_ingest URL for the card's issuer, and remove_payment_method,
   * which removes one card without affecting the others. Both operations require
   * vaults:write in addition to vaults:use on the vault for scoped API keys, and
   * return 403 without both permissions.
   *
   * @example
   * ```ts
   * const vaultItemOperationResponse =
   *   await client.vaults.items.performOperation('key', {
   *     id_or_name: 'id_or_name',
   *     type: 'authorize',
   *     browser_id: 'browser-session-id',
   *     page_url: 'https://store.example.com/checkout',
   *   });
   * ```
   */
  performOperation(
    key: string,
    params: ItemPerformOperationParams,
    options?: RequestOptions,
  ): APIPromise<VaultItemOperationResponse> {
    const { id_or_name, ...body } = params;
    return this._client.post(path`/vaults/${id_or_name}/items/${key}/operations`, {
      body,
      maxRetries: 0,
      ...options,
    });
  }

  /**
   * Create an item under a key unique within its vault, or retrieve the existing
   * item when its specification matches. An identical card PUT returns the existing
   * card in any lifecycle state without polling the provider, reauthorizing,
   * replacing aliases, or resetting recovery. Conflicting specifications return 409.
   * Provider-specific authorization requirements and retry behavior are described in
   * the item's request schema. Do not use credential items to store, collect, or
   * fill credit card data, including card numbers (PANs), security codes (CVV/CVC),
   * or expiration dates. Use wallet, payment_request and card item types for credit
   * cards and payment checkout instead. Where enabled, Link and Kernel purchases can
   * be payment_request items parented by their wallet; card items remain supported
   * for them and for AgentCard reusable cards.
   *
   * @example
   * ```ts
   * const vaultItem = await client.vaults.items.upsert('x', {
   *   id_or_name: 'id_or_name',
   *   spec: { provider: 'managed_auth' },
   *   type: 'credential',
   * });
   * ```
   */
  upsert(key: string, params: ItemUpsertParams, options?: RequestOptions): APIPromise<VaultItem> {
    const { id_or_name, ...body } = params;
    return this._client.put(path`/vaults/${id_or_name}/items/${key}`, { body, ...options });
  }
}

/**
 * Start enrollment of a card in a connected Kernel wallet, including its first
 * card, only when the wallet advertises add_payment_method. Returns a new payment
 * method in pending_enrollment with a single-use action. Card details go directly
 * to the card vault and are never accepted by this API. With enrollment hosted
 * (the default) the action is a card_enrollment URL for the cardholder, which
 * expires after 30 minutes. With enrollment server the action is a card_ingest URL
 * that the card's issuer posts the card to from its backend, which expires after 5
 * minutes; server enrollment returns 409 when it is not configured for the
 * organization's card backend. A failed or expired enrollment does not affect the
 * wallet's other payment methods. Scoped API keys require vaults:write in addition
 * to vaults:use on this vault; otherwise the operation returns 403.
 */
export interface AddPaymentMethodVaultItemOperationRequest {
  type: 'add_payment_method';

  /**
   * hosted returns a card_enrollment link for the cardholder. server returns a
   * card_ingest URL for the card's issuer to post the card to server to server.
   */
  enrollment?: 'hosted' | 'server';
}

/**
 * The payment method created in pending_enrollment. Deliver a card_enrollment
 * action.url to the cardholder; it is a single-use capability and must not be
 * logged. A card_ingest action.url is posted to by the card's issuer. Observe
 * completion through the wallet's payment_methods expansion.
 */
export interface AddPaymentMethodVaultItemOperationResult {
  payment_method: VaultPaymentMethod;

  type: 'add_payment_method';
}

/**
 * The in-flight or most recent checkout authorization. Present while a checkout is
 * pending approval and after it settles.
 */
export interface AgentcardCheckoutAuthorization {
  id: string;

  amount_cents: number;

  created_at: string;

  currency: string;

  merchant: string;

  psp: string;

  status: 'awaiting_approval' | 'approved' | 'declined' | 'expired';

  actual_cents?: number;

  /**
   * Display amount shown on the approval screen.
   */
  amount?: string;

  /**
   * Source of the approved amount. `processor` is read from the processor request or
   * payment; `agent` is the item's declared amount; `page` is the checkout page
   * total; `none` means no amount was named. `display_only` appears only on
   * authorizations recovered without a provider read. `agent` and `display_only`
   * don't prove what the processor charged.
   */
  amount_authority?: 'processor' | 'agent' | 'page' | 'none' | 'display_only';

  /**
   * Whether the processor charged the approved amount. Absent when there was no
   * charge to compare, including tokenization checkouts.
   */
  amount_verified?: boolean;

  approval_url?: string;

  /**
   * Browser session that submitted the checkout.
   */
  browser_id?: string;

  /**
   * Amount the processor reported collecting. Absent when the provider didn't
   * observe a charge.
   */
  charged_amount_cents?: number;

  /**
   * Currency of `charged_amount_cents`. Absent when the provider didn't observe a
   * charge.
   */
  charged_currency?: string;

  /**
   * What the processor collected. `none` means the checkout produced a token or
   * payment method that the merchant charges later. Absent when the provider
   * reported nothing, which is common for tokenization checkouts; use item events
   * and the merchant's order record instead.
   */
  charged_kind?: 'captured' | 'authorized' | 'none';

  expected_cents?: number;

  expires_at?: string;

  psp_error_code?: string;

  reason?: string;

  replay_attempted?: boolean;

  /**
   * Whether the processor response was delivered to the browser.
   */
  replay_delivered?: boolean;

  /**
   * HTTP status of the replayed processor response.
   */
  replay_status?: number;
}

/**
 * One-use processor-bound checkout preparation. Keep the approval page open
 * through device handoff, including Adyen encryption. The amount is declared by
 * the caller and does not constrain the merchant's eventual charge. Adyen device
 * approval and browser Authorised responses are not capture or fulfillment
 * evidence.
 */
export interface AgentcardCheckoutPreparation {
  browser_id: string;

  created_at: string;

  environment: 'production' | 'sandbox' | 'shared';

  merchant_origin: string;

  psp: AgentcardPreparedProcessor;

  /**
   * Preparation consumed means egress claimed the preparation and it cannot be
   * reused. It does not mean the attempt settled. Use the enclosing item's status as
   * the lifecycle indicator; item consumed means the attempt settled, not that an
   * order or charge succeeded.
   */
  status: 'creating' | 'awaiting_approval' | 'ready' | 'consumed' | 'cancelled' | 'expired' | 'unknown';

  id?: string;

  approval_url?: string;

  /**
   * When ready, the absolute deadline to submit the first native request; no later
   * than provider readiness expiry or 30 seconds after Kernel first observes
   * readiness. Polling never extends this deadline.
   */
  expires_at?: string;
}

export type AgentcardPreparedProcessor =
  | 'square'
  | 'braintree'
  | 'worldpay'
  | 'bambora'
  | 'mercado_pago'
  | 'adyen';

/**
 * Let a browser attached to the item's vault sign in with a stored passkey. Only
 * invoke when the item advertises `arm_passkey`. Returns immediately; there is no
 * time limit. While armed, when a page in that browser whose origin matches the
 * passkey's relying party asks for a passkey (`navigator.credentials.get`,
 * including autofill requests made at page load), Kernel answers with this
 * passkey. The private key never enters the browser: Kernel signs on its servers,
 * using the origin Chrome reports for the requesting frame. Arming a passkey for a
 * relying party replaces any passkey armed earlier in the browser for the same
 * relying party. The arm lasts until `disarm_passkey`, the browser ends, the vault
 * is detached, or the item or field is deleted. Drive the sign-in with your own
 * browser tools and inspect the page to confirm it. A page opened in a new tab or
 * window can run its first scripts before Kernel's handler attaches; if such a
 * page asks for a passkey as soon as it loads, reload it. While armed, any script
 * running on the relying party's pages can obtain a sign-in without user
 * interaction, as with a password manager that fills automatically; disarm when
 * the task is done. Passkeys report a signature counter of 0 and backup flags, as
 * synced passkeys do.
 */
export interface ArmPasskeyVaultItemOperationRequest {
  /**
   * Browser session ID, not a reusable browser name.
   */
  browser_id: string;

  type: 'arm_passkey';

  /**
   * Passkey field to arm. Required when more than one passkey field holds a passkey.
   */
  field?: string;
}

/**
 * Authorize a Link, Kernel, VGS or Shop Pay card using its existing purchase
 * specification. Use only after explicit user approval and when the item
 * advertises authorize; follow the advertised operation's description. For a Link
 * or Shop Pay card, pass browser_id and page_url together while the browser is on
 * the final checkout page: Kernel confirms that checkout is open, sends it to the
 * provider as the merchant, and limits fill to that checkout's origin in any
 * browser with this vault attached. For Link it also chooses how the credential is
 * delivered. Omitting both issues a virtual card that fills any page on the
 * merchant origin. Once approval has been requested, browser_id and page_url are
 * ignored and authorize only re-checks the request. Browser and checkout
 * inspection errors occur before any provider request and can be retried once the
 * browser is on the checkout page. Kernel and VGS cards require browser_id on
 * initial authorization and do not accept page_url: browser_id names the browser
 * that will pay, which must have this vault attached. Authorize does not need
 * card-form fields or selectors. For Kernel cards whose cardholder enters a fresh
 * CVC on an encrypting card form, and for VGS cards whose browser egress chains
 * through its proxy, Kernel tries to route that browser through the card vault's
 * proxy as soon as the card is ready, so when possible authorize and retrieve the
 * card until fill is advertised before opening the payment step, or
 * reload/re-enter the payment step once fill is advertised if it was already open.
 * Other cards, non-chaining VGS browsers, and any card whose early routing fails
 * are routed at their first fill.
 */
export interface AuthorizeVaultItemOperationRequest {
  type: 'authorize';

  /**
   * Browser session ID, not a reusable browser name. The browser must have this
   * vault attached.
   */
  browser_id?: string;

  /**
   * Exact current top-level URL of the final checkout page open in browser_id.
   */
  page_url?: string;
}

/**
 * Live Link card request. Test-mode card creation is not supported. The spec can
 * be changed with PATCH until the card is authorized at a checkout. Authorize it
 * with the browser at final checkout: Kernel inspects the checkout through WebMCP
 * and internally chooses a merchant-bound Link Pay Token when supported or a
 * virtual card otherwise. Callers do not choose how the credential is delivered;
 * after authorize, state.credential_type reports it.
 */
export type CardVaultItemSpec =
  | CardVaultItemSpec.LinkCardVaultItemSpec
  | CardVaultItemSpec.AgentCardCardVaultItemSpec
  | KernelCardVaultItemSpec
  | ShopPayCardVaultItemSpec
  | VgsCardVaultItemSpec;

export namespace CardVaultItemSpec {
  /**
   * Live Link card request. Test-mode card creation is not supported. The spec can
   * be changed with PATCH until the card is authorized at a checkout. Authorize it
   * with the browser at final checkout: Kernel inspects the checkout through WebMCP
   * and internally chooses a merchant-bound Link Pay Token when supported or a
   * virtual card otherwise. Callers do not choose how the credential is delivered;
   * after authorize, state.credential_type reports it.
   */
  export interface LinkCardVaultItemSpec {
    /**
     * Integer amount in minor currency units, at most 50000. With recurring, the
     * spending limit per period, not a lifetime total.
     */
    amount: number;

    context: string;

    currency: string;

    merchant_name: string;

    merchant_url: string;

    /**
     * Payment-method ID returned by the referenced wallet's payment-method listing.
     * The provider decides whether the selected funding method can satisfy the card
     * request.
     */
    payment_method_id: string;

    provider: 'link';

    /**
     * Connected Link wallet item key.
     */
    wallet: string;

    line_items?: Array<LinkCardVaultItemSpec.LineItem>;

    metadata?: { [key: string]: string };

    /**
     * Recurring terms for a subscription or other repeated purchase. The amount
     * becomes the spending limit for each period of interval_count intervals, for
     * example every 2 weeks. The merchant schedules charges. The card stays ready
     * after each charge until it expires or is deleted; do not create a new card each
     * period. Deleting the card, its wallet or its vault first cancels the credential
     * with Link, so later charges decline; if Link cannot be reached, deletion returns
     * 409 provider_revocation_pending and should be retried. Deletion does not cancel
     * the subscription with the merchant. Recurring terms cannot be changed once the
     * card is authorized.
     */
    recurring?: LinkCardVaultItemSpec.Recurring;

    totals?: Array<LinkCardVaultItemSpec.Total>;
  }

  export namespace LinkCardVaultItemSpec {
    export interface LineItem {
      name: string;

      description?: string;

      image_url?: string;

      product_url?: string;

      quantity?: number;

      sku?: string;

      totals?: Array<LineItem.Total>;

      /**
       * Unit amount in minor currency units.
       */
      unit_amount?: number;

      url?: string;
    }

    export namespace LineItem {
      export interface Total {
        /**
         * Total amount in minor currency units.
         */
        amount: number;

        display_text: string;

        type: string;
      }
    }

    /**
     * Recurring terms for a subscription or other repeated purchase. The amount
     * becomes the spending limit for each period of interval_count intervals, for
     * example every 2 weeks. The merchant schedules charges. The card stays ready
     * after each charge until it expires or is deleted; do not create a new card each
     * period. Deleting the card, its wallet or its vault first cancels the credential
     * with Link, so later charges decline; if Link cannot be reached, deletion returns
     * 409 provider_revocation_pending and should be retried. Deletion does not cancel
     * the subscription with the merchant. Recurring terms cannot be changed once the
     * card is authorized.
     */
    export interface Recurring {
      interval: 'day' | 'week' | 'month' | 'year';

      /**
       * Number of intervals per period. Link defaults it to 1.
       */
      interval_count?: number;
    }

    export interface Total {
      /**
       * Total amount in minor currency units.
       */
      amount: number;

      display_text: string;

      type: string;
    }
  }

  /**
   * AgentCard reusable live payment card. Test-mode card creation is not supported.
   * Each checkout creates an authorization for spec.merchant / spec.amount that the
   * cardholder approves, unless AgentCard runs it under one of the cardholder's
   * autopilot rules. The card stays ready after each authorization.
   */
  export interface AgentCardCardVaultItemSpec {
    /**
     * Integer amount in minor currency units.
     */
    amount: number;

    currency: string;

    /**
     * Merchant name shown on the cardholder's approval screen.
     */
    merchant: string;

    provider: 'agentcard';

    /**
     * Wallet item key used to authorize checkouts.
     */
    wallet: string;

    /**
     * Opaque card ID returned by AgentCard for a card in the connected wallet. Pass it
     * through unchanged without assuming a prefix or format. Omitted, the cardholder
     * picks on the approval screen.
     */
    card_id?: string;

    /**
     * Origin of the top-level checkout page, such as https://shop.example.com: https,
     * a lowercase host, a port only when it is not 443, and no path. http is accepted
     * only for localhost test pages. Checkouts without a preparation send it to
     * AgentCard, which uses it to match the cardholder's autopilot rules; prepared
     * checkouts send the preparation's merchant_origin instead. Kernel sends the
     * declared value and does not compare it with the page the browser has open.
     * Omitted, those checkouts ask the cardholder to approve. Card updates replace the
     * whole spec, so an update that omits it removes it.
     */
    checkout_origin?: string;

    /**
     * Discount as a positive number of minor currency units; 500 takes 5.00 off.
     * Requires line_items.
     */
    discount?: number;

    /**
     * What the next checkout buys, listed on the cardholder's approval screen above
     * the total. Display only: the cardholder approves amount, or the amount the
     * processor charges, and a line total that disagrees with it changes nothing they
     * pay. Amounts are in minor units of currency. Sent only for checkouts without a
     * preparation; omitted, the approval screen shows the merchant and amount alone.
     * Card updates replace the whole spec, so set the cart again for each checkout.
     */
    line_items?: Array<AgentCardCardVaultItemSpec.LineItem>;

    /**
     * Shipping charge in minor currency units. Requires line_items.
     */
    shipping?: number;

    /**
     * Cart subtotal in minor currency units. Requires line_items.
     */
    subtotal?: number;

    /**
     * Tax in minor currency units. Requires line_items.
     */
    tax?: number;
  }

  export namespace AgentCardCardVaultItemSpec {
    /**
     * One product on the AgentCard approval screen.
     */
    export interface LineItem {
      quantity: number;

      /**
       * The product's name as the store shows it.
       */
      title: string;

      /**
       * The line's total in minor currency units. Shown instead of unit_amount times
       * quantity when both are set; a line with neither shows without a price.
       */
      amount?: number;

      /**
       * Shown beside the title.
       */
      brand?: string;

      /**
       * https URL of the product's picture. AgentCard shows pictures only from the image
       * hosts it allows and shows the line without one otherwise.
       */
      image_url?: string;

      /**
       * The options the shopper chose, such as "Size S · Pink".
       */
      options?: string;

      /**
       * Price of one, in minor currency units. The line shows unit_amount times
       * quantity.
       */
      unit_amount?: number;
    }
  }
}

/**
 * Issued Link cards retain encrypted card material for the fill operation. Link
 * cards do not expose aliases or support egress substitution.
 */
export type CardVaultItemState =
  | CardVaultItemState.LinkCardState
  | CardVaultItemState.AgentCardCardState
  | KernelCardState
  | ShopPayCardState
  | VgsCardState;

export namespace CardVaultItemState {
  /**
   * Issued Link cards retain encrypted card material for the fill operation. Link
   * cards do not expose aliases or support egress substitution.
   */
  export interface LinkCardState {
    provider: 'link';

    /**
     * recovery_required means an original provider operation has an unresolved outcome
     * and the card cannot be used. Reads keep observing a known provider request and
     * may clear the recovery. To continue, delete this card and create a new one;
     * deleting cancels the original request when its ID is known and keeps the
     * recovery evidence. The user may see an approval request for the original card
     * and should approve only the new one.
     */
    status:
      | 'requested'
      | 'pending_authorization'
      | 'ready'
      | 'consumed'
      | 'expired'
      | 'declined'
      | 'recovery_required';

    /**
     * The Link spend request's credential_type, set when authorize sends the request
     * to Link. Absent before authorize and after Link rejects the request; a ready
     * card without it fills like card. card is a Link virtual card; fill it with field
     * bindings. link_pay_token is a Link Pay Token that Kernel supplies through the
     * checkout's Link WebMCP tool; fill it without fields.
     */
    credential_type?: 'card' | 'link_pay_token';

    domains?: Array<string>;

    masks?: LinkCardState.Masks;

    status_reason?: string;
  }

  export namespace LinkCardState {
    export interface Masks {
      brand?: string;

      last4?: string;

      /**
       * Last four digits of the network token presented to the merchant.
       */
      token_last4?: string;

      [k: string]: string | undefined;
    }
  }

  export interface AgentCardCardState {
    provider: 'agentcard';

    /**
     * ready_to_submit is device readiness for at most 30 seconds. consumed means the
     * prepared attempt has settled, not that an order succeeded. stopped cannot be
     * reused. outcome_unknown requires merchant reconciliation and blocks new
     * requests. recovery_required means the original checkout outcome is unresolved.
     * Automatic reuse is blocked. Known authorization IDs must be reconciled through
     * provider observations or support. When no authorization ID was returned, an
     * explicitly confirmed item deletion may abandon the unresolved attempt so the
     * caller can create a replacement; deletion does not prove that the original
     * attempt failed. It does not mean declined or expired.
     */
    status:
      | 'requested'
      | 'ready'
      | 'preparing'
      | 'ready_to_submit'
      | 'pending_approval'
      | 'consumed'
      | 'stopped'
      | 'outcome_unknown'
      | 'degraded'
      | 'recovery_required';

    aliases?: ItemsAPI.VaultCardAliases;

    /**
     * The in-flight or most recent checkout authorization. Present while a checkout is
     * pending approval and after it settles.
     */
    authorization?: ItemsAPI.AgentcardCheckoutAuthorization;

    masks?: AgentCardCardState.Masks;

    /**
     * One-use processor-bound checkout preparation. Keep the approval page open
     * through device handoff, including Adyen encryption. The amount is declared by
     * the caller and does not constrain the merchant's eventual charge. Adyen device
     * approval and browser Authorised responses are not capture or fulfillment
     * evidence.
     */
    preparation?: ItemsAPI.AgentcardCheckoutPreparation;

    status_reason?: string;
  }

  export namespace AgentCardCardState {
    export interface Masks {
      brand?: string;

      last4?: string;

      /**
       * Last four digits of the network token presented to the merchant.
       */
      token_last4?: string;

      [k: string]: string | undefined;
    }
  }
}

/**
 * Return the credential item with its collection action. Supported for ready and
 * pending_collection credential items. Always render the same form from every
 * form-supported field; passkey fields have no form input and are omitted. No
 * caller-selected field subsets or form overrides are accepted. Reuse an active
 * Kernel-hosted session or renew an expired session atomically. Customer-hosted
 * forms use their own backend and ordinary item GET/PATCH. Opening the form does
 * not clear values or change readiness or item version. To observe edits on a
 * ready item, record its version and poll GET without wait until the version
 * changes, then reconcile the returned state. Version changes may also come from
 * PATCH; they do not identify a particular form submission. Customer-hosted apps
 * use their own submission callback, including for unchanged forms. The wait
 * parameter waits for readiness, not edits.
 */
export interface CollectVaultItemOperationRequest {
  type: 'collect';
}

/**
 * Report a real merchant transaction outcome for an issued Kernel card or Shop Pay
 * credential. Kernel alias cards record the outcome without contacting the issuer.
 * Shop Pay accepts PURCHASE, AUTHORIZATION and CAPTURE. Never infer success from
 * filling checkout or receiving a credential. Supply the observed status,
 * transaction type, actual amount, currency and timestamp. Unknown outcomes
 * require manual reconciliation, not retry. Each purchase accepts one report.
 */
export interface ConfirmTransactionVaultItemOperationRequest {
  /**
   * Actual transaction amount in minor units, no greater than the approved limit.
   */
  amount: number;

  /**
   * Must match the approved purchase currency (case-insensitive ISO 4217 code,
   * normalized to uppercase).
   */
  currency: string;

  /**
   * Time the merchant outcome was observed.
   */
  occurred_at: string;

  status: 'APPROVED' | 'DECLINED' | 'PENDING' | 'ERROR' | 'CANCELLED';

  transaction_type:
    | 'PURCHASE'
    | 'AUTHORIZATION'
    | 'CAPTURE'
    | 'REFUND'
    | 'REVERSAL'
    | 'VERIFICATION'
    | 'CHARGEBACK'
    | 'FRAUD';

  type: 'confirm_transaction';

  /**
   * Why the purchase did not succeed, for any other outcome, such as 3ds_challenge,
   * captcha, login_required, timeout or site_error. payment_declined goes only with
   * DECLINED, which takes no other code. Shop Pay reports it to Shop Pay; Kernel
   * cards store it with the purchase without reporting it.
   */
  failure_code?: string;

  /**
   * The merchant's order number, for an APPROVED outcome. Shop Pay reports it to
   * Shop Pay; Kernel cards store it with the purchase without reporting it.
   */
  order_id?: string;

  /**
   * The merchant's https order page, for an APPROVED outcome. Shop Pay reports it to
   * Shop Pay; Kernel cards store it with the purchase without reporting it.
   */
  order_url?: string;
}

export interface CredentialAccountVaultItem {
  id: string;

  available_expansions: Array<CredentialAccountVaultItem.AvailableExpansion>;

  /**
   * Advertises 1pw_recover when Kernel can recover a failed account link. Recovery
   * is unavailable while authorization is pending or after the connection has
   * already been reset.
   */
  available_operations: Array<CredentialAccountVaultItem.AvailableOperation>;

  created_at: string;

  /**
   * Immutable item key assigned when the item is created.
   */
  key: string;

  spec: OnePasswordCredentialAccountSpec;

  state: OnePasswordCredentialAccountState;

  type: 'credential_account';

  updated_at: string;

  action?: OnePasswordOAuthAction;

  expires_at?: string;
}

export namespace CredentialAccountVaultItem {
  /**
   * Live data that can currently be requested by passing its type to the item GET
   * expand parameter.
   */
  export interface AvailableExpansion {
    description: string;

    type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
  }

  /**
   * An operation that is currently valid for this item. Read the description before
   * invoking it through the item operations endpoint.
   */
  export interface AvailableOperation {
    description: string;

    type:
      | 'authorize'
      | 'restart_verification'
      | 'confirm_transaction'
      | 'collect'
      | 'prepare_checkout'
      | 'fill'
      | 'arm_passkey'
      | 'register_passkey'
      | 'disarm_passkey'
      | '1pw_create_access_request'
      | '1pw_access_request_status'
      | '1pw_fill'
      | '1pw_recover'
      | '1pw_disconnect'
      | '1pw_update_access_token'
      | 'update_access_token'
      | 'webmcp_invoke'
      | 'add_payment_method'
      | 'remove_payment_method'
      | 'link_balance_setup';
  }
}

export interface CredentialAccountVaultItemRequest {
  spec: OnePasswordCredentialAccountSpec;

  type: 'credential_account';
}

/**
 * One schema-derived form for the item, available in ready or pending_collection
 * state. Render every form-supported field as editable; omit passkey fields and
 * preserve their stored values. Prefill non-sensitive values, and allow existing
 * sensitive values to be preserved or replaced without ever revealing them. No
 * field subsets or per-request form configuration exist. Validate required fields
 * against the resulting values, including preserved secrets. Submit changed values
 * only, using the version used to render the form. A totp field shows whether a
 * seed is stored and accepts a new authenticator secret; leaving it blank keeps
 * the stored seed. Before a totp value is submitted, the form shows the current
 * code and the user confirms the code their authenticator app shows; Kernel-hosted
 * submission verifies that code server-side against the current or an adjacent
 * 30-second window and stores nothing if it doesn't match. Scoped hosted
 * submission rejects passkey edits; those writes require the ordinary
 * authenticated item API. Customer forms likewise omit passkeys from their
 * payloads. Save edits atomically. A successful hosted submission increments the
 * version, marks ready, and consumes the session; an empty edit may complete
 * collection while preserving values. A customer form uses PATCH for changed
 * values and does not send an empty PATCH when nothing changed. Kernel-hosted
 * bearer sessions require no Kernel account and are bound to the item version.
 * Expired, superseded, consumed, or deleted-item sessions cannot submit.
 * Authenticated item GET renews expired active sessions for ready or pending
 * items; pending items always receive an action. A ready item with no active
 * session omits the action until collect is invoked. Concurrent renewals return
 * the same link. Renewal changes neither values nor item version. An expired link
 * cannot renew itself. The hosted form handles its collection protocol; callers
 * only open the returned URL and do not extract or submit its token through the
 * public API. For customer-hosted forms, use @onkernel/vault-react and an
 * authenticated customer backend calling the ordinary item GET/PATCH API. Kernel
 * does not store customer collection URLs or authenticate the customer's end
 * users. Treat URLs and submitted values as secrets and exclude them from logs,
 * traces, and errors.
 */
export interface CredentialCollectionAction {
  /**
   * Expiry of the Kernel-hosted collection link (30 minutes after issuance).
   */
  expires_at: string;

  name: 'collect';

  /**
   * Time-scoped hosted form URL (vault.kernel.sh in production). Open this URL as
   * returned; treat it as a secret.
   */
  url: string;
}

export interface CredentialVaultFieldDefinition {
  /**
   * Stable field name used to key values, updates, and browser fills.
   */
  name: string;

  /**
   * Whether a nonempty value is required for readiness and form submission.
   */
  required: boolean;

  /**
   * Whether the value is omitted from every item response. Reserve true for secrets
   * such as passwords, API tokens, and TOTP seeds. Ordinary usernames and email
   * addresses should be false so the form can display and prefill them.
   */
  sensitive: boolean;

  /**
   * Text, email, password, and totp have form inputs; passkey does not and is
   * omitted from both Kernel-hosted and customer React forms. Password, totp, and
   * passkey must be sensitive. A totp value is an RFC 4648 Base32 generator seed
   * (case-insensitive, optional trailing padding), not a current code. Through the
   * item API it must be canonical Base32; reject invalid or empty decoded seeds. A
   * form takes the authenticator setup key a site shows (spaces and dashes allowed)
   * or its otpauth://totp link, accepts 16 to 103 Base32 characters, and requires a
   * current code from the user's authenticator app before saving it. Browser fill
   * generates an RFC 6238 code at execution time using HMAC-SHA1, 6 digits, and a
   * 30-second period. Preserve leading zeros; never fill the seed. Custom
   * algorithms, digits, and periods are unsupported, and forms reject otpauth links
   * that request them or HOTP. A passkey value is a JSON-encoded FIDO Credential
   * Exchange Format passkey object with unpadded base64url `credentialId`,
   * `userHandle` (at most 64 bytes), and `key` (a PKCS#8 ECDSA P-256 private key), a
   * lowercase `rpId` domain, and optional `username` and `userDisplayName`. Other
   * CXF members are ignored. Passkeys are never filled into pages; use arm_passkey
   * to sign in with one and register_passkey to create one.
   */
  type: CredentialVaultFieldType;

  /**
   * Optional human-readable display label. It is returned as non-secret metadata and
   * never affects value keys, updates, or browser fills. Use single-line, trimmed
   * display text without control or formatting characters. The server enforces a
   * 128-byte UTF-8 limit.
   */
  label?: string;
}

/**
 * A field definition without a value. Field updates add fields with this shape and
 * set their values in `fields`.
 */
export interface CredentialVaultFieldDefinitionInput {
  /**
   * Unique stable field name used to key values, updates, and browser fills.
   */
  name: string;

  /**
   * Text, email, password, and totp have form inputs; passkey does not and is
   * omitted from both Kernel-hosted and customer React forms. Password, totp, and
   * passkey must be sensitive. A totp value is an RFC 4648 Base32 generator seed
   * (case-insensitive, optional trailing padding), not a current code. Through the
   * item API it must be canonical Base32; reject invalid or empty decoded seeds. A
   * form takes the authenticator setup key a site shows (spaces and dashes allowed)
   * or its otpauth://totp link, accepts 16 to 103 Base32 characters, and requires a
   * current code from the user's authenticator app before saving it. Browser fill
   * generates an RFC 6238 code at execution time using HMAC-SHA1, 6 digits, and a
   * 30-second period. Preserve leading zeros; never fill the seed. Custom
   * algorithms, digits, and periods are unsupported, and forms reject otpauth links
   * that request them or HOTP. A passkey value is a JSON-encoded FIDO Credential
   * Exchange Format passkey object with unpadded base64url `credentialId`,
   * `userHandle` (at most 64 bytes), and `key` (a PKCS#8 ECDSA P-256 private key), a
   * lowercase `rpId` domain, and optional `username` and `userDisplayName`. Other
   * CXF members are ignored. Passkeys are never filled into pages; use arm_passkey
   * to sign in with one and register_passkey to create one.
   */
  type: CredentialVaultFieldType;

  /**
   * Optional human-readable display label. It is returned as non-secret metadata and
   * never affects value keys, updates, or browser fills. Use single-line, trimmed
   * display text without control or formatting characters. The server enforces a
   * 128-byte UTF-8 limit.
   */
  label?: string;

  required?: boolean;

  /**
   * Set false explicitly for ordinary usernames, email addresses, and other
   * non-secret identifiers. Reserve true for secrets such as passwords, API tokens,
   * and TOTP seeds. Password, totp, and passkey fields must be true. Omission
   * defaults to true for safety; do not rely on that default for every field. False
   * permits API reads and form prefilling.
   */
  sensitive?: boolean;
}

export interface CredentialVaultFieldInput {
  /**
   * Unique stable field name used to key values, updates, and browser fills.
   */
  name: string;

  /**
   * Text, email, password, and totp have form inputs; passkey does not and is
   * omitted from both Kernel-hosted and customer React forms. Password, totp, and
   * passkey must be sensitive. A totp value is an RFC 4648 Base32 generator seed
   * (case-insensitive, optional trailing padding), not a current code. Through the
   * item API it must be canonical Base32; reject invalid or empty decoded seeds. A
   * form takes the authenticator setup key a site shows (spaces and dashes allowed)
   * or its otpauth://totp link, accepts 16 to 103 Base32 characters, and requires a
   * current code from the user's authenticator app before saving it. Browser fill
   * generates an RFC 6238 code at execution time using HMAC-SHA1, 6 digits, and a
   * 30-second period. Preserve leading zeros; never fill the seed. Custom
   * algorithms, digits, and periods are unsupported, and forms reject otpauth links
   * that request them or HOTP. A passkey value is a JSON-encoded FIDO Credential
   * Exchange Format passkey object with unpadded base64url `credentialId`,
   * `userHandle` (at most 64 bytes), and `key` (a PKCS#8 ECDSA P-256 private key), a
   * lowercase `rpId` domain, and optional `username` and `userDisplayName`. Other
   * CXF members are ignored. Passkeys are never filled into pages; use arm_passkey
   * to sign in with one and register_passkey to create one.
   */
  type: CredentialVaultFieldType;

  /**
   * Alternative to value for custom credential collection web apps. Use this only if
   * you run your own credential collection web app and want values encrypted in the
   * browser, sent to your backend still encrypted, and forwarded to Kernel's API
   * still encrypted. In every other case, including server-side code that already
   * holds the plaintext, use value. Request a key from GET
   * /vaults/{id_or_name}/encryption_key with alg=RSA-OAEP-256 for compact JWE (kid,
   * alg and enc in the protected header, no compression), or alg=HPKE-ML-KEM-768 for
   * the hpke-v1 envelope described on VaultHPKEEncryptionKey. The decrypted value
   * follows the same rules as value, including that an empty string clears the field
   * on update. A kid that is not this vault's key returns 400
   * encryption_key_mismatch; fetch the key again and re-encrypt. Other malformed or
   * undecryptable values return 400 invalid_request. The whole request body is
   * limited to 128 KiB.
   */
  encrypted_value?: string;

  /**
   * Optional human-readable display label. It is returned as non-secret metadata and
   * never affects value keys, updates, or browser fills. Use single-line, trimmed
   * display text without control or formatting characters. The server enforces a
   * 128-byte UTF-8 limit.
   */
  label?: string;

  required?: boolean;

  /**
   * Set false explicitly for ordinary usernames, email addresses, and other
   * non-secret identifiers. Reserve true for secrets such as passwords, API tokens,
   * and TOTP seeds. Password, totp, and passkey fields must be true. Omission
   * defaults to true for safety; do not rely on that default for every field. False
   * permits API reads and form prefilling.
   */
  sensitive?: boolean;

  /**
   * Optional initial value satisfying the declared type, at most 16 KiB in UTF-8
   * bytes. Omit to leave unset; null and empty strings are rejected on creation.
   * Sensitive values are encrypted and never copied into the returned spec. Use this
   * unless your own credential collection web app encrypts values in the browser;
   * mutually exclusive with encrypted_value.
   */
  value?: string;
}

export interface CredentialVaultFieldState {
  has_value: boolean;

  /**
   * Present exactly when has_value is true and the field is not sensitive. Reflects
   * the latest developer or human edit. For totp, has_value indicates a stored seed;
   * neither the seed nor a generated code is returned.
   */
  value?: string;
}

/**
 * Text, email, password, and totp have form inputs; passkey does not and is
 * omitted from both Kernel-hosted and customer React forms. Password, totp, and
 * passkey must be sensitive. A totp value is an RFC 4648 Base32 generator seed
 * (case-insensitive, optional trailing padding), not a current code. Through the
 * item API it must be canonical Base32; reject invalid or empty decoded seeds. A
 * form takes the authenticator setup key a site shows (spaces and dashes allowed)
 * or its otpauth://totp link, accepts 16 to 103 Base32 characters, and requires a
 * current code from the user's authenticator app before saving it. Browser fill
 * generates an RFC 6238 code at execution time using HMAC-SHA1, 6 digits, and a
 * 30-second period. Preserve leading zeros; never fill the seed. Custom
 * algorithms, digits, and periods are unsupported, and forms reject otpauth links
 * that request them or HOTP. A passkey value is a JSON-encoded FIDO Credential
 * Exchange Format passkey object with unpadded base64url `credentialId`,
 * `userHandle` (at most 64 bytes), and `key` (a PKCS#8 ECDSA P-256 private key), a
 * lowercase `rpId` domain, and optional `username` and `userDisplayName`. Other
 * CXF members are ignored. Passkeys are never filled into pages; use arm_passkey
 * to sign in with one and register_passkey to create one.
 */
export type CredentialVaultFieldType = 'text' | 'email' | 'password' | 'totp' | 'passkey';

/**
 * Set exactly one of value or encrypted_value. Use value unless the update comes
 * from your own credential collection web app that encrypts values in the browser;
 * see encrypted_value.
 */
export interface CredentialVaultFieldUpdate {
  /**
   * Alternative to value for custom credential collection web apps. Use this only if
   * you run your own credential collection web app and want values encrypted in the
   * browser, sent to your backend still encrypted, and forwarded to Kernel's API
   * still encrypted. In every other case, including server-side code that already
   * holds the plaintext, use value. Request a key from GET
   * /vaults/{id_or_name}/encryption_key with alg=RSA-OAEP-256 for compact JWE (kid,
   * alg and enc in the protected header, no compression), or alg=HPKE-ML-KEM-768 for
   * the hpke-v1 envelope described on VaultHPKEEncryptionKey. The decrypted value
   * follows the same rules as value, including that an empty string clears the field
   * on update. A kid that is not this vault's key returns 400
   * encryption_key_mismatch; fetch the key again and re-encrypt. Other malformed or
   * undecryptable values return 400 invalid_request. The whole request body is
   * limited to 128 KiB.
   */
  encrypted_value?: string;

  /**
   * Replacement value (at most 16 KiB in UTF-8 bytes), or null or an empty string to
   * immediately clear the stored value. Clearing a required form-supported field
   * reopens collection; clearing an optional field does not prevent readiness.
   * Values must satisfy the declared field type. For totp, value is the generator
   * seed, never a current code. For passkey, value is the JSON-encoded CXF passkey
   * object. Clearing a required totp field reopens collection, like a password.
   * Clearing a required passkey field returns 400 because it cannot be collected in
   * a form.
   */
  value?: string | null;
}

export interface CredentialVaultItem {
  id: string;

  available_expansions: Array<CredentialVaultItem.AvailableExpansion>;

  /**
   * Kernel credentials advertise collect and fill when eligible. 1Password
   * credentials advertise 1pw_create_access_request until a request is made,
   * 1pw_access_request_status while its approval is pending (and
   * 1pw_create_access_request again once the 3-minute status-check window has
   * passed), and 1pw_fill after access is granted. Managed auth credentials
   * advertise fill while ready and nothing otherwise.
   */
  available_operations: Array<CredentialVaultItem.AvailableOperation>;

  created_at: string;

  /**
   * Immutable item key assigned when the item is created.
   */
  key: string;

  /**
   * Stored-token credentials omit account and never return access_token or
   * integration_key.
   */
  spec: CredentialVaultItemSpec;

  state: CredentialVaultItemState;

  type: 'credential';

  updated_at: string;

  /**
   * Starts at 1 and increments on PATCH and successful hosted submission, but not
   * collection-link renewal. Managed auth credentials stay at 1; changes to the
   * underlying credential are read at fill time and do not change the version.
   */
  version: number;

  /**
   * One schema-derived form for the item, available in ready or pending_collection
   * state. Render every form-supported field as editable; omit passkey fields and
   * preserve their stored values. Prefill non-sensitive values, and allow existing
   * sensitive values to be preserved or replaced without ever revealing them. No
   * field subsets or per-request form configuration exist. Validate required fields
   * against the resulting values, including preserved secrets. Submit changed values
   * only, using the version used to render the form. A totp field shows whether a
   * seed is stored and accepts a new authenticator secret; leaving it blank keeps
   * the stored seed. Before a totp value is submitted, the form shows the current
   * code and the user confirms the code their authenticator app shows; Kernel-hosted
   * submission verifies that code server-side against the current or an adjacent
   * 30-second window and stores nothing if it doesn't match. Scoped hosted
   * submission rejects passkey edits; those writes require the ordinary
   * authenticated item API. Customer forms likewise omit passkeys from their
   * payloads. Save edits atomically. A successful hosted submission increments the
   * version, marks ready, and consumes the session; an empty edit may complete
   * collection while preserving values. A customer form uses PATCH for changed
   * values and does not send an empty PATCH when nothing changed. Kernel-hosted
   * bearer sessions require no Kernel account and are bound to the item version.
   * Expired, superseded, consumed, or deleted-item sessions cannot submit.
   * Authenticated item GET renews expired active sessions for ready or pending
   * items; pending items always receive an action. A ready item with no active
   * session omits the action until collect is invoked. Concurrent renewals return
   * the same link. Renewal changes neither values nor item version. An expired link
   * cannot renew itself. The hosted form handles its collection protocol; callers
   * only open the returned URL and do not extract or submit its token through the
   * public API. For customer-hosted forms, use @onkernel/vault-react and an
   * authenticated customer backend calling the ordinary item GET/PATCH API. Kernel
   * does not store customer collection URLs or authenticate the customer's end
   * users. Treat URLs and submitted values as secrets and exclude them from logs,
   * traces, and errors.
   */
  action?: CredentialCollectionAction | CredentialVaultItem.OnePasswordAccessApprovalAction;
}

export namespace CredentialVaultItem {
  /**
   * Live data that can currently be requested by passing its type to the item GET
   * expand parameter.
   */
  export interface AvailableExpansion {
    description: string;

    type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
  }

  /**
   * An operation that is currently valid for this item. Read the description before
   * invoking it through the item operations endpoint.
   */
  export interface AvailableOperation {
    description: string;

    type:
      | 'authorize'
      | 'restart_verification'
      | 'confirm_transaction'
      | 'collect'
      | 'prepare_checkout'
      | 'fill'
      | 'arm_passkey'
      | 'register_passkey'
      | 'disarm_passkey'
      | '1pw_create_access_request'
      | '1pw_access_request_status'
      | '1pw_fill'
      | '1pw_recover'
      | '1pw_disconnect'
      | '1pw_update_access_token'
      | 'update_access_token'
      | 'webmcp_invoke'
      | 'add_payment_method'
      | 'remove_payment_method'
      | 'link_balance_setup';
  }

  export interface OnePasswordAccessApprovalAction {
    /**
     * The access_request_reference value from url, for approving inside your own iOS
     * or Android app with 1Password's action extension or authorization activity. Pass
     * it unchanged; the grant comes back to your app, and 1pw_access_request_status
     * records it in Kernel. Treat it like url, which carries the same request text,
     * and keep it out of logs.
     */
    access_request_reference: string;

    /**
     * Steps for the agent to hand approval to the human and poll the resulting
     * decision.
     */
    instructions: string;

    name: '1password_access_approval';

    /**
     * Native 1Password approval link. Present it to the account owner unchanged,
     * except that you may append `&return_url=<URL-encoded URL>` so 1Password sends
     * them back to your app after they decide (1Password 8.12.46 or later on iOS,
     * Android and desktop). It does not grant access until they approve in their app.
     */
    url: string;
  }
}

/**
 * Ask the end-user whether to link their site credential through 1Password. If
 * they choose 1Password, connect their account and request access to a login in
 * their own non-shared vault; passkeys are not supported. If they decline or that
 * path fails, collect a Kernel-hosted credential item instead. Never automatically
 * retry an uncertain 1Password request. After an uncertain fill, inspect the page
 * to see the result of the fill. Do not use credential items for credit card data.
 * Use wallet, payment_request and card item types instead. Kernel credentials
 * declare fields and may enter pending_collection. 1Password credentials either
 * reference a connected credential_account or store a supplied access token and
 * integration key encrypted on the item. They store no login values or selectors.
 * Managed auth credentials reference a managed auth connection in the same project
 * that already has a saved credential, and read it at fill time; they store no
 * values. Repeating the original creation request returns the current item without
 * overwriting later state. A different request at the same key returns 409.
 */
export interface CredentialVaultItemRequest {
  /**
   * Credential fields are for login and other non-payment credentials. Do not store,
   * collect, or fill credit card data in credential items. Use wallet,
   * payment_request and card item types for credit cards and payment checkout
   * instead. Field order is preserved in the user-facing collection form, so list
   * fields in the same top-to-bottom order as the website.
   */
  spec: CredentialVaultItemSpecInput;

  type: 'credential';
}

/**
 * Stored-token credentials omit account and never return access_token or
 * integration_key.
 */
export type CredentialVaultItemSpec =
  | KernelCredentialVaultItemSpec
  | OnePasswordCredentialVaultItemSpec
  | ManagedAuthCredentialVaultItemSpec;

/**
 * Credential fields are for login and other non-payment credentials. Do not store,
 * collect, or fill credit card data in credential items. Use wallet,
 * payment_request and card item types for credit cards and payment checkout
 * instead. Field order is preserved in the user-facing collection form, so list
 * fields in the same top-to-bottom order as the website.
 */
export type CredentialVaultItemSpecInput =
  | KernelCredentialVaultItemSpecInput
  | OnePasswordCredentialVaultItemSpecInput
  | ManagedAuthCredentialVaultItemSpecInput;

export interface CredentialVaultItemSpecUpdate {
  /**
   * Field definitions to append, with the same defaults as creation. Set their
   * values in `fields` in the same update. Names must be unique after removals; at
   * most 32 fields may result. A required passkey field needs a value in `fields`. A
   * required totp field without a value leaves the item pending_collection until a
   * form or a later update sets it.
   */
  add_fields?: Array<CredentialVaultFieldDefinitionInput>;

  /**
   * Recognizable site or service name used as the form title, without suffixes such
   * as sign-in credentials. An empty string clears it. Display text only, not an
   * enforced destination policy. The server also enforces a 16 KiB UTF-8 byte limit.
   */
  description?: string;

  /**
   * Hostname of the site this login is for, such as rippling.com. Collection pages
   * and link previews show the site's icon and domain. Setting it also puts the
   * domain in the collection link's query string (/collect?d=<domain>#token=...),
   * where anyone with the link can read it without the token. An empty string clears
   * it. Display text only, not an enforced destination policy.
   */
  domain?: string;

  fields?: { [key: string]: CredentialVaultFieldUpdate };

  /**
   * Names of fields to delete with their values. Unknown names return 400. At least
   * one field must remain.
   */
  remove_fields?: Array<string>;
}

export type CredentialVaultItemState =
  | KernelCredentialVaultItemState
  | OnePasswordCredentialVaultItemState
  | ManagedAuthCredentialVaultItemState;

/**
 * Atomically update description, field definitions, and selected values. Omitted
 * properties are preserved. `remove_fields` deletes definitions and their values,
 * then `add_fields` appends definitions, then `fields` sets values, including for
 * added fields. An existing field's definition cannot be edited in place; to
 * change it, remove the field and add it again, in the same update or a later one.
 * The old value is deleted with it. Unknown field names return 400; stale versions
 * or mismatched item types return 409 without changing the item. A successful
 * update increments version and invalidates outstanding Kernel-hosted collection
 * sessions. If required values remain missing, return pending_collection and a
 * fresh collection action. Otherwise return ready without an action; collect can
 * open the form again without clearing values. Customer URLs have no
 * Kernel-managed expiry. 1Password and managed auth credentials return 409.
 */
export interface CredentialVaultItemUpdateRequest {
  spec: CredentialVaultItemSpecUpdate;

  type: 'credential';

  /**
   * Expected current item version from the latest read.
   */
  version: number;

  /**
   * Optional immutable item ID precondition. Returns 409 if the key now identifies a
   * different item. Accepted writes target this immutable ID, preventing
   * replacement-key races. Supply this when submitting a form bound to a previously
   * read item.
   */
  expected_item_id?: string;
}

/**
 * Stop a browser from using this item's passkeys: removes its armed passkeys and
 * its pending registration into this item. Pages that already loaded keep Kernel's
 * WebAuthn handler but get the browser's own behavior.
 */
export interface DisarmPasskeyVaultItemOperationRequest {
  /**
   * Browser session ID, not a reusable browser name.
   */
  browser_id: string;

  type: 'disarm_passkey';

  /**
   * Limit disarming to one passkey field. Omit to disarm every passkey field of the
   * item.
   */
  field?: string;
}

/**
 * Use a vault item in a browser session, for example to fill a login or payment
 * form. Only invoke when the item advertises `fill`; the advertised operation
 * describes the inputs that item needs. Requires `browser_id` and usually
 * `page_url`; some items also require `fields`. Browser and vault must belong to
 * the same project. Kernel checks access and allowed destinations before filling;
 * providing a page URL does not authorize a destination.
 *
 * Fill never submits forms or clicks buttons, though input and change events may
 * trigger site behavior. It is not atomic: completed steps are not rolled back.
 * Fill does not consume the item, so a failed or indeterminate fill is safe to
 * retry. A retry right after an indeterminate fill may wait up to 15 seconds for
 * the earlier attempt's browser lock to expire, and can still get a 409 conflict
 * for up to a minute while the browser's host finishes it.
 *
 * Secret values are never returned or included in operation logs, traces, audit
 * events, or error details. This does not prevent an agent with unrestricted
 * browser access from reading values from the page or other browser observation
 * surfaces.
 */
export interface FillVaultItemOperationRequest {
  /**
   * Browser session ID, not a reusable browser name.
   */
  browser_id: string;

  type: 'fill';

  /**
   * Field bindings, when the item's advertised fill operation requires them. Each
   * selector is searched in the main frame and all descendant frames and must
   * resolve to exactly one editable input or select, matched directly or through a
   * containing element; zero or multiple candidates fail, and no two bindings may
   * resolve to the same element. Select elements match an option by value, not
   * label. All bindings are validated before any write, then filled in request
   * order, stopping at the first failure. If the page navigates or a target
   * disappears, fill stops rather than choosing another page or element.
   */
  fields?: Array<VaultFillField>;

  /**
   * Exact current top-level page URL, including path, query, and fragment. Must
   * match exactly one open page in the browser; zero or multiple matches fail. No
   * prefix or glob matching. When an item allows omitting it, the browser must have
   * exactly one open page.
   */
  page_url?: string;

  /**
   * @deprecated Ignored. Fill sets no operation deadline; typing pace adapts to the
   * length of the values instead. Accepted for compatibility.
   */
  timeout_ms?: number;
}

export interface FillVaultItemOperationResult {
  /**
   * One result per request binding, in request order; empty when the fill used no
   * bindings. After the first failed or unknown field, all remaining fields are
   * not_attempted. If the whole result is lost, every field is unknown.
   */
  fields: Array<VaultFillFieldResult>;

  /**
   * Completed when the fill finished. Failed when execution stopped with known
   * outcomes. Unknown when an outcome cannot be determined. Completed means values
   * were supplied to the page, not that the site accepted or submitted them.
   */
  status: 'completed' | 'failed' | 'unknown';

  type: 'fill';
}

/**
 * A ready Kernel card funded by a payment method supports authorize, fill, then
 * submit checkout. A single-use card (source single_use_card) is ready on
 * creation, supports only fill, and is expired from expires_at; Kernel deletes its
 * stored details shortly after expires_at. It has no payment_method_id or
 * funding_status. Card details are delivered for a few minutes after fill; submit
 * promptly. Repeated fill is safe and never submits checkout. Visa purchases
 * require a spend_approval action before details are issued; Mastercard purchases
 * need no hosted approval. masks.last4 is the enrolled card's last four digits;
 * masks.token_last4, when present, is the token's last four digits shown to the
 * merchant. Kernel does not observe whether the merchant charged the card.
 */
export interface KernelCardState {
  provider: 'kernel';

  /**
   * payment_method for a purchase funded by a wallet payment method; single_use_card
   * for a card whose details were supplied with single_use_card.
   */
  source: 'payment_method' | 'single_use_card';

  /**
   * pending_authorization waits for cardholder approval on Visa purchases or fresh
   * security-code collection on alias-mode purchases through the spend_approval
   * action; an unused link expires after 30 minutes. Alias-mode cards become ready
   * after collection and expire at the temporary security-code alias deadline, by
   * default five or fifteen minutes later, depending on the card's storage backend.
   * An expired alias purchase requires a new card. recovery_required means
   * verification, approving the purchase or issuing the one-time code has an
   * unresolved outcome. A server-classified initial attestation failure before
   * intent dispatch may advertise restart_verification to prepare a fresh local
   * verification link; this does not approve spending or replay any provider
   * request. Unclassified legacy recovery and uncertain intent creation cannot
   * restart. Kernel never approves again or issues another code for the item
   * automatically. To continue, delete this card and create a new purchase; the
   * cardholder approves the new purchase separately. Recovery while reporting a
   * merchant transaction cannot be deleted and must be reconciled with support. When
   * status_reason says the provider refused retrieval before acceptance, no code was
   * issued and a later read retries. declined means the card network refused to
   * issue a code.
   */
  status:
    | 'requested'
    | 'pending_authorization'
    | 'ready'
    | 'consumed'
    | 'expired'
    | 'declined'
    | 'recovery_required';

  /**
   * Informational registrable domain. Fill is locked to merchant_url's exact origin,
   * except that a single-use card fills on any https page of this registrable
   * domain.
   */
  domains?: Array<string>;

  /**
   * Whether payment_method_id can still fund this purchase. unavailable means the
   * method is being removed or awaits recovery, so authorization, fill and
   * confirmation are refused until it recovers. removed means the method was removed
   * from its wallet, so this purchase can no longer be paid; create a new purchase
   * with another method. Neither changes status, which still reports what already
   * happened to this purchase.
   */
  funding_status?: 'available' | 'unavailable' | 'removed';

  masks?: KernelCardState.Masks;

  /**
   * Wallet-scoped ID of the payment method funding this purchase. It is bound when
   * the purchase is created and never changes; purchases created before payment
   * methods could be selected report the wallet's default card, card.
   */
  payment_method_id?: string;

  status_reason?: string;
}

export namespace KernelCardState {
  export interface Masks {
    brand?: string;

    last4?: string;

    /**
     * Last four digits of the network token presented to the merchant.
     */
    token_last4?: string;

    [k: string]: string | undefined;
  }
}

/**
 * One live purchase with a Kernel-enrolled card. Authorization obtains an agentic
 * network token number, expiry and one-time 3-digit code. They are stored
 * encrypted for the fill operation, which types them only on merchant_url's
 * origin; the merchant's own checkout submits the payment. The one-time code is
 * valid until the item's expires_at; fill and submit checkout before then.
 * Mastercard purchases need no cardholder approval. A Visa purchase returns a
 * spend_approval action: the cardholder approves it with a Visa passkey, and
 * Kernel registers a Visa intent for one transaction up to the amount before
 * issuing the code. For supported cards whose network cannot be enrolled for
 * agentic tokens, authorize returns pending_authorization with a spend_approval
 * action to collect a fresh security code in a hosted field. Once collected, the
 * card is ready and can be filled before its expires_at, by default five or
 * fifteen minutes after collection, depending on the card's storage backend. An
 * expired card requires a new purchase. Fill types those details on merchant_url's
 * origin. The amount, merchant_url and merchant_country are recorded but do not
 * restrict payment requests sent by the browser. Card updates are not supported;
 * delete and create a new item instead. With single_use_card the item is instead a
 * single-use card whose details the caller supplies, such as a virtual card from
 * its issuer. It is not funded by a payment method, is ready on creation, and
 * supports only fill: Kernel stores the details encrypted, never returns them, and
 * fills them on any https page whose registrable domain (state.domains) is
 * merchant_url's, including its subdomains. Fill does not consume it. From
 * expires_at it is expired and can no longer be filled; Kernel deletes its stored
 * details shortly after expires_at. Deleting the card, its wallet or its vault
 * deletes them immediately. amount, currency and the merchant fields are recorded
 * but not enforced. Repeating the identical request returns the existing card; any
 * other request with the same key returns 409, as does repeating it once the
 * expired card's details have been deleted.
 */
export interface KernelCardVaultItemSpec {
  /**
   * Integer amount in minor currency units (at most 1000000), bound to the one-time
   * code.
   */
  amount: number;

  /**
   * ISO 4217 code. Supported: aud, brl, cad, chf, czk, dkk, eur, gbp, hkd, inr, jpy,
   * krw, mxn, nok, nzd, pln, sek, sgd, usd, zar.
   */
  currency: string;

  merchant_name: string;

  /**
   * Merchant checkout URL. Fill is allowed only on this URL's origin.
   */
  merchant_url: string;

  provider: 'kernel';

  /**
   * Key of the Kernel wallet item whose enrolled card pays.
   */
  wallet: string;

  /**
   * Single-use cards only. From this time the card is expired and can no longer be
   * filled; Kernel deletes its stored details shortly after. Deleting the card, its
   * wallet or its vault deletes them immediately. Defaults to 2 hours after
   * creation, capped at the end of the card's expiry month; a requested time must be
   * in the future, at most 24 hours after creation, and not after the end of the
   * card's expiry month. Returned in UTC.
   */
  expires_at?: string;

  /**
   * Actual merchant category when known. Omit rather than invent a category.
   */
  merchant_category?: string;

  /**
   * Actual merchant MCC when known. Omit rather than invent a code. 0000 is not
   * accepted.
   */
  merchant_category_code?: string;

  /**
   * The merchant's ISO 3166-1 alpha-2 country code. Required for Visa cards, whose
   * one-time code is issued for the merchant's country.
   */
  merchant_country?: string;

  /**
   * Wallet-scoped payment method ID from the wallet's payment_methods expansion.
   * Omission selects the wallet's default card, ID card, for compatibility with
   * existing requests; it never falls back to another method, and a wallet without a
   * default card requires the ID. The purchase is bound to the method's enrolled
   * card and network token, so later operations cannot switch funding. Not allowed
   * with single_use_card.
   */
  payment_method_id?: string;

  /**
   * Details of a card the caller supplies, such as a single-use virtual card from
   * its issuer. Mutually exclusive with payment_method_id. The card details are
   * stored encrypted for fill and never returned; reads return only reference.
   * Kernel deletes them shortly after the card's expires_at; deleting the card, its
   * wallet or its vault deletes them immediately. A card whose expiry month has
   * ended is rejected.
   */
  single_use_card?: KernelSingleUseCard;
}

export interface KernelCredentialVaultItemSpec {
  /**
   * Ordered field definitions rendered in this order by credential collection forms.
   */
  fields: Array<CredentialVaultFieldDefinition>;

  provider: 'kernel';

  /**
   * Recognizable site or service name displayed verbatim as the form title, without
   * suffixes such as sign-in credentials. Display text only, not an enforced
   * destination policy.
   */
  description?: string;

  /**
   * Hostname of the site this login is for, shown on collection pages and link
   * previews. Display text only, not an enforced destination policy.
   */
  domain?: string;
}

/**
 * Credential fields are for login and other non-payment credentials. Do not store,
 * collect, or fill credit card data in credential items. Use wallet,
 * payment_request and card item types for credit cards and payment checkout
 * instead. Field order is preserved in the user-facing collection form, so list
 * fields in the same top-to-bottom order as the website.
 */
export interface KernelCredentialVaultItemSpecInput {
  /**
   * Ordered field definitions. Use the website's top-to-bottom field order; the
   * collection form renders this order unchanged.
   */
  fields: Array<CredentialVaultFieldInput>;

  provider: 'kernel';

  /**
   * The site's recognizable display name, used verbatim as the user-facing form
   * title (for example, Hacker News). Use only the site or service name; do not
   * append sign-in, login, credentials, or task instructions. This is display text,
   * not an enforced destination policy. At most 16 KiB in UTF-8 bytes.
   */
  description?: string;

  /**
   * Hostname of the site this login is for, such as rippling.com, without a scheme
   * or path. Collection pages and link previews show the site's icon and domain.
   * Setting it also puts the domain in the collection link's query string
   * (/collect?d=<domain>#token=...), where anyone with the link can read it without
   * the token. Display text only, not an enforced destination policy.
   */
  domain?: string;
}

export interface KernelCredentialVaultItemState {
  /**
   * Exactly one entry for each declared field.
   */
  fields: { [key: string]: CredentialVaultFieldState };

  provider: 'kernel';

  /**
   * Ready means all required fields have values, not that a login succeeded.
   * Optional fields may remain unset.
   */
  status: 'pending_collection' | 'ready';
}

/**
 * One live purchase funded by the Kernel wallet payment method named by
 * payment_method_id. The method must be active and eligible when the request is
 * created. The purchase is bound to that method; later operations cannot switch
 * funding, and removing the method makes the purchase unusable rather than moving
 * it to another card. Approval, issuance, fill and the alias fallback behave as
 * described for KernelCardVaultItemSpec.
 */
export interface KernelPaymentRequestVaultItemSpec {
  /**
   * Integer amount in minor currency units (at most 1000000), bound to the one-time
   * code.
   */
  amount: number;

  /**
   * ISO 4217 code. Supported: aud, brl, cad, chf, czk, dkk, eur, gbp, hkd, inr, jpy,
   * krw, mxn, nok, nzd, pln, sek, sgd, usd, zar.
   */
  currency: string;

  merchant_name: string;

  /**
   * Merchant checkout URL. Fill is allowed only on this URL's origin.
   */
  merchant_url: string;

  /**
   * Payment method ID from the wallet's payment_methods expansion.
   */
  payment_method_id: string;

  provider: 'kernel';

  /**
   * Key of the Kernel wallet item that owns the payment method.
   */
  wallet: string;

  /**
   * Actual merchant category when known. Omit rather than invent a category.
   */
  merchant_category?: string;

  /**
   * Actual merchant MCC when known. Omit rather than invent a code. 0000 is not
   * accepted.
   */
  merchant_category_code?: string;

  /**
   * The merchant's ISO 3166-1 alpha-2 country code. Required for Visa cards, whose
   * one-time code is issued for the merchant's country.
   */
  merchant_country?: string;
}

/**
 * Details of a card the caller supplies, such as a single-use virtual card from
 * its issuer. Mutually exclusive with payment_method_id. The card details are
 * stored encrypted for fill and never returned; reads return only reference.
 * Kernel deletes them shortly after the card's expires_at; deleting the card, its
 * wallet or its vault deletes them immediately. A card whose expiry month has
 * ended is rejected.
 */
export interface KernelSingleUseCard {
  /**
   * The caller's identifier for the card, such as the issuer's card ID. Returned
   * unchanged on reads.
   */
  reference?: string;
}

export interface KernelWalletState {
  provider: 'kernel';

  /**
   * connected means the wallet is usable. New wallets are created connected and
   * empty. A wallet holds zero or more cards as payment methods, added with
   * add_payment_method, removed with remove_payment_method and listed by the
   * payment_methods expansion; each can pay once it reports
   * capabilities.single_use_card.eligible. A wallet with no cards, before its first
   * card or after its last is removed, is still connected. A wallet created before
   * cards were added with add_payment_method holds a default card, ID card; while
   * that card's enrollment is pending, its card_enrollment action is on the card in
   * the payment_methods expansion, not on the wallet. pending_authorization,
   * degraded and reconnect_required appear only on a wallet created before cards
   * were payment methods and not yet upgraded. Reads preserve its stored state until
   * the operator upgrade; payment and deletion requests are refused until then.
   */
  status: 'pending_authorization' | 'connected' | 'reconnect_required' | 'degraded';

  status_reason?: string;
}

/**
 * Cards stored with Kernel-managed credentials, each a payment method of the
 * wallet. Creation returns a connected wallet with no cards and no action. Add
 * each card with the add*payment_method operation, which returns a card_enrollment
 * action: the cardholder enters the card and their email on a Kernel-hosted page.
 * Kernel then enrolls each card for an agentic network token when the issuer
 * supports it. The card number never reaches Kernel. The connected wallet's
 * payment_methods expansion lists the cards; capabilities.single_use_card.eligible
 * is false, with a network_token*\* reason, until the card has a network token,
 * and authorize returns 400 for such a card unless Kernel supports checkout
 * delivery without a network token for that card. In that case, fill types the
 * checkout details. Visa purchases require the cardholder to complete a
 * spend_approval action before Kernel issues a one-time code; Mastercard purchases
 * need no hosted approval.
 */
export interface KernelWalletVaultItemSpec {
  provider: 'kernel';
}

/**
 * Get the Link page where the user sets up Link balance, adds money to it, and
 * chooses an approval threshold for this wallet's Link client. Kernel does not yet
 * create spend requests under that approval policy, so cards from this wallet
 * still require the user's approval even when they are paid from the balance.
 * Available on connected Link wallets. Kernel first reads Link's user info and
 * returns 409 unless Link reports eligible_for_balance as true, which depends on
 * both the user and the wallet's Link client. Both amounts are suggestions the
 * page prefills; the user makes the final choice. Send only what needs to change:
 * desired_balance_amount to ask for money to be added, desired_transaction_limit
 * to set or change the threshold, or both for first-time setup.
 */
export interface LinkBalanceSetupVaultItemOperationRequest {
  type: 'link_balance_setup';

  /**
   * Balance, in cents, the user should end up with. The page prefills the amount to
   * add to reach it and skips adding money when the balance already covers it. Whole
   * dollars only. Link refuses links that ask the user to add more than $150 at
   * once.
   */
  desired_balance_amount?: number;

  /**
   * Approval threshold, in cents, to prefill. Link skips approval only for spend
   * requests created under its approval policy, which Kernel cards do not use yet.
   * Whole dollars, at most $500 because a single spend request cannot exceed $500.
   * When set the page always shows the threshold step; when omitted it skips it.
   */
  desired_transaction_limit?: number;
}

/**
 * Share url with the user; only the user can complete the page. It does not expire
 * and is the same for first-time setup, adding money and changing the threshold.
 * Observe the result through the payment_methods expansion (a method with type
 * balance and its balance.available) rather than assuming the user finished.
 */
export interface LinkBalanceSetupVaultItemOperationResult {
  type: 'link_balance_setup';

  url: string;
}

/**
 * One entry of Link's `GET /shipping_addresses` response, passed through as Link
 * reports it. Kernel never stores it.
 */
export interface LinkShippingAddress {
  /**
   * Link shipping address ID.
   */
  id: string;

  is_default: boolean;

  nickname: string | null;

  /**
   * Link's nullable postal address fields. Omitted from the shipping address when
   * Link reports null.
   */
  address?: LinkShippingAddress.Address;
}

export namespace LinkShippingAddress {
  /**
   * Link's nullable postal address fields. Omitted from the shipping address when
   * Link reports null.
   */
  export interface Address {
    /**
     * State, province or region.
     */
    administrative_area: string | null;

    country_code: string | null;

    dependent_locality: string | null;

    line_1: string | null;

    line_2: string | null;

    /**
     * City or town.
     */
    locality: string | null;

    name: string | null;

    postal_code: string | null;

    sorting_code: string | null;
  }
}

/**
 * Link's `GET /userinfo` response for the connected wallet, passed through as Link
 * reports it when the `link_user_info` expansion is requested. Kernel never stores
 * it. Null fields are null at Link; omitted fields were not reported. Amounts are
 * in the minor unit of `default_spend_request_currency`.
 */
export interface LinkUserInfo {
  /**
   * Stable Link user ID.
   */
  id: string | null;

  email: string | null;

  first_name: string | null;

  last_name: string | null;

  name: string | null;

  phone: string | null;

  /**
   * The Link user's postal address. Omitted when Link reports none.
   */
  address?: LinkUserInfo.Address;

  /**
   * Link's agent wallet spend limits, per transaction and over rolling periods.
   */
  agent_wallet_spend_limits?: LinkUserInfo.AgentWalletSpendLimits;

  /**
   * Verification Link requires from the user before the agent wallet can spend.
   */
  agent_wallet_step_up?: LinkUserInfo.AgentWalletStepUp;

  /**
   * Lowercase ISO currency Link applies to a spend request created without one.
   */
  default_spend_request_currency?: string;

  /**
   * Whether the user can fund purchases from a Link balance.
   */
  eligible_for_balance?: boolean;
}

export namespace LinkUserInfo {
  /**
   * The Link user's postal address. Omitted when Link reports none.
   */
  export interface Address {
    city: string | null;

    country: string | null;

    line1: string | null;

    line2: string | null;

    postal_code: string | null;

    state: string | null;
  }

  /**
   * Link's agent wallet spend limits, per transaction and over rolling periods.
   */
  export interface AgentWalletSpendLimits {
    daily: AgentWalletSpendLimits.Daily;

    per_transaction: AgentWalletSpendLimits.PerTransaction;

    thirty_day: AgentWalletSpendLimits.ThirtyDay;
  }

  export namespace AgentWalletSpendLimits {
    export interface Daily {
      /**
       * Null means unlimited.
       */
      limit: number | null;

      /**
       * Amount still available in the rolling period; null means unlimited.
       */
      remaining: number | null;

      /**
       * Amount already spent in the rolling period.
       */
      used: number;
    }

    export interface PerTransaction {
      /**
       * Null means unlimited.
       */
      limit: number | null;
    }

    export interface ThirtyDay {
      /**
       * Null means unlimited.
       */
      limit: number | null;

      /**
       * Amount still available in the rolling period; null means unlimited.
       */
      remaining: number | null;

      /**
       * Amount already spent in the rolling period.
       */
      used: number;
    }
  }

  /**
   * Verification Link requires from the user before the agent wallet can spend.
   */
  export interface AgentWalletStepUp {
    /**
     * URL where the user completes verification; null when no action is available.
     */
    action_url: string | null;

    /**
     * Link status such as not_required, ssn_verification, identity_verification,
     * contact_support or complete.
     */
    status: string;
  }
}

export interface ManagedAuthCredentialVaultField {
  /**
   * Text, email, password, and totp have form inputs; passkey does not and is
   * omitted from both Kernel-hosted and customer React forms. Password, totp, and
   * passkey must be sensitive. A totp value is an RFC 4648 Base32 generator seed
   * (case-insensitive, optional trailing padding), not a current code. Through the
   * item API it must be canonical Base32; reject invalid or empty decoded seeds. A
   * form takes the authenticator setup key a site shows (spaces and dashes allowed)
   * or its otpauth://totp link, accepts 16 to 103 Base32 characters, and requires a
   * current code from the user's authenticator app before saving it. Browser fill
   * generates an RFC 6238 code at execution time using HMAC-SHA1, 6 digits, and a
   * 30-second period. Preserve leading zeros; never fill the seed. Custom
   * algorithms, digits, and periods are unsupported, and forms reject otpauth links
   * that request them or HOTP. A passkey value is a JSON-encoded FIDO Credential
   * Exchange Format passkey object with unpadded base64url `credentialId`,
   * `userHandle` (at most 64 bytes), and `key` (a PKCS#8 ECDSA P-256 private key), a
   * lowercase `rpId` domain, and optional `username` and `userDisplayName`. Other
   * CXF members are ignored. Passkeys are never filled into pages; use arm_passkey
   * to sign in with one and register_passkey to create one.
   */
  type: CredentialVaultFieldType;
}

export interface ManagedAuthCredentialVaultItemSpec {
  /**
   * ID of the managed auth connection whose saved credential this item reads. List
   * connections with `GET /auth/connections`.
   */
  connection_id: string;

  provider: 'managed_auth';

  /**
   * Display text supplied when the item was created. Omitted when none was given.
   */
  description?: string;
}

/**
 * A credential backed by a managed auth connection. The item stores no values: it
 * reads the connection's saved credential at fill time, so updates made through
 * managed auth apply immediately. The connection must be in the vault's project
 * and hold a saved Kernel credential. The check is the saved credential, not
 * connection status: a connection that needs re-authentication qualifies, and an
 * authenticated one without a saved credential does not. Returns 404 for an
 * unknown connection, and 409 when the connection is in another project, has no
 * saved credential yet, or uses an external credential provider such as 1Password.
 * No collection form is offered; managed auth collects the login.
 */
export interface ManagedAuthCredentialVaultItemSpecInput {
  /**
   * ID of the managed auth connection whose saved credential this item reads. List
   * connections with `GET /auth/connections`.
   */
  connection_id: string;

  provider: 'managed_auth';

  /**
   * Optional display text for the item, such as the site or service name. Set at
   * creation and cannot be changed later; repeating the request with a different
   * description returns 409. At most 16 KiB in UTF-8 bytes.
   */
  description?: string;
}

export interface ManagedAuthCredentialVaultItemState {
  provider: 'managed_auth';

  /**
   * Items are created ready, which means the connection has a saved Kernel
   * credential that stores values or a TOTP seed (what has_values or has_totp_secret
   * report on credentials), not that a login succeeded. Unavailable means it no
   * longer does; such items advertise no operations.
   */
  status: 'ready' | 'unavailable';

  /**
   * One entry per non-empty value on the connection's saved credential, keyed by the
   * field name to use in fill bindings. Included on single-item responses (create
   * and get) and omitted from list responses, like `value_keys` on credentials.
   * Empty when unavailable or when every stored value is empty. A stored value named
   * totp_secret is never listed or filled. Values are never returned. A totp entry
   * is present when the credential has a TOTP seed; fill writes a generated code for
   * it. Entries follow the connection's credential.
   */
  fields?: { [key: string]: ManagedAuthCredentialVaultField };

  /**
   * Present when status is unavailable. connection_not_found means the connection
   * was deleted. no_credential means the connection's credential was deleted or
   * emptied after the item was created. external_credential means the connection was
   * moved to an external credential provider.
   */
  status_reason?: 'connection_not_found' | 'no_credential' | 'external_credential';
}

export interface OnePasswordCredentialAccountSpec {
  authorization: OnePasswordCredentialAccountSpec.Authorization;

  provider: '1password';
}

export namespace OnePasswordCredentialAccountSpec {
  export interface Authorization {
    client: Authorization.Client;

    method: 'oauth';
  }

  export namespace Authorization {
    export interface Client {
      type: 'kernel_managed';
    }
  }
}

export interface OnePasswordCredentialAccountState {
  provider: '1password';

  /**
   * revoking means the account was deleted or disconnected and Kernel is waiting for
   * 1Password to confirm the revoke; it cannot be used and Kernel keeps retrying.
   */
  status: 'pending_authorization' | 'connected' | 'reconnect_required' | 'declined' | 'revoking';

  status_reason?: string;
}

/**
 * Stored-token credentials omit account and never return access_token or
 * integration_key.
 */
export interface OnePasswordCredentialVaultItemSpec {
  provider: '1password';

  /**
   * Credential Request v2 input sent to the extension. A credential item may request
   * up to five login entries.
   */
  requests: OnePasswordCredentialVaultItemSpec.Requests;

  /**
   * Customer-supplied expiry metadata, if provided.
   */
  access_token_expires_at?: string;

  account?: string;
}

export namespace OnePasswordCredentialVaultItemSpec {
  /**
   * Credential Request v2 input sent to the extension. A credential item may request
   * up to five login entries.
   */
  export interface Requests {
    entries: Array<Requests.Entry>;

    /**
     * Must be 2.
     */
    version: number;

    goal?: string;
  }

  export namespace Requests {
    export interface Entry {
      parameters: Entry.Parameters;

      /**
       * Must be login.
       */
      type: string;

      /**
       * 1Password's ID for this entry in an access request you created. Supply it only
       * with resolved.
       */
      id?: string;

      keywords?: Array<string>;

      reason?: string;
    }

    export namespace Entry {
      export interface Parameters {
        website: string;
      }
    }
  }
}

/**
 * A login request backed by a connected 1Password account or by a
 * customer-supplied access token and matching integration key. Supply either
 * account or both secrets, never both. Supplied secrets are write-only and never
 * returned. Supply requests for new items; website remains supported for existing
 * account-backed callers. To use an access request you already created and the
 * user approved with the same access token and integration key, also supply
 * access_request_id, resolved, and each requests entry's id; the item is created
 * ready and Kernel doesn't create an access request.
 */
export interface OnePasswordCredentialVaultItemSpecInput {
  provider: '1password';

  /**
   * ID of an approved access request you created with this access_token and
   * integration_key. Requires resolved.
   */
  access_request_id?: string;

  /**
   * Customer-supplied 1Password broker token. Requires integration_key; stored
   * encrypted on this item. Omit if providing a connected credential_account item
   * via the account field.
   */
  access_token?: string;

  /**
   * Optional supplied token expiry metadata for stored-token credentials. Omit if
   * providing a connected credential_account item via the account field.
   */
  access_token_expires_at?: string;

  /**
   * Key of a connected credential_account item in the same vault. Omit for
   * stored-token credentials.
   */
  account?: string;

  /**
   * Matching customer-supplied integration key. Requires access_token; stored
   * encrypted on this item. Omit if providing a connected credential_account item
   * via the account field.
   */
  integration_key?: string;

  /**
   * Credential Request v2 input sent to the extension. A credential item may request
   * up to five login entries.
   */
  requests?: OnePasswordCredentialVaultItemSpecInput.Requests;

  /**
   * Granted logins from 1Password's status for access_request_id, as returned by the
   * 1Password SDK or extension. Requires access_request_id and an id on every
   * requests entry. entryId may be omitted only when requests has one entry. Kernel
   * doesn't verify the references; 1Password checks them when filling.
   */
  resolved?: Array<OnePasswordCredentialVaultItemSpecInput.Resolved>;

  /**
   * @deprecated Legacy single-login shorthand. Supply requests instead.
   */
  website?: string;
}

export namespace OnePasswordCredentialVaultItemSpecInput {
  /**
   * Credential Request v2 input sent to the extension. A credential item may request
   * up to five login entries.
   */
  export interface Requests {
    entries: Array<Requests.Entry>;

    /**
     * Must be 2.
     */
    version: number;

    goal?: string;
  }

  export namespace Requests {
    export interface Entry {
      parameters: Entry.Parameters;

      /**
       * Must be login.
       */
      type: string;

      /**
       * 1Password's ID for this entry in an access request you created. Supply it only
       * with resolved.
       */
      id?: string;

      keywords?: Array<string>;

      reason?: string;
    }

    export namespace Entry {
      export interface Parameters {
        website: string;
      }
    }
  }

  export interface Resolved {
    /**
     * 1Password credential reference. Pass it unchanged as resourcePath to the
     * extension's fillCredential or to the 1Password SDK.
     */
    reference: string;

    /**
     * The requested entry this login satisfies, when known.
     */
    entryId?: string;
  }
}

export interface OnePasswordCredentialVaultItemState {
  provider: '1password';

  status: 'pending_authorization' | 'ready' | 'declined' | 'failed';

  /**
   * Non-secret broker state. Granted credential references are returned in resolved
   * only for credentials with a customer-supplied access token; otherwise they stay
   * encrypted server-side and can only be used by the fill operation.
   */
  access_request?: OnePasswordCredentialVaultItemState.AccessRequest;

  /**
   * Opaque request ID returned by the 1Password broker after a successful
   * createAccessRequest call.
   */
  access_request_id?: string;

  status_reason?: string;
}

export namespace OnePasswordCredentialVaultItemState {
  /**
   * Non-secret broker state. Granted credential references are returned in resolved
   * only for credentials with a customer-supplied access token; otherwise they stay
   * encrypted server-side and can only be used by the fill operation.
   */
  export interface AccessRequest {
    id: string;

    has_autofill_token: boolean;

    /**
     * One of pending, resolved, denied, failed, expired, or unknown. expired returns
     * the item to pending_authorization so access can be requested again; unknown is a
     * state 1Password added later and is treated as failed.
     */
    state: string;

    /**
     * Provider-created timestamp as returned by the broker.
     */
    createdAt?: string;

    /**
     * Login entries returned directly on accessRequest by the observed extension
     * build. Omitted when the provider does not supply them.
     */
    entries?: Array<AccessRequest.Entry>;

    /**
     * Goal echoed by the observed createAccessRequest response when present.
     */
    goal?: string;

    granted_count?: number;

    /**
     * Opaque provider identity returned by the broker.
     */
    identity?: string;

    /**
     * Provider path if supplied in the broker response.
     */
    path?: string;

    /**
     * The request object if returned by the extension. The observed create response
     * may omit entries; no entry IDs are invented.
     */
    request?: AccessRequest.Request;

    /**
     * Granted logins in the shape 1Password's getAccessRequestStatus returns. Present
     * only for ready credentials with a customer-supplied access token, on single-item
     * responses to callers that can use the vault. Each reference works only with that
     * credential's access token and integration key.
     */
    resolved?: Array<AccessRequest.Resolved>;
  }

  export namespace AccessRequest {
    export interface Entry {
      id?: string;

      keywords?: Array<string>;

      parameters?: Entry.Parameters;

      reason?: string;

      type?: string;
    }

    export namespace Entry {
      export interface Parameters {
        website?: string;
      }
    }

    /**
     * The request object if returned by the extension. The observed create response
     * may omit entries; no entry IDs are invented.
     */
    export interface Request {
      entries?: Array<Request.Entry>;

      goal?: string;

      version?: number;
    }

    export namespace Request {
      export interface Entry {
        id?: string;

        keywords?: Array<string>;

        parameters?: Entry.Parameters;

        reason?: string;

        type?: string;
      }

      export namespace Entry {
        export interface Parameters {
          website?: string;
        }
      }
    }

    export interface Resolved {
      /**
       * 1Password credential reference. Pass it unchanged as resourcePath to the
       * extension's fillCredential or to the 1Password SDK.
       */
      reference: string;

      /**
       * The requested entry this login satisfies, when known.
       */
      entryId?: string;
    }
  }
}

/**
 * Fill and submit an approved 1Password login in the selected browser page. The
 * 1Password extension decides whether the approved login matches the page and
 * refuses pages that don't. Supply entry_id when several entries are approved and
 * the page origin does not identify exactly one of them, and target_id when more
 * than one open page has page_url. The extension selects fields; callers cannot
 * supply selectors or secret values. Submission does not confirm website
 * authentication. Returns 409 network_telemetry_enabled without filling while the
 * browser captures network telemetry; turn it off with PATCH
 * /browsers/{id_or_name}, then retry.
 */
export interface OnePasswordFillVaultItemOperationRequest {
  /**
   * Browser session ID, not a reusable browser name.
   */
  browser_id: string;

  /**
   * Exact current top-level page URL. Must match exactly one open page in the
   * browser unless target_id is supplied.
   */
  page_url: string;

  type: '1pw_fill';

  /**
   * ID of an approved request entry. Required when several entries are approved and
   * the page's origin does not match exactly one of them.
   */
  entry_id?: string;

  /**
   * CDP target ID of the page to fill, such as tab.target_id from
   * playwright.execute. Use it when several open pages have page_url. The page's
   * current URL must equal page_url. Kernel brings the page to the front of its
   * window before filling.
   */
  target_id?: string;

  timeout_ms?: number;
}

/**
 * The submission result reported by the 1Password extension when available. Kernel
 * returns fill_unknown if the extension call has no conclusive result. Inspect the
 * page to determine successful authentication on the website.
 */
export interface OnePasswordFillVaultItemOperationResult {
  /**
   * Kernel's outcome of the extension call. fill_submitted means the extension
   * reported submission, not website authentication; check the page. fill_failed
   * means 1Password reported a failure, named by error_code; with fillFailed the
   * form may already have been filled or submitted, so check the page. fill_unknown
   * means the form may have been filled or submitted without a conclusive result;
   * inspect the page to see the result of the fill.
   */
  status: 'fill_submitted' | 'fill_failed' | 'fill_unknown';

  type: '1pw_fill';

  /**
   * The 1Password extension's error code, passed through unchanged. Present for
   * fill_failed, and for fill_unknown when the extension reported one. Codes
   * 1Password adds later are returned with fill_unknown, because the form may have
   * been filled or submitted. Codes are short identifiers, never raw errors,
   * secrets, or page content.
   *
   * autosubmitFailed (fill_unknown): 1Password filled the form, saw no new page and
   * no removed fields for 10 seconds, and cleared what it filled. If the login has a
   * one-time password the site didn't ask for, the sign-in may still have worked.
   * The approval is still valid: do not request access again. Check the page:
   * continue if signed in or on a verification step; if the form is still showing,
   * 1Password cannot sign in to this site, so ask the user or use another sign-in
   * method rather than filling again.
   *
   * internal (fill_unknown): an unexpected 1Password error that may have happened
   * after the fill. Inspect the page.
   *
   * noActiveGrant, credentialNotFound: the approval expired or was revoked, or the
   * login was deleted or moved. Kernel returns the credential to
   * pending_authorization and drops its approval; create a new access request with
   * 1pw_create_access_request.
   *
   * fillFailed: 1Password couldn't complete the fill, and the form may already have
   * been filled or submitted. Check the page before filling again.
   *
   * websiteMismatch: the page isn't on the login's website. Navigate to the login
   * page and fill again.
   *
   * rateLimitExceeded: wait at least a minute before filling again.
   * serviceUnavailable and networkError: fill again with backoff.
   *
   * extensionUnavailable: the 1Password extension failed to start in this browser.
   * Create a new browser with the vault attached and fill there.
   *
   * invalidToken: 1Password rejected the access token. For a credential linked to a
   * 1Password account, Kernel has already refreshed the token and filled once more;
   * if that refresh failed, the account is now reconnect_required, so link it again
   * with PUT. For a credential with a stored token, replace the token with
   * 1pw_update_access_token, then fill again.
   *
   * integrationKeyInvalid: the 1Password connection was removed or is out of date.
   * Invoke 1pw_disconnect on the credential_account item, then link it again with
   * PUT.
   *
   * insufficientScope, permissionDenied, featureEntitlementMissing: the 1Password
   * account or plan doesn't allow this. Tell the user; filling again won't help.
   */
  error_code?: string;
}

export interface OnePasswordOAuthAction {
  name: '1password_oauth';

  /**
   * 1Password-hosted OAuth authorization URL for the human to open.
   */
  url: string;

  /**
   * 1Password connect link for the same authorization, for the person to open on
   * their own device. In 1Password for iOS or Android it opens the app to approve
   * the connection. Anywhere else it opens 1Password in the browser, where someone
   * without 1Password can sign up; if the account is still pending afterwards, they
   * connect with url. Also offer url to people who already use 1Password on a
   * computer. Whichever link the person answers first settles the authorization and
   * the other stops working. Expires with the account's expires_at; repeat the
   * upsert for fresh links. Absent on a recovery link.
   */
  connect_url?: string;
}

/**
 * Kernel encountered a recoverable error while linking this 1Password account. Use
 * this action to get a new link to recover the connection. After recovery
 * completes, start a new authorization on the same item.
 */
export interface OnePasswordRecoverVaultItemOperationRequest {
  type: '1pw_recover';
}

/**
 * Request access to login entries in the end-user's own, non-shared 1Password
 * vault. No browser is needed; the end-user approves access in the 1Password app.
 * Shared-vault items and passkeys are not supported. Per-entry reason and keywords
 * overrides are only supported for a single login entry.
 */
export interface OnePasswordRequestAccessVaultItemOperationRequest {
  type: '1pw_create_access_request';

  goal?: string;

  keywords?: Array<string>;

  reason?: string;
}

export interface PasskeyVaultItemOperationResult {
  /**
   * armed means the browser will answer matching passkey requests; it does not mean
   * a page has asked yet. disarmed means the browser no longer uses this item's
   * passkeys.
   */
  status: 'armed' | 'disarmed';

  type: 'arm_passkey' | 'register_passkey' | 'disarm_passkey';

  /**
   * Relying party the armed passkey answers for. Returned by arm_passkey.
   */
  rp_id?: string;
}

/**
 * One purchase from a Link or Kernel wallet, parented by that wallet. It has the
 * same lifecycle, operations and fill behavior as a Link or Kernel card item.
 * AgentCard reusable cards remain card items.
 */
export interface PaymentRequestVaultItem {
  id: string;

  available_expansions: Array<PaymentRequestVaultItem.AvailableExpansion>;

  available_operations: Array<PaymentRequestVaultItem.AvailableOperation>;

  created_at: string;

  /**
   * Immutable item key assigned when the item is created.
   */
  key: string;

  /**
   * Live Link card request. Test-mode card creation is not supported. The spec can
   * be changed with PATCH until the card is authorized at a checkout. Authorize it
   * with the browser at final checkout: Kernel inspects the checkout through WebMCP
   * and internally chooses a merchant-bound Link Pay Token when supported or a
   * virtual card otherwise. Callers do not choose how the credential is delivered;
   * after authorize, state.credential_type reports it.
   */
  spec: PaymentRequestVaultItemSpec;

  /**
   * Issued Link cards retain encrypted card material for the fill operation. Link
   * cards do not expose aliases or support egress substitution.
   */
  state: PaymentRequestVaultItemState;

  type: 'payment_request';

  updated_at: string;

  action?: VaultItemAction;

  expires_at?: string;
}

export namespace PaymentRequestVaultItem {
  /**
   * Live data that can currently be requested by passing its type to the item GET
   * expand parameter.
   */
  export interface AvailableExpansion {
    description: string;

    type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
  }

  /**
   * An operation that is currently valid for this item. Read the description before
   * invoking it through the item operations endpoint.
   */
  export interface AvailableOperation {
    description: string;

    type:
      | 'authorize'
      | 'restart_verification'
      | 'confirm_transaction'
      | 'collect'
      | 'prepare_checkout'
      | 'fill'
      | 'arm_passkey'
      | 'register_passkey'
      | 'disarm_passkey'
      | '1pw_create_access_request'
      | '1pw_access_request_status'
      | '1pw_fill'
      | '1pw_recover'
      | '1pw_disconnect'
      | '1pw_update_access_token'
      | 'update_access_token'
      | 'webmcp_invoke'
      | 'add_payment_method'
      | 'remove_payment_method'
      | 'link_balance_setup';
  }
}

/**
 * Live Link card request. Test-mode card creation is not supported. The spec can
 * be changed with PATCH until the card is authorized at a checkout. Authorize it
 * with the browser at final checkout: Kernel inspects the checkout through WebMCP
 * and internally chooses a merchant-bound Link Pay Token when supported or a
 * virtual card otherwise. Callers do not choose how the credential is delivered;
 * after authorize, state.credential_type reports it.
 */
export type PaymentRequestVaultItemSpec =
  | PaymentRequestVaultItemSpec.LinkCardVaultItemSpec
  | KernelPaymentRequestVaultItemSpec;

export namespace PaymentRequestVaultItemSpec {
  /**
   * Live Link card request. Test-mode card creation is not supported. The spec can
   * be changed with PATCH until the card is authorized at a checkout. Authorize it
   * with the browser at final checkout: Kernel inspects the checkout through WebMCP
   * and internally chooses a merchant-bound Link Pay Token when supported or a
   * virtual card otherwise. Callers do not choose how the credential is delivered;
   * after authorize, state.credential_type reports it.
   */
  export interface LinkCardVaultItemSpec {
    /**
     * Integer amount in minor currency units, at most 50000. With recurring, the
     * spending limit per period, not a lifetime total.
     */
    amount: number;

    context: string;

    currency: string;

    merchant_name: string;

    merchant_url: string;

    /**
     * Payment-method ID returned by the referenced wallet's payment-method listing.
     * The provider decides whether the selected funding method can satisfy the card
     * request.
     */
    payment_method_id: string;

    provider: 'link';

    /**
     * Connected Link wallet item key.
     */
    wallet: string;

    line_items?: Array<LinkCardVaultItemSpec.LineItem>;

    metadata?: { [key: string]: string };

    /**
     * Recurring terms for a subscription or other repeated purchase. The amount
     * becomes the spending limit for each period of interval_count intervals, for
     * example every 2 weeks. The merchant schedules charges. The card stays ready
     * after each charge until it expires or is deleted; do not create a new card each
     * period. Deleting the card, its wallet or its vault first cancels the credential
     * with Link, so later charges decline; if Link cannot be reached, deletion returns
     * 409 provider_revocation_pending and should be retried. Deletion does not cancel
     * the subscription with the merchant. Recurring terms cannot be changed once the
     * card is authorized.
     */
    recurring?: LinkCardVaultItemSpec.Recurring;

    totals?: Array<LinkCardVaultItemSpec.Total>;
  }

  export namespace LinkCardVaultItemSpec {
    export interface LineItem {
      name: string;

      description?: string;

      image_url?: string;

      product_url?: string;

      quantity?: number;

      sku?: string;

      totals?: Array<LineItem.Total>;

      /**
       * Unit amount in minor currency units.
       */
      unit_amount?: number;

      url?: string;
    }

    export namespace LineItem {
      export interface Total {
        /**
         * Total amount in minor currency units.
         */
        amount: number;

        display_text: string;

        type: string;
      }
    }

    /**
     * Recurring terms for a subscription or other repeated purchase. The amount
     * becomes the spending limit for each period of interval_count intervals, for
     * example every 2 weeks. The merchant schedules charges. The card stays ready
     * after each charge until it expires or is deleted; do not create a new card each
     * period. Deleting the card, its wallet or its vault first cancels the credential
     * with Link, so later charges decline; if Link cannot be reached, deletion returns
     * 409 provider_revocation_pending and should be retried. Deletion does not cancel
     * the subscription with the merchant. Recurring terms cannot be changed once the
     * card is authorized.
     */
    export interface Recurring {
      interval: 'day' | 'week' | 'month' | 'year';

      /**
       * Number of intervals per period. Link defaults it to 1.
       */
      interval_count?: number;
    }

    export interface Total {
      /**
       * Total amount in minor currency units.
       */
      amount: number;

      display_text: string;

      type: string;
    }
  }
}

/**
 * Issued Link cards retain encrypted card material for the fill operation. Link
 * cards do not expose aliases or support egress substitution.
 */
export type PaymentRequestVaultItemState = PaymentRequestVaultItemState.LinkCardState | KernelCardState;

export namespace PaymentRequestVaultItemState {
  /**
   * Issued Link cards retain encrypted card material for the fill operation. Link
   * cards do not expose aliases or support egress substitution.
   */
  export interface LinkCardState {
    provider: 'link';

    /**
     * recovery_required means an original provider operation has an unresolved outcome
     * and the card cannot be used. Reads keep observing a known provider request and
     * may clear the recovery. To continue, delete this card and create a new one;
     * deleting cancels the original request when its ID is known and keeps the
     * recovery evidence. The user may see an approval request for the original card
     * and should approve only the new one.
     */
    status:
      | 'requested'
      | 'pending_authorization'
      | 'ready'
      | 'consumed'
      | 'expired'
      | 'declined'
      | 'recovery_required';

    /**
     * The Link spend request's credential_type, set when authorize sends the request
     * to Link. Absent before authorize and after Link rejects the request; a ready
     * card without it fills like card. card is a Link virtual card; fill it with field
     * bindings. link_pay_token is a Link Pay Token that Kernel supplies through the
     * checkout's Link WebMCP tool; fill it without fields.
     */
    credential_type?: 'card' | 'link_pay_token';

    domains?: Array<string>;

    masks?: LinkCardState.Masks;

    status_reason?: string;
  }

  export namespace LinkCardState {
    export interface Masks {
      brand?: string;

      last4?: string;

      /**
       * Last four digits of the network token presented to the merchant.
       */
      token_last4?: string;

      [k: string]: string | undefined;
    }
  }
}

/**
 * Prepare an unused AgentCard card for a supported checkout. Deliver the returned
 * approval URL and keep the approval page open. Poll the item until
 * ready_to_submit, then submit native Pay before preparation.expires_at. Readiness
 * lasts at most 30 seconds. Unused preparations expire automatically. Preparations
 * are single-use even after failure or expiry; do not automatically retry and
 * reconcile uncertain outcomes with the merchant.
 */
export interface PrepareCheckoutVaultItemOperationRequest {
  /**
   * Required when preparing an unused AgentCard card for a supported checkout
   * processor. Consent is bound to this browser and declared merchant origin, not a
   * tab. Wait for the item's ready_to_submit status before native Pay and submit
   * within its readiness deadline. Unused preparations expire automatically; every
   * preparation is single-use, including after failure or expiry.
   */
  checkout: VaultCheckoutContext;

  type: 'prepare_checkout';
}

/**
 * Let a browser attached to the item's vault create a passkey on a website and
 * store it in an empty passkey field. Only invoke when the item advertises
 * `register_passkey`; declare the field first, for example by adding an optional
 * passkey field with a credential update. Returns immediately; there is no time
 * limit. The next passkey a page in that browser creates
 * (`navigator.credentials.create`) is generated by Kernel, stored in the field,
 * and only then returned to the page, so the website never receives a passkey
 * Kernel failed to store. Each browser has one pending registration; a later
 * `register_passkey` replaces it. Drive the website's "add a passkey" flow with
 * your own browser tools, then confirm by reading the item (the field reports
 * `has_value`) or its `credential_passkey_registered` event, and by signing in
 * with `arm_passkey`. Only ES256 passkeys are created.
 */
export interface RegisterPasskeyVaultItemOperationRequest {
  /**
   * Browser session ID, not a reusable browser name.
   */
  browser_id: string;

  type: 'register_passkey';

  /**
   * Empty passkey field to store the new passkey in. Required when more than one
   * passkey field is empty.
   */
  field?: string;
}

/**
 * Remove one payment method from a Kernel wallet, only when the wallet advertises
 * remove_payment_method. Removal deletes the stored card and blocks new purchases,
 * fills and confirmations funded by it without affecting the wallet's other
 * payment methods; the wallet stays connected even with no payment methods left. A
 * purchase funded by the method with an unresolved outcome blocks removal with 409
 * purchase_unresolved. If the provider outcome is uncertain the method stays in
 * removal_pending and keeps refusing payments; retry the removal later. Removal is
 * not proof that a payment did not occur. Scoped API keys require vaults:write in
 * addition to vaults:use on this vault; otherwise the operation returns 403.
 */
export interface RemovePaymentMethodVaultItemOperationRequest {
  /**
   * ID from the wallet's payment_methods expansion.
   */
  payment_method_id: string;

  type: 'remove_payment_method';
}

export interface RemovePaymentMethodVaultItemOperationResult {
  payment_method_id: string;

  status: 'removed';

  type: 'remove_payment_method';
}

/**
 * Explicitly prepare a fresh local verification session for the same Kernel Visa
 * purchase and connected wallet, only when restart_verification is advertised.
 * Kernel must have durable proof of an initial attestation failure before intent
 * dispatch. Replaces the spend_approval capability and discards session-bound
 * verification data without calling the provider or granting spend consent. The
 * cardholder must use the new link, verify again and explicitly approve the
 * purchase. Unknown intent creation, legacy unclassified recovery, enrollment
 * completion, issuance and confirmation cannot restart. Do not automatically retry
 * this operation.
 */
export interface RestartVerificationVaultItemOperationRequest {
  type: 'restart_verification';
}

/**
 * Issued Shop Pay cards retain encrypted card material for the fill operation.
 */
export interface ShopPayCardState {
  provider: 'shop_pay';

  /**
   * declined covers a request the shopper declined or that was cancelled. consumed
   * means the transaction outcome was reported with confirm_transaction; the card is
   * no longer stored and cannot be filled again, whatever the outcome.
   * recovery_required means a provider operation has an unresolved outcome and the
   * card cannot be used. When status_reason says the provider refused retrieval
   * before acceptance, no card was issued and a later read retries. Otherwise follow
   * status_reason: recovery for issuance can be abandoned by deleting the card and
   * creating a new one, and the shopper approves the new purchase separately.
   * Recovery while reporting a merchant transaction cannot be deleted and must be
   * reconciled with support.
   */
  status:
    | 'requested'
    | 'pending_authorization'
    | 'ready'
    | 'consumed'
    | 'expired'
    | 'declined'
    | 'recovery_required';

  domains?: Array<string>;

  masks?: ShopPayCardState.Masks;

  status_reason?: string;
}

export namespace ShopPayCardState {
  export interface Masks {
    brand?: string;

    last4?: string;

    /**
     * Last four digits of the network token presented to the merchant.
     */
    token_last4?: string;

    [k: string]: string | undefined;
  }
}

/**
 * Shop Pay purchase. amount is the limit the shopper approves; totals must include
 * exactly one positive total no higher than it. context is shown to the shopper
 * when they approve. Authorize it with the browser at final checkout: Kernel sends
 * that page to Shop as the merchant and the card fills only on its origin. Without
 * browser_id and page_url it authorizes for merchant_url. authorize returns an
 * approval action for the shopper, who approves the purchase in Shop; share its
 * URL unchanged when present. Report the merchant outcome with
 * confirm_transaction, which ends the card.
 */
export interface ShopPayCardVaultItemSpec {
  /**
   * Approval limit in minor currency units, at most 1000000.
   */
  amount: number;

  /**
   * What is being bought and why, written for the shopper.
   */
  context: string;

  /**
   * Shop accepts USD spend requests only.
   */
  currency: string;

  merchant_name: string;

  /**
   * The merchant's https URL.
   */
  merchant_url: string;

  provider: 'shop_pay';

  totals: Array<ShopPayCardVaultItemSpec.Total>;

  /**
   * Connected Shop Pay wallet item key.
   */
  wallet: string;

  line_items?: Array<ShopPayCardVaultItemSpec.LineItem>;

  /**
   * ISO 3166-1 alpha-2 country of the merchant.
   */
  merchant_country?: string;

  /**
   * Card ID from the wallet's payment_methods expansion. Omit it to use the
   * shopper's preferred card.
   */
  payment_method_id?: string;
}

export namespace ShopPayCardVaultItemSpec {
  export interface Total {
    /**
     * Amount in minor currency units; discounts are negative.
     */
    amount: number;

    /**
     * For example subtotal, fulfillment, tax, discount or total.
     */
    type: string;
  }

  export interface LineItem {
    name: string;

    quantity: number;

    /**
     * Unit price in minor currency units.
     */
    unit_amount: number;
  }
}

export interface ShopPayWalletState {
  provider: 'shop_pay';

  status: 'pending_authorization' | 'connected' | 'declined' | 'reconnect_required' | 'degraded';

  status_reason?: string;
}

/**
 * Shop Pay wallet connected through Kernel's Shop app. Creation returns a
 * shop_pay_oauth action: the shopper signs in to Shop and approves the connection,
 * and the wallet connects. The connected wallet's payment_methods expansion lists
 * the shopper's saved Shop Pay cards.
 */
export interface ShopPayWalletVaultItemSpec {
  authorization: ShopPayWalletVaultItemSpec.Authorization;

  provider: 'shop_pay';
}

export namespace ShopPayWalletVaultItemSpec {
  export interface Authorization {
    client: Authorization.Client;

    method: 'oauth';
  }

  export namespace Authorization {
    export interface Client {
      type: 'kernel_managed';
    }
  }
}

/**
 * Billing address filled with the billing\_\* fill fields. Never returned.
 */
export interface SingleUseCardBillingAddress {
  city?: string;

  /**
   * ISO 3166-1 alpha-2 code.
   */
  country?: string;

  line1?: string;

  line2?: string;

  postal_code?: string;

  state?: string;
}

export interface VaultCardAliases {
  cvc: string;

  exp_month: string;

  exp_year: string;

  number: string;
}

/**
 * Combined expiration derived from the stored month and year; not a separate
 * stored secret.
 */
export type VaultCardFillField =
  | VaultCardFillField.VaultCardStoredFillField
  | VaultCardFillField.VaultCardExpirationFillField;

export namespace VaultCardFillField {
  export interface VaultCardStoredFillField {
    /**
     * Field in the decrypted card, not an alias. Number and CVC preserve leading
     * zeros; month uses two digits and year uses four digits. Billing fields use the
     * provider's stored billing address (name, first and last name, line1, line2,
     * city, state, postal_code, country) without reformatting. First and last name are
     * available only when the provider returns them separately, such as Shop Pay;
     * billing_name is never split. Request only needed billing fields. An absent or
     * empty requested billing field returns 400 field_unavailable before any browser
     * writes; it does not make other card fields unavailable.
     */
    field:
      | 'number'
      | 'exp_month'
      | 'exp_year'
      | 'cvc'
      | 'billing_name'
      | 'billing_first_name'
      | 'billing_last_name'
      | 'billing_line1'
      | 'billing_line2'
      | 'billing_city'
      | 'billing_state'
      | 'billing_postal_code'
      | 'billing_country';

    /**
     * CSS selector for an editable input or select, or a containing element. Must
     * resolve to one unique editable element across all page frames.
     */
    selector: string;
  }

  /**
   * Combined expiration derived from the stored month and year; not a separate
   * stored secret.
   */
  export interface VaultCardExpirationFillField {
    field: 'expiration';

    format: 'MM/YY' | 'MM/YYYY';

    /**
     * CSS selector for an editable input or select, or a containing element. Must
     * resolve to one unique editable element across all page frames.
     */
    selector: string;
  }
}

/**
 * Required when preparing an unused AgentCard card for a supported checkout
 * processor. Consent is bound to this browser and declared merchant origin, not a
 * tab. Wait for the item's ready_to_submit status before native Pay and submit
 * within its readiness deadline. Unused preparations expire automatically; every
 * preparation is single-use, including after failure or expiry.
 */
export interface VaultCheckoutContext {
  /**
   * Active browser session with this vault bound to it.
   */
  browser_id: string;

  /**
   * Use production or sandbox for Square, Braintree, Worldpay and Adyen; shared for
   * Bambora and Mercado Pago. Shared endpoints do not establish test mode. Merchant
   * credentials/configuration determine processor test mode, independently of the
   * AgentCard credential mode.
   */
  environment: 'production' | 'sandbox' | 'shared';

  /**
   * Canonical HTTPS origin of the top-level merchant document, not a processor
   * iframe. HTTP localhost is accepted for tests.
   */
  merchant_origin: string;

  /**
   * Checkout processor. Omit for Square compatibility. Adyen supports fresh-card
   * Sessions requests on Adyen hosts only. Use public dummy card fields, not vault
   * aliases. The unique armed preparation is associated with the subsequent eligible
   * request from this browser and declared merchant origin; competing preparations
   * are rejected.
   */
  psp?: AgentcardPreparedProcessor;
}

export interface VaultFillField {
  /**
   * A credential field name from the item's declared fields (Kernel) or state.fields
   * from a single-item read (managed auth), or a supported card field. Unset
   * credential fields cannot be filled.
   */
  field: string;

  selector: string;

  /**
   * Required only for a card's combined expiration field. Forbidden for other card
   * fields and all credential fields.
   */
  format?: 'MM/YY' | 'MM/YYYY';
}

export interface VaultFillFieldResult {
  /**
   * Zero-based index into the request fields array.
   */
  index: number;

  /**
   * Filled means the fill action completed, not that the website retained or
   * accepted the value.
   */
  status: 'filled' | 'failed' | 'not_attempted' | 'unknown';

  /**
   * Present only for failed or unknown fields. Never includes secret values, DOM
   * content, or raw browser errors.
   */
  error_code?:
    | 'target_changed'
    | 'element_not_found'
    | 'ambiguous_selector'
    | 'element_not_editable'
    | 'option_not_found'
    | 'timeout'
    | 'execution_failed';
}

/**
 * One purchase from a Link or Kernel wallet, parented by that wallet. It has the
 * same lifecycle, operations and fill behavior as a Link or Kernel card item.
 * AgentCard reusable cards remain card items.
 */
export type VaultItem =
  | VaultItem.WalletVaultItem
  | VaultItem.CardVaultItem
  | PaymentRequestVaultItem
  | CredentialAccountVaultItem
  | CredentialVaultItem;

export namespace VaultItem {
  export interface WalletVaultItem {
    id: string;

    available_expansions: Array<WalletVaultItem.AvailableExpansion>;

    available_operations: Array<WalletVaultItem.AvailableOperation>;

    created_at: string;

    /**
     * Immutable item key assigned when the item is created.
     */
    key: string;

    /**
     * AgentCard wallet. Omit provider_config to use Kernel-managed credentials, or
     * select a customer-owned configuration. Mode (sandbox vs live) is determined by
     * the selected credential; there is no per-item test flag. Without user_id,
     * creation returns a hosted enrollment action and Kernel polls until the user
     * connects. With a customer-owned provider_config, user_id imports an existing
     * connection after verifying access with the selected credentials in their sandbox
     * or live mode; no hosted enrollment is needed, even if the connected user has no
     * stored cards. With Kernel-managed credentials, user_id may only reference a user
     * already enrolled by a wallet in this organization under the same configuration.
     * The user and configuration bindings cannot be changed after creation. Import
     * validation is read-only and runs before creation: a failed validation leaves no
     * wallet or reserved key, so the user_id can be corrected and retried. Concurrent
     * imports of the same key may both validate, but create at most one wallet and
     * connected event.
     */
    spec: ItemsAPI.WalletVaultItemSpec;

    state: ItemsAPI.WalletVaultItemState;

    type: 'wallet';

    updated_at: string;

    action?: ItemsAPI.VaultItemAction;

    /**
     * Server-generated provider and lifecycle guidance for agents.
     */
    description?: string;

    /**
     * Live, non-persisted data requested through the item GET expand parameter.
     */
    expanded?: WalletVaultItem.Expanded;

    expires_at?: string;
  }

  export namespace WalletVaultItem {
    /**
     * Live data that can currently be requested by passing its type to the item GET
     * expand parameter.
     */
    export interface AvailableExpansion {
      description: string;

      type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
    }

    /**
     * An operation that is currently valid for this item. Read the description before
     * invoking it through the item operations endpoint.
     */
    export interface AvailableOperation {
      description: string;

      type:
        | 'authorize'
        | 'restart_verification'
        | 'confirm_transaction'
        | 'collect'
        | 'prepare_checkout'
        | 'fill'
        | 'arm_passkey'
        | 'register_passkey'
        | 'disarm_passkey'
        | '1pw_create_access_request'
        | '1pw_access_request_status'
        | '1pw_fill'
        | '1pw_recover'
        | '1pw_disconnect'
        | '1pw_update_access_token'
        | 'update_access_token'
        | 'webmcp_invoke'
        | 'add_payment_method'
        | 'remove_payment_method'
        | 'link_balance_setup';
    }

    /**
     * Live, non-persisted data requested through the item GET expand parameter.
     */
    export interface Expanded {
      /**
       * Link's saved shipping addresses, present when the `link_shipping_addresses`
       * expansion is requested.
       */
      link_shipping_addresses?: Array<ItemsAPI.LinkShippingAddress>;

      /**
       * Link's `GET /userinfo` response for the connected wallet, passed through as Link
       * reports it when the `link_user_info` expansion is requested. Kernel never stores
       * it. Null fields are null at Link; omitted fields were not reported. Amounts are
       * in the minor unit of `default_spend_request_currency`.
       */
      link_user_info?: ItemsAPI.LinkUserInfo;

      payment_methods?: Array<ItemsAPI.VaultPaymentMethod>;
    }
  }

  export interface CardVaultItem {
    id: string;

    available_expansions: Array<CardVaultItem.AvailableExpansion>;

    available_operations: Array<CardVaultItem.AvailableOperation>;

    created_at: string;

    /**
     * Immutable item key assigned when the item is created.
     */
    key: string;

    /**
     * Live Link card request. Test-mode card creation is not supported. The spec can
     * be changed with PATCH until the card is authorized at a checkout. Authorize it
     * with the browser at final checkout: Kernel inspects the checkout through WebMCP
     * and internally chooses a merchant-bound Link Pay Token when supported or a
     * virtual card otherwise. Callers do not choose how the credential is delivered;
     * after authorize, state.credential_type reports it.
     */
    spec: ItemsAPI.CardVaultItemSpec;

    /**
     * Issued Link cards retain encrypted card material for the fill operation. Link
     * cards do not expose aliases or support egress substitution.
     */
    state: ItemsAPI.CardVaultItemState;

    type: 'card';

    updated_at: string;

    action?: ItemsAPI.VaultItemAction;

    expires_at?: string;
  }

  export namespace CardVaultItem {
    /**
     * Live data that can currently be requested by passing its type to the item GET
     * expand parameter.
     */
    export interface AvailableExpansion {
      description: string;

      type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
    }

    /**
     * An operation that is currently valid for this item. Read the description before
     * invoking it through the item operations endpoint.
     */
    export interface AvailableOperation {
      description: string;

      type:
        | 'authorize'
        | 'restart_verification'
        | 'confirm_transaction'
        | 'collect'
        | 'prepare_checkout'
        | 'fill'
        | 'arm_passkey'
        | 'register_passkey'
        | 'disarm_passkey'
        | '1pw_create_access_request'
        | '1pw_access_request_status'
        | '1pw_fill'
        | '1pw_recover'
        | '1pw_disconnect'
        | '1pw_update_access_token'
        | 'update_access_token'
        | 'webmcp_invoke'
        | 'add_payment_method'
        | 'remove_payment_method'
        | 'link_balance_setup';
    }
  }
}

export type VaultItemAction =
  | VaultItemAction.LinkOAuthAction
  | VaultItemAction.ShopPayOAuthAction
  | OnePasswordOAuthAction
  | VaultItemAction.SpendApprovalAction
  | VaultItemAction.PushApprovalAction
  | VaultItemAction.CollectAction
  | VaultItemAction.MfaAction
  | VaultItemAction.EmbeddedCeremonyAction
  | VaultItemAction.CardEnrollmentAction;

export namespace VaultItemAction {
  export interface LinkOAuthAction {
    name: 'link_oauth';

    url: string;
  }

  export interface ShopPayOAuthAction {
    name: 'shop_pay_oauth';

    /**
     * Shop sign-in page where the shopper connects their Shop account to Kernel.
     */
    url: string;
  }

  export interface SpendApprovalAction {
    name: 'spend_approval';

    url: string;
  }

  export interface PushApprovalAction {
    name: 'push_approval';
  }

  export interface CollectAction {
    name: 'collect';
  }

  export interface MfaAction {
    name: 'mfa';
  }

  export interface EmbeddedCeremonyAction {
    name: 'embedded_ceremony';
  }

  export interface CardEnrollmentAction {
    name: 'card_enrollment';

    url: string;

    /**
     * Secret bearer capability for embedded card capture with @onkernel/vault-react.
     * Present only for Kernel wallets; never for AgentCard. Treat it like the
     * enrollment URL and do not log or persist it in browser storage.
     */
    capture_token?: string;
  }
}

export interface VaultItemEvent {
  id: string;

  created_at: string;

  name: string;

  /**
   * Browser session associated with the event, when applicable.
   */
  browser_id?: string;

  data?: { [key: string]: unknown };
}

/**
 * Authorization and preparation return the existing item shape. Fill and passkey
 * operations return value-free results; WebMCP invocation returns the tool's
 * output. None persist transient outcomes on the item. Payment-method operations
 * return the affected wallet payment method. link_balance_setup returns the Link
 * balance setup URL.
 */
export type VaultItemOperationResponse =
  | VaultItemOperationResponse.WalletVaultItem
  | VaultItemOperationResponse.CardVaultItem
  | PaymentRequestVaultItem
  | CredentialAccountVaultItem
  | CredentialVaultItem
  | FillVaultItemOperationResult
  | PasskeyVaultItemOperationResult
  | OnePasswordFillVaultItemOperationResult
  | WebmcpInvokeVaultItemOperationResult
  | AddPaymentMethodVaultItemOperationResult
  | RemovePaymentMethodVaultItemOperationResult
  | LinkBalanceSetupVaultItemOperationResult;

export namespace VaultItemOperationResponse {
  export interface WalletVaultItem {
    id: string;

    available_expansions: Array<WalletVaultItem.AvailableExpansion>;

    available_operations: Array<WalletVaultItem.AvailableOperation>;

    created_at: string;

    /**
     * Immutable item key assigned when the item is created.
     */
    key: string;

    /**
     * AgentCard wallet. Omit provider_config to use Kernel-managed credentials, or
     * select a customer-owned configuration. Mode (sandbox vs live) is determined by
     * the selected credential; there is no per-item test flag. Without user_id,
     * creation returns a hosted enrollment action and Kernel polls until the user
     * connects. With a customer-owned provider_config, user_id imports an existing
     * connection after verifying access with the selected credentials in their sandbox
     * or live mode; no hosted enrollment is needed, even if the connected user has no
     * stored cards. With Kernel-managed credentials, user_id may only reference a user
     * already enrolled by a wallet in this organization under the same configuration.
     * The user and configuration bindings cannot be changed after creation. Import
     * validation is read-only and runs before creation: a failed validation leaves no
     * wallet or reserved key, so the user_id can be corrected and retried. Concurrent
     * imports of the same key may both validate, but create at most one wallet and
     * connected event.
     */
    spec: ItemsAPI.WalletVaultItemSpec;

    state: ItemsAPI.WalletVaultItemState;

    type: 'wallet';

    updated_at: string;

    action?: ItemsAPI.VaultItemAction;

    /**
     * Server-generated provider and lifecycle guidance for agents.
     */
    description?: string;

    /**
     * Live, non-persisted data requested through the item GET expand parameter.
     */
    expanded?: WalletVaultItem.Expanded;

    expires_at?: string;
  }

  export namespace WalletVaultItem {
    /**
     * Live data that can currently be requested by passing its type to the item GET
     * expand parameter.
     */
    export interface AvailableExpansion {
      description: string;

      type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
    }

    /**
     * An operation that is currently valid for this item. Read the description before
     * invoking it through the item operations endpoint.
     */
    export interface AvailableOperation {
      description: string;

      type:
        | 'authorize'
        | 'restart_verification'
        | 'confirm_transaction'
        | 'collect'
        | 'prepare_checkout'
        | 'fill'
        | 'arm_passkey'
        | 'register_passkey'
        | 'disarm_passkey'
        | '1pw_create_access_request'
        | '1pw_access_request_status'
        | '1pw_fill'
        | '1pw_recover'
        | '1pw_disconnect'
        | '1pw_update_access_token'
        | 'update_access_token'
        | 'webmcp_invoke'
        | 'add_payment_method'
        | 'remove_payment_method'
        | 'link_balance_setup';
    }

    /**
     * Live, non-persisted data requested through the item GET expand parameter.
     */
    export interface Expanded {
      /**
       * Link's saved shipping addresses, present when the `link_shipping_addresses`
       * expansion is requested.
       */
      link_shipping_addresses?: Array<ItemsAPI.LinkShippingAddress>;

      /**
       * Link's `GET /userinfo` response for the connected wallet, passed through as Link
       * reports it when the `link_user_info` expansion is requested. Kernel never stores
       * it. Null fields are null at Link; omitted fields were not reported. Amounts are
       * in the minor unit of `default_spend_request_currency`.
       */
      link_user_info?: ItemsAPI.LinkUserInfo;

      payment_methods?: Array<ItemsAPI.VaultPaymentMethod>;
    }
  }

  export interface CardVaultItem {
    id: string;

    available_expansions: Array<CardVaultItem.AvailableExpansion>;

    available_operations: Array<CardVaultItem.AvailableOperation>;

    created_at: string;

    /**
     * Immutable item key assigned when the item is created.
     */
    key: string;

    /**
     * Live Link card request. Test-mode card creation is not supported. The spec can
     * be changed with PATCH until the card is authorized at a checkout. Authorize it
     * with the browser at final checkout: Kernel inspects the checkout through WebMCP
     * and internally chooses a merchant-bound Link Pay Token when supported or a
     * virtual card otherwise. Callers do not choose how the credential is delivered;
     * after authorize, state.credential_type reports it.
     */
    spec: ItemsAPI.CardVaultItemSpec;

    /**
     * Issued Link cards retain encrypted card material for the fill operation. Link
     * cards do not expose aliases or support egress substitution.
     */
    state: ItemsAPI.CardVaultItemState;

    type: 'card';

    updated_at: string;

    action?: ItemsAPI.VaultItemAction;

    expires_at?: string;
  }

  export namespace CardVaultItem {
    /**
     * Live data that can currently be requested by passing its type to the item GET
     * expand parameter.
     */
    export interface AvailableExpansion {
      description: string;

      type: 'payment_methods' | 'link_user_info' | 'link_shipping_addresses';
    }

    /**
     * An operation that is currently valid for this item. Read the description before
     * invoking it through the item operations endpoint.
     */
    export interface AvailableOperation {
      description: string;

      type:
        | 'authorize'
        | 'restart_verification'
        | 'confirm_transaction'
        | 'collect'
        | 'prepare_checkout'
        | 'fill'
        | 'arm_passkey'
        | 'register_passkey'
        | 'disarm_passkey'
        | '1pw_create_access_request'
        | '1pw_access_request_status'
        | '1pw_fill'
        | '1pw_recover'
        | '1pw_disconnect'
        | '1pw_update_access_token'
        | 'update_access_token'
        | 'webmcp_invoke'
        | 'add_payment_method'
        | 'remove_payment_method'
        | 'link_balance_setup';
    }
  }
}

export interface VaultPaymentMethod {
  id: string;

  /**
   * Provider-reported advisory capabilities. A missing capability is unknown, not
   * ineligible; only eligible=false is an explicit negative signal.
   */
  capabilities: VaultPaymentMethod.Capabilities;

  display: VaultPaymentMethod.Display;

  /**
   * For Kernel wallets, true for the default card, ID card, which a Kernel card item
   * that omits payment_method_id selects. Only wallets created before cards were
   * added with add_payment_method have a default card.
   */
  is_default: boolean;

  /**
   * Provider that issued this payment-method ID.
   */
  provider: string;

  /**
   * Provider-neutral payment-method type normalized to lowercase.
   */
  type: string;

  /**
   * The open enrollment of a pending payment method. card_enrollment is a single-use
   * hosted link for the cardholder. card_ingest is a single-use URL on a Kernel
   * ingest hostname served by the card vault, which the card's issuer posts the card
   * to from its backend; Kernel never receives the card number or CVC.
   */
  action?: VaultPaymentMethod.Action;

  /**
   * Present on stored-value payment methods, such as a Link balance (type
   * `balance`). `available` is the amount available to spend, absent when the
   * provider did not report it. Read live from the provider on every request and
   * never stored by Kernel.
   */
  balance?: VaultPaymentMethodBalance;

  /**
   * Expiry of a pending enrollment link or ingest URL.
   */
  expires_at?: string;

  /**
   * Kernel wallets only. The issuer's reference for a card it pushed with a
   * card_ingest URL.
   */
  issuer_reference?: string;

  /**
   * Kernel wallets only. pending_enrollment means a card_enrollment link or
   * card_ingest URL is open; active means the card is stored and can pay when
   * capabilities.single_use_card.eligible is true; removal_pending means removal
   * started but the provider outcome is unknown, so retry remove_payment_method;
   * recovery_required means either an enrollment outcome is unknown (remove the
   * method), or the stored card cannot be read (contact support; removal is refused
   * with 409). Consult status_reason to distinguish these cases. Absent for other
   * providers.
   */
  status?: 'pending_enrollment' | 'active' | 'removal_pending' | 'recovery_required';

  status_reason?: string;

  /**
   * Kernel wallets only. When a card pushed with a card_ingest URL stops being
   * usable, as its issuer set.
   */
  valid_until?: string;
}

export namespace VaultPaymentMethod {
  /**
   * Provider-reported advisory capabilities. A missing capability is unknown, not
   * ineligible; only eligible=false is an explicit negative signal.
   */
  export interface Capabilities {
    single_use_card?: Capabilities.SingleUseCard;
  }

  export namespace Capabilities {
    export interface SingleUseCard {
      eligible: boolean;

      reasons: Array<string>;
    }
  }

  export interface Display {
    brand?: string;

    label?: string;

    last4?: string;
  }

  /**
   * The open enrollment of a pending payment method. card_enrollment is a single-use
   * hosted link for the cardholder. card_ingest is a single-use URL on a Kernel
   * ingest hostname served by the card vault, which the card's issuer posts the card
   * to from its backend; Kernel never receives the card number or CVC.
   */
  export interface Action {
    name: 'card_enrollment' | 'card_ingest';

    url: string;

    /**
     * Secret bearer capability for embedded card capture with @onkernel/vault-react.
     * Present only on card_enrollment for Kernel wallets; never for AgentCard. Treat
     * it like the enrollment URL and do not log or persist it in browser storage.
     */
    capture_token?: string;
  }
}

export interface VaultPaymentMethodAmount {
  /**
   * Amount in the currency's smallest unit, for example cents for USD.
   */
  amount: number;

  /**
   * Lowercase ISO 4217 currency code.
   */
  currency: string;
}

/**
 * Present on stored-value payment methods, such as a Link balance (type
 * `balance`). `available` is the amount available to spend, absent when the
 * provider did not report it. Read live from the provider on every request and
 * never stored by Kernel.
 */
export interface VaultPaymentMethodBalance {
  available?: VaultPaymentMethodAmount;
}

export interface VaultWebmcpBinding {
  /**
   * A declared, populated credential field or supported card field. A TOTP field
   * supplies a fresh code, never its seed. Passkey fields cannot be filled.
   */
  field: string;

  /**
   * RFC 6901 JSON Pointer to an existing null value in input. Object keys are exact;
   * array indices must be canonical and in range. No root or array-append paths.
   * Each path and each field may occur only once.
   */
  input_path: string;

  /**
   * Required for card expiration (MM/YY or MM/YYYY), forbidden for other fields.
   * Invalid formats are rejected before invocation.
   */
  format?: string;
}

/**
 * The card supplied to a purchase, as aliases in the customer's VGS vault. With
 * card_mode full it is a whole card: a persistent alias of its number, a freshly
 * collected volatile alias of its security code, its expiry and its last four
 * digits. With card_mode cvc_only it is a CVC alias alone, because the merchant
 * holds the rest on file. pan_alias, exp_month, exp_year and last4 are required
 * with card_mode full and rejected with card_mode cvc_only. Write-only: stored
 * encrypted and never returned in the item, its events or logs. A repeated PUT
 * with the same key must send the same card.
 */
export interface VgsCardInput {
  /**
   * A volatile alias of a freshly collected security code in the customer's vault.
   * It must still exist when authorize runs. Required in both modes.
   */
  cvc_alias: string;

  /**
   * Required with card_mode full, rejected with card_mode cvc_only.
   */
  exp_month?: number;

  /**
   * Required with card_mode full, rejected with card_mode cvc_only.
   */
  exp_year?: number;

  /**
   * The card number's last four digits, checked against the revealed alias. Required
   * with card_mode full, rejected with card_mode cvc_only.
   */
  last4?: string;

  /**
   * A persistent alias of the card number in the customer's vault. Required with
   * card_mode full, rejected with card_mode cvc_only.
   */
  pan_alias?: string;
}

/**
 * A ready VGS card supports fill, then submit checkout, until expires_at. Kernel
 * does not observe whether the merchant charged the card. masks.last4 is the
 * card's last four digits.
 */
export interface VgsCardState {
  provider: 'vgs';

  /**
   * requested until authorize reveals the aliases; if the reveal fails before
   * anything is stored, authorize returns 503 provider_unavailable and the card
   * stays requested. declined means authorize was refused: invalid_card for aliases
   * that do not match the card or a card that has expired (fix the input and create
   * a new card), alias_not_found when the customer's vault has no such alias,
   * usually an expired CVC alias (collect the CVC again and create a new card), or
   * provider_credentials_rejected when VGS refused the configuration's service
   * account (update the provider configuration and create a new card). ready lasts
   * until the CVC alias expires, then expired.
   */
  status: 'requested' | 'pending_authorization' | 'ready' | 'expired' | 'declined' | 'recovery_required';

  /**
   * Informational registrable domain. Fill is locked to merchant_url's exact origin.
   */
  domains?: Array<string>;

  masks?: VgsCardState.Masks;

  status_reason?: string;
}

export namespace VgsCardState {
  export interface Masks {
    brand?: string;

    last4?: string;

    /**
     * Last four digits of the network token presented to the merchant.
     */
    token_last4?: string;

    [k: string]: string | undefined;
  }
}

/**
 * One live purchase with a card in the customer's VGS vault. With card_mode full,
 * authorize reveals card.pan_alias and card.cvc_alias through Kernel's VGS
 * outbound proxy; with card_mode cvc_only, for a card the merchant already holds
 * on file whose checkout page asks only for the security code, it reveals
 * card.cvc_alias alone. The proxy replaces each revealed value with an alias in
 * Kernel's vault before it reaches Kernel; Kernel never receives the card number
 * or security code. The card is then ready with no further approval, until
 * expires_at, by default five minutes after authorize. fill types Kernel's aliases
 * on merchant_url's origin, and Kernel's VGS proxy replaces them with the card's
 * details when the browser submits checkout; a cvc_only card fills only the cvc
 * field, and reports no masks because it has no last4 to verify. A cvc_only card's
 * payment window routes all of the browser's egress through Kernel's VGS outbound
 * proxy, exactly as widely as a full card's: while it is open the proxy reveals
 * the card's aliases to any destination the browser sends them to, not only the
 * security code. An expired card requires a new purchase with a freshly collected
 * CVC alias. The amount and merchant are recorded but do not restrict payment
 * requests sent by the browser. Card updates are not supported; delete and create
 * a new item instead.
 */
export interface VgsCardVaultItemSpec {
  /**
   * Integer amount in minor currency units (at most 1000000).
   */
  amount: number;

  /**
   * ISO 4217 code. Supported: aud, brl, cad, chf, czk, dkk, eur, gbp, hkd, inr, jpy,
   * krw, mxn, nok, nzd, pln, sek, sgd, usd, zar.
   */
  currency: string;

  merchant_name: string;

  /**
   * Merchant checkout URL. Fill is allowed only on this URL's origin.
   */
  merchant_url: string;

  provider: 'vgs';

  /**
   * Key of the VGS wallet item whose configuration reads the aliases.
   */
  wallet: string;

  /**
   * Required when creating the card. Never returned.
   */
  card?: VgsCardInput;

  /**
   * Which card this purchase supplies, and the only part of it a read returns. full
   * is a whole card from the customer's vault. cvc_only is a card the merchant
   * already holds on file, whose checkout page asks for nothing but the security
   * code. It must match spec.card: a full card that is missing pan_alias is rejected
   * rather than treated as cvc_only. Omit it for full, which a read also omits.
   */
  card_mode?: 'full' | 'cvc_only';
}

export interface VgsWalletState {
  provider: 'vgs';

  /**
   * A VGS wallet is connected on creation. pending_authorization or degraded means
   * its creation did not finish; reading the wallet retries it, and a wallet that
   * stays degraded can be deleted and created again. Whether its configuration's
   * credentials still work is checked when a card is authorized.
   */
  status: 'pending_authorization' | 'connected' | 'degraded';

  status_reason?: string;
}

/**
 * Cards kept in the customer's own VGS vault. The wallet binds a VGS provider
 * configuration and is connected on creation; it holds no cards and has no payment
 * methods. Each purchase is a card item that carries the card's aliases from the
 * customer's vault. The configuration binding cannot be changed after creation.
 */
export interface VgsWalletVaultItemSpec {
  provider: 'vgs';

  /**
   * Select a VGS configuration. Required, because there are no Kernel-managed VGS
   * credentials for this provider.
   */
  provider_config: VgsWalletVaultItemSpec.ProviderConfig;
}

export namespace VgsWalletVaultItemSpec {
  /**
   * Select a VGS configuration. Required, because there are no Kernel-managed VGS
   * credentials for this provider.
   */
  export interface ProviderConfig {
    id?: string;

    name?: string;
  }
}

/**
 * AgentCard wallet. Omit provider_config to use Kernel-managed credentials, or
 * select a customer-owned configuration. Mode (sandbox vs live) is determined by
 * the selected credential; there is no per-item test flag. Without user_id,
 * creation returns a hosted enrollment action and Kernel polls until the user
 * connects. With a customer-owned provider_config, user_id imports an existing
 * connection after verifying access with the selected credentials in their sandbox
 * or live mode; no hosted enrollment is needed, even if the connected user has no
 * stored cards. With Kernel-managed credentials, user_id may only reference a user
 * already enrolled by a wallet in this organization under the same configuration.
 * The user and configuration bindings cannot be changed after creation. Import
 * validation is read-only and runs before creation: a failed validation leaves no
 * wallet or reserved key, so the user_id can be corrected and retried. Concurrent
 * imports of the same key may both validate, but create at most one wallet and
 * connected event.
 */
export type WalletVaultItemSpec =
  | WalletVaultItemSpec.LinkWalletVaultItemSpec
  | WalletVaultItemSpec.AgentCardWalletVaultItemSpec
  | KernelWalletVaultItemSpec
  | ShopPayWalletVaultItemSpec
  | VgsWalletVaultItemSpec;

export namespace WalletVaultItemSpec {
  export interface LinkWalletVaultItemSpec {
    authorization: LinkWalletVaultItemSpec.Authorization;

    provider: 'link';
  }

  export namespace LinkWalletVaultItemSpec {
    export interface Authorization {
      client: Authorization.KernelManagedOAuthClient | Authorization.CustomerManagedOAuthClient;

      method: 'oauth';

      /**
       * Who refreshes an imported Link grant. kernel (default) means Kernel holds and
       * rotates the refresh token. customer means your backend keeps the refresh token
       * and replaces the access token with update_access_token; Kernel never refreshes
       * or revokes the grant. Fixed at wallet creation.
       */
      token_refresh?: 'kernel' | 'customer';
    }

    export namespace Authorization {
      export interface KernelManagedOAuthClient {
        type: 'kernel_managed';
      }

      export interface CustomerManagedOAuthClient {
        /**
         * Select a provider config by ID or name. Responses return the ID. Renaming a
         * config does not change existing wallet bindings; an item cannot switch to a
         * different config after creation.
         */
        provider_config: CustomerManagedOAuthClient.ProviderConfig;

        type: 'customer_managed';
      }

      export namespace CustomerManagedOAuthClient {
        /**
         * Select a provider config by ID or name. Responses return the ID. Renaming a
         * config does not change existing wallet bindings; an item cannot switch to a
         * different config after creation.
         */
        export interface ProviderConfig {
          id?: string;

          name?: string;
        }
      }
    }
  }

  /**
   * AgentCard wallet. Omit provider_config to use Kernel-managed credentials, or
   * select a customer-owned configuration. Mode (sandbox vs live) is determined by
   * the selected credential; there is no per-item test flag. Without user_id,
   * creation returns a hosted enrollment action and Kernel polls until the user
   * connects. With a customer-owned provider_config, user_id imports an existing
   * connection after verifying access with the selected credentials in their sandbox
   * or live mode; no hosted enrollment is needed, even if the connected user has no
   * stored cards. With Kernel-managed credentials, user_id may only reference a user
   * already enrolled by a wallet in this organization under the same configuration.
   * The user and configuration bindings cannot be changed after creation. Import
   * validation is read-only and runs before creation: a failed validation leaves no
   * wallet or reserved key, so the user_id can be corrected and retried. Concurrent
   * imports of the same key may both validate, but create at most one wallet and
   * connected event.
   */
  export interface AgentCardWalletVaultItemSpec {
    provider: 'agentcard';

    /**
     * Select an AgentCard configuration. The wallet's configuration cannot be changed
     * after creation.
     */
    provider_config?: AgentCardWalletVaultItemSpec.ProviderConfig;

    user_id?: string;
  }

  export namespace AgentCardWalletVaultItemSpec {
    /**
     * Select an AgentCard configuration. The wallet's configuration cannot be changed
     * after creation.
     */
    export interface ProviderConfig {
      id?: string;

      name?: string;
    }
  }
}

export type WalletVaultItemState =
  | WalletVaultItemState.LinkWalletState
  | WalletVaultItemState.AgentCardWalletState
  | KernelWalletState
  | ShopPayWalletState
  | VgsWalletState;

export namespace WalletVaultItemState {
  export interface LinkWalletState {
    provider: 'link';

    status: 'pending_authorization' | 'connected' | 'declined' | 'reconnect_required' | 'degraded';

    status_reason?: string;
  }

  export interface AgentCardWalletState {
    provider: 'agentcard';

    status: 'pending_authorization' | 'connected' | 'degraded';

    status_reason?: string;

    /**
     * AgentCard user id linked to this wallet. Present once connected.
     */
    user_id?: string;
  }
}

/**
 * Invoke a WebMCP tool using values from a vaulted item. The browser must be
 * attached to the item's vault. Discover the tool_ref, inputSchema, and source
 * with GET /browsers/{id_or_name}/webmcp/tools or webmcp.listTools() in the
 * Browser REPL (POST /browsers/{id_or_name}/repl) before invoking it. Input paths
 * replace existing null slots in input. Tool output is returned without redaction
 * and may include the supplied values. The tool may submit or perform other side
 * effects. Any item destination restrictions apply to the tool's top-level page
 * and registering frame (if any).
 */
export interface WebmcpInvokeVaultItemOperationRequest {
  bindings: Array<VaultWebmcpBinding>;

  /**
   * Browser session ID, not a reusable browser name.
   */
  browser_id: string;

  /**
   * Public tool arguments with an existing null slot at each binding path. At most
   * 64 KiB after JSON serialization, including substituted values. Never include
   * vault values here.
   */
  input: { [key: string]: unknown };

  /**
   * Exact top-level URL from the discovered tool source (fragment omitted). This
   * pins the target page; it does not authorize a destination.
   */
  page_url: string;

  /**
   * Opaque reference to the exact live WebMCP registration.
   */
  tool_ref: string;

  type: 'webmcp_invoke';

  /**
   * Tool invocation timeout in seconds; preflight and response handling have an
   * additional bounded allowance. An indeterminate outcome is not retried.
   */
  timeout_sec?: number;
}

/**
 * Returns the same tool result fields as the browser WebMCP invoke API, plus the
 * vault operation discriminator. Output and error text are untrusted page-provided
 * data, returned without redaction; tools may include supplied vault values.
 * Inspect the browser page to determine whether the intended site action
 * succeeded.
 */
export interface WebmcpInvokeVaultItemOperationResult {
  /**
   * Unknown means invocation may have run; do not retry automatically. No status
   * confirms that the website accepted the action.
   */
  status: 'completed' | 'canceled' | 'error' | 'awaiting_submission' | 'unknown';

  type: 'webmcp_invoke';

  /**
   * Untrusted page-provided error text, returned without redaction. May contain
   * supplied vault values.
   */
  error_text?: string;

  /**
   * Present when the browser reported one.
   */
  invocation_id?: string;

  /**
   * Untrusted page-provided output, returned without redaction. May contain supplied
   * vault values.
   */
  output?: unknown;
}

export type ItemListResponse = Array<VaultItem>;

export type ItemEventsResponse = Array<VaultItemEvent>;

export interface ItemRetrieveParams {
  /**
   * Path param
   */
  id_or_name: string;

  /**
   * Query param: Live fields advertised by `available_expansions` to include in
   * `expanded`.
   */
  expand?: Array<'payment_methods' | 'link_user_info' | 'link_shipping_addresses'>;

  /**
   * Query param: Hold for up to this many seconds while the item is pending
   * authorization, approval, or credential collection. Return the current item when
   * ready or when the wait elapses. This does not wait for edits to an already-ready
   * credential; poll GET without wait and compare version to observe changes after
   * collect. Managed auth credentials are created ready, so wait returns
   * immediately.
   */
  wait?: number;
}

export type ItemUpdateParams =
  | ItemUpdateParams.CardVaultItemUpdateRequest
  | ItemUpdateParams.PaymentRequestVaultItemUpdateRequest
  | ItemUpdateParams.CredentialVaultItemUpdateRequest;

export declare namespace ItemUpdateParams {
  export interface CardVaultItemUpdateRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Live Link card request. Test-mode card creation is not supported.
     * The spec can be changed with PATCH until the card is authorized at a checkout.
     * Authorize it with the browser at final checkout: Kernel inspects the checkout
     * through WebMCP and internally chooses a merchant-bound Link Pay Token when
     * supported or a virtual card otherwise. Callers do not choose how the credential
     * is delivered; after authorize, state.credential_type reports it.
     */
    spec: CardVaultItemSpec;

    /**
     * Body param
     */
    type?: 'card';
  }

  export interface PaymentRequestVaultItemUpdateRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Live Link card request. Test-mode card creation is not supported.
     * The spec can be changed with PATCH until the card is authorized at a checkout.
     * Authorize it with the browser at final checkout: Kernel inspects the checkout
     * through WebMCP and internally chooses a merchant-bound Link Pay Token when
     * supported or a virtual card otherwise. Callers do not choose how the credential
     * is delivered; after authorize, state.credential_type reports it.
     */
    spec: PaymentRequestVaultItemSpec;

    /**
     * Body param
     */
    type: 'payment_request';
  }

  export interface CredentialVaultItemUpdateRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    spec: CredentialVaultItemSpecUpdate;

    /**
     * Body param
     */
    type: 'credential';

    /**
     * Body param: Expected current item version from the latest read.
     */
    version: number;

    /**
     * Body param: Optional immutable item ID precondition. Returns 409 if the key now
     * identifies a different item. Accepted writes target this immutable ID,
     * preventing replacement-key races. Supply this when submitting a form bound to a
     * previously read item.
     */
    expected_item_id?: string;
  }
}

export interface ItemDeleteParams {
  id_or_name: string;
}

export interface ItemEventsParams {
  /**
   * Path param
   */
  id_or_name: string;

  /**
   * Query param: Return events after this event ID.
   */
  after?: string;

  /**
   * Query param: When true, also finds deleted items, and deleted vaults by ID only.
   * `key` then also accepts an item ID, which takes precedence over a key with the
   * same value; the lookup order is the item ID, then the live item with that key,
   * then the most recently deleted one. `wait` is ignored for a deleted item or
   * vault.
   */
  include_deleted?: boolean;

  /**
   * Query param: Long-poll for new events for up to this many seconds.
   */
  wait?: number;
}

export type ItemPerformOperationParams =
  | ItemPerformOperationParams.AuthorizeVaultItemOperationRequest
  | ItemPerformOperationParams.RestartVerificationVaultItemOperationRequest
  | ItemPerformOperationParams.ConfirmTransactionVaultItemOperationRequest
  | ItemPerformOperationParams.CollectVaultItemOperationRequest
  | ItemPerformOperationParams.PrepareCheckoutVaultItemOperationRequest
  | ItemPerformOperationParams.FillVaultItemOperationRequest
  | ItemPerformOperationParams.ArmPasskeyVaultItemOperationRequest
  | ItemPerformOperationParams.RegisterPasskeyVaultItemOperationRequest
  | ItemPerformOperationParams.DisarmPasskeyVaultItemOperationRequest
  | ItemPerformOperationParams.OnePasswordRequestAccessVaultItemOperationRequest
  | ItemPerformOperationParams.OnePasswordPollAccessVaultItemOperationRequest
  | ItemPerformOperationParams.OnePasswordFillVaultItemOperationRequest
  | ItemPerformOperationParams.OnePasswordRecoverVaultItemOperationRequest
  | ItemPerformOperationParams.OnePasswordDisconnectVaultItemOperationRequest
  | ItemPerformOperationParams.OnePasswordUpdateAccessTokenVaultItemOperationRequest
  | ItemPerformOperationParams.UpdateAccessTokenVaultItemOperationRequest
  | ItemPerformOperationParams.WebmcpInvokeVaultItemOperationRequest
  | ItemPerformOperationParams.AddPaymentMethodVaultItemOperationRequest
  | ItemPerformOperationParams.RemovePaymentMethodVaultItemOperationRequest
  | ItemPerformOperationParams.LinkBalanceSetupVaultItemOperationRequest;

export declare namespace ItemPerformOperationParams {
  export interface AuthorizeVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: 'authorize';

    /**
     * Body param: Browser session ID, not a reusable browser name. The browser must
     * have this vault attached.
     */
    browser_id?: string;

    /**
     * Body param: Exact current top-level URL of the final checkout page open in
     * browser_id.
     */
    page_url?: string;
  }

  export interface RestartVerificationVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: 'restart_verification';
  }

  export interface ConfirmTransactionVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Actual transaction amount in minor units, no greater than the
     * approved limit.
     */
    amount: number;

    /**
     * Body param: Must match the approved purchase currency (case-insensitive ISO 4217
     * code, normalized to uppercase).
     */
    currency: string;

    /**
     * Body param: Time the merchant outcome was observed.
     */
    occurred_at: string;

    /**
     * Body param
     */
    status: 'APPROVED' | 'DECLINED' | 'PENDING' | 'ERROR' | 'CANCELLED';

    /**
     * Body param
     */
    transaction_type:
      | 'PURCHASE'
      | 'AUTHORIZATION'
      | 'CAPTURE'
      | 'REFUND'
      | 'REVERSAL'
      | 'VERIFICATION'
      | 'CHARGEBACK'
      | 'FRAUD';

    /**
     * Body param
     */
    type: 'confirm_transaction';

    /**
     * Body param: Why the purchase did not succeed, for any other outcome, such as
     * 3ds_challenge, captcha, login_required, timeout or site_error. payment_declined
     * goes only with DECLINED, which takes no other code. Shop Pay reports it to Shop
     * Pay; Kernel cards store it with the purchase without reporting it.
     */
    failure_code?: string;

    /**
     * Body param: The merchant's order number, for an APPROVED outcome. Shop Pay
     * reports it to Shop Pay; Kernel cards store it with the purchase without
     * reporting it.
     */
    order_id?: string;

    /**
     * Body param: The merchant's https order page, for an APPROVED outcome. Shop Pay
     * reports it to Shop Pay; Kernel cards store it with the purchase without
     * reporting it.
     */
    order_url?: string;
  }

  export interface CollectVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: 'collect';
  }

  export interface PrepareCheckoutVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Required when preparing an unused AgentCard card for a supported
     * checkout processor. Consent is bound to this browser and declared merchant
     * origin, not a tab. Wait for the item's ready_to_submit status before native Pay
     * and submit within its readiness deadline. Unused preparations expire
     * automatically; every preparation is single-use, including after failure or
     * expiry.
     */
    checkout: VaultCheckoutContext;

    /**
     * Body param
     */
    type: 'prepare_checkout';
  }

  export interface FillVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Browser session ID, not a reusable browser name.
     */
    browser_id: string;

    /**
     * Body param
     */
    type: 'fill';

    /**
     * Body param: Field bindings, when the item's advertised fill operation requires
     * them. Each selector is searched in the main frame and all descendant frames and
     * must resolve to exactly one editable input or select, matched directly or
     * through a containing element; zero or multiple candidates fail, and no two
     * bindings may resolve to the same element. Select elements match an option by
     * value, not label. All bindings are validated before any write, then filled in
     * request order, stopping at the first failure. If the page navigates or a target
     * disappears, fill stops rather than choosing another page or element.
     */
    fields?: Array<VaultFillField>;

    /**
     * Body param: Exact current top-level page URL, including path, query, and
     * fragment. Must match exactly one open page in the browser; zero or multiple
     * matches fail. No prefix or glob matching. When an item allows omitting it, the
     * browser must have exactly one open page.
     */
    page_url?: string;

    /**
     * @deprecated Body param: Ignored. Fill sets no operation deadline; typing pace
     * adapts to the length of the values instead. Accepted for compatibility.
     */
    timeout_ms?: number;
  }

  export interface ArmPasskeyVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Browser session ID, not a reusable browser name.
     */
    browser_id: string;

    /**
     * Body param
     */
    type: 'arm_passkey';

    /**
     * Body param: Passkey field to arm. Required when more than one passkey field
     * holds a passkey.
     */
    field?: string;
  }

  export interface RegisterPasskeyVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Browser session ID, not a reusable browser name.
     */
    browser_id: string;

    /**
     * Body param
     */
    type: 'register_passkey';

    /**
     * Body param: Empty passkey field to store the new passkey in. Required when more
     * than one passkey field is empty.
     */
    field?: string;
  }

  export interface DisarmPasskeyVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Browser session ID, not a reusable browser name.
     */
    browser_id: string;

    /**
     * Body param
     */
    type: 'disarm_passkey';

    /**
     * Body param: Limit disarming to one passkey field. Omit to disarm every passkey
     * field of the item.
     */
    field?: string;
  }

  export interface OnePasswordRequestAccessVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: '1pw_create_access_request';

    /**
     * Body param
     */
    goal?: string;

    /**
     * Body param
     */
    keywords?: Array<string>;

    /**
     * Body param
     */
    reason?: string;
  }

  export interface OnePasswordPollAccessVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: '1pw_access_request_status';

    /**
     * Body param: How long to keep checking on the schedule. The call still waits for
     * its first scheduled check, at most 20 seconds, when that comes later.
     */
    timeout_seconds?: number;
  }

  export interface OnePasswordFillVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Browser session ID, not a reusable browser name.
     */
    browser_id: string;

    /**
     * Body param: Exact current top-level page URL. Must match exactly one open page
     * in the browser unless target_id is supplied.
     */
    page_url: string;

    /**
     * Body param
     */
    type: '1pw_fill';

    /**
     * Body param: ID of an approved request entry. Required when several entries are
     * approved and the page's origin does not match exactly one of them.
     */
    entry_id?: string;

    /**
     * Body param: CDP target ID of the page to fill, such as tab.target_id from
     * playwright.execute. Use it when several open pages have page_url. The page's
     * current URL must equal page_url. Kernel brings the page to the front of its
     * window before filling.
     */
    target_id?: string;

    /**
     * Body param
     */
    timeout_ms?: number;
  }

  export interface OnePasswordRecoverVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: '1pw_recover';
  }

  export interface OnePasswordDisconnectVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: '1pw_disconnect';
  }

  export interface OnePasswordUpdateAccessTokenVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    access_token: string;

    /**
     * Body param
     */
    type: '1pw_update_access_token';

    /**
     * Body param: Optional supplied expiry. Omit to clear the old expiry.
     */
    access_token_expires_at?: string;
  }

  export interface UpdateAccessTokenVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    access_token: string;

    /**
     * Body param
     */
    type: 'update_access_token';
  }

  export interface WebmcpInvokeVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    bindings: Array<VaultWebmcpBinding>;

    /**
     * Body param: Browser session ID, not a reusable browser name.
     */
    browser_id: string;

    /**
     * Body param: Public tool arguments with an existing null slot at each binding
     * path. At most 64 KiB after JSON serialization, including substituted values.
     * Never include vault values here.
     */
    input: { [key: string]: unknown };

    /**
     * Body param: Exact top-level URL from the discovered tool source (fragment
     * omitted). This pins the target page; it does not authorize a destination.
     */
    page_url: string;

    /**
     * Body param: Opaque reference to the exact live WebMCP registration.
     */
    tool_ref: string;

    /**
     * Body param
     */
    type: 'webmcp_invoke';

    /**
     * Body param: Tool invocation timeout in seconds; preflight and response handling
     * have an additional bounded allowance. An indeterminate outcome is not retried.
     */
    timeout_sec?: number;
  }

  export interface AddPaymentMethodVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: 'add_payment_method';

    /**
     * Body param: hosted returns a card_enrollment link for the cardholder. server
     * returns a card_ingest URL for the card's issuer to post the card to server to
     * server.
     */
    enrollment?: 'hosted' | 'server';
  }

  export interface RemovePaymentMethodVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: ID from the wallet's payment_methods expansion.
     */
    payment_method_id: string;

    /**
     * Body param
     */
    type: 'remove_payment_method';
  }

  export interface LinkBalanceSetupVaultItemOperationRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    type: 'link_balance_setup';

    /**
     * Body param: Balance, in cents, the user should end up with. The page prefills
     * the amount to add to reach it and skips adding money when the balance already
     * covers it. Whole dollars only. Link refuses links that ask the user to add more
     * than $150 at once.
     */
    desired_balance_amount?: number;

    /**
     * Body param: Approval threshold, in cents, to prefill. Link skips approval only
     * for spend requests created under its approval policy, which Kernel cards do not
     * use yet. Whole dollars, at most $500 because a single spend request cannot
     * exceed $500. When set the page always shows the threshold step; when omitted it
     * skips it.
     */
    desired_transaction_limit?: number;
  }
}

export type ItemUpsertParams =
  | ItemUpsertParams.WalletVaultItemRequest
  | ItemUpsertParams.CardVaultItemRequest
  | ItemUpsertParams.PaymentRequestVaultItemRequest
  | ItemUpsertParams.CredentialAccountVaultItemRequest
  | ItemUpsertParams.CredentialVaultItemRequest;

export declare namespace ItemUpsertParams {
  export interface WalletVaultItemRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: AgentCard wallet. Omit provider_config to use Kernel-managed
     * credentials, or select a customer-owned configuration. Mode (sandbox vs live) is
     * determined by the selected credential; there is no per-item test flag. Without
     * user_id, creation returns a hosted enrollment action and Kernel polls until the
     * user connects. With a customer-owned provider_config, user_id imports an
     * existing connection after verifying access with the selected credentials in
     * their sandbox or live mode; no hosted enrollment is needed, even if the
     * connected user has no stored cards. With Kernel-managed credentials, user_id may
     * only reference a user already enrolled by a wallet in this organization under
     * the same configuration. The user and configuration bindings cannot be changed
     * after creation. Import validation is read-only and runs before creation: a
     * failed validation leaves no wallet or reserved key, so the user_id can be
     * corrected and retried. Concurrent imports of the same key may both validate, but
     * create at most one wallet and connected event.
     */
    spec:
      | WalletVaultItemRequest.LinkWalletVaultItemRequestSpec
      | WalletVaultItemRequest.AgentCardWalletVaultItemSpec
      | KernelWalletVaultItemSpec
      | ShopPayWalletVaultItemSpec
      | VgsWalletVaultItemSpec;

    /**
     * Body param
     */
    type: 'wallet';
  }

  export namespace WalletVaultItemRequest {
    export interface LinkWalletVaultItemRequestSpec {
      /**
       * Kernel starts and completes the user's Link authorization flow.
       */
      authorization:
        | LinkWalletVaultItemRequestSpec.KernelManagedLinkAuthorizationInput
        | LinkWalletVaultItemRequestSpec.ImportedLinkAuthorizationInput;

      provider: 'link';
    }

    export namespace LinkWalletVaultItemRequestSpec {
      /**
       * Kernel starts and completes the user's Link authorization flow.
       */
      export interface KernelManagedLinkAuthorizationInput {
        client: KernelManagedLinkAuthorizationInput.Client;

        method: 'oauth';
      }

      export namespace KernelManagedLinkAuthorizationInput {
        export interface Client {
          type: 'kernel_managed';
        }
      }

      /**
       * The customer's backend completes Link OAuth and supplies the resulting tokens.
       * For a new wallet, Kernel verifies the access token can access Link payment
       * methods without consuming or rotating the refresh token. Valid access creates a
       * wallet with state.status=connected. An expired, invalid, revoked, or
       * insufficiently scoped access token returns 400 and no wallet is created. Refresh
       * expired tokens in your backend before importing them. A failed import does not
       * modify existing wallets. By default (token_refresh=kernel), Kernel owns
       * subsequent refresh-token rotation after a successful import; the customer must
       * stop refreshing this grant. With token_refresh=customer, send only the access
       * token: your backend keeps the refresh token and rotates the grant, and Kernel
       * never refreshes or revokes it. When Link rejects the stored access token, any
       * operation that reaches Link, such as creating, authorizing or filling a card,
       * returns 409 with code access_token_rejected without contacting Link again. Push
       * a fresh access token with the wallet's update_access_token operation, then retry
       * the operation. The remainder of this description applies to
       * token_refresh=kernel. With token_refresh=kernel, Kernel owns subsequent
       * refresh-token rotation; the customer must stop refreshing this grant. Import
       * does not verify the refresh token: if it or the configured client credentials
       * are rejected during a later refresh, the imported wallet becomes degraded. An
       * unknown refresh outcome also leaves it degraded; Kernel does not retry a refresh
       * token that may already have been consumed. There is no in-place reauthorization
       * operation for an imported wallet. If this imported wallet's credentials become
       * unusable, obtain a fresh Link OAuth grant in your backend and create a wallet
       * under a NEW wallet key. Use the new wallet for NEW cards and payments, not to
       * retry an old payment whose outcome is uncertain. This does not replace the old
       * grant, rebind existing cards, or resolve their payment outcomes. Retain the old
       * wallet and its cards while reconciling any uncertain payments with the provider
       * or support. Do not repeat an uncertain payment on the new wallet, and do not
       * treat deletion as evidence that it did not execute. Deletion of the old wallet
       * can remain blocked by unresolved child cards. Repeating a create for the same
       * item key and non-secret spec returns the existing wallet without replacing
       * tokens, even if they have rotated or the wallet needs reconnection. ID and name
       * references resolving to the same config are equivalent. A different config or
       * non-secret spec returns 409. This create operation does not replace an existing
       * grant.
       */
      export interface ImportedLinkAuthorizationInput {
        client: ImportedLinkAuthorizationInput.Client;

        method: 'oauth';

        /**
         * Send the tokens from your backend. Supply a currently valid access token. With
         * token_refresh=kernel, also send the refresh token from the same Link grant under
         * the referenced client; Kernel refreshes when needed after import and uses the
         * expiry returned by Link for subsequent tokens. With token_refresh=customer, omit
         * the refresh token. Tokens are never returned in wallet responses, events, or
         * logs.
         */
        tokens: ImportedLinkAuthorizationInput.Tokens;

        /**
         * Who refreshes an imported Link grant. kernel (default) means Kernel holds and
         * rotates the refresh token. customer means your backend keeps the refresh token
         * and replaces the access token with update_access_token; Kernel never refreshes
         * or revokes the grant. Fixed at wallet creation.
         */
        token_refresh?: 'kernel' | 'customer';
      }

      export namespace ImportedLinkAuthorizationInput {
        export interface Client {
          /**
           * Select a provider config by ID or name. Responses return the ID. Renaming a
           * config does not change existing wallet bindings; an item cannot switch to a
           * different config after creation.
           */
          provider_config: Client.ProviderConfig;

          type: 'customer_managed';
        }

        export namespace Client {
          /**
           * Select a provider config by ID or name. Responses return the ID. Renaming a
           * config does not change existing wallet bindings; an item cannot switch to a
           * different config after creation.
           */
          export interface ProviderConfig {
            id?: string;

            name?: string;
          }
        }

        /**
         * Send the tokens from your backend. Supply a currently valid access token. With
         * token_refresh=kernel, also send the refresh token from the same Link grant under
         * the referenced client; Kernel refreshes when needed after import and uses the
         * expiry returned by Link for subsequent tokens. With token_refresh=customer, omit
         * the refresh token. Tokens are never returned in wallet responses, events, or
         * logs.
         */
        export interface Tokens {
          access_token: string;

          /**
           * Required with token_refresh=kernel; rejected with token_refresh=customer.
           */
          refresh_token?: string;
        }
      }
    }

    /**
     * AgentCard wallet. Omit provider_config to use Kernel-managed credentials, or
     * select a customer-owned configuration. Mode (sandbox vs live) is determined by
     * the selected credential; there is no per-item test flag. Without user_id,
     * creation returns a hosted enrollment action and Kernel polls until the user
     * connects. With a customer-owned provider_config, user_id imports an existing
     * connection after verifying access with the selected credentials in their sandbox
     * or live mode; no hosted enrollment is needed, even if the connected user has no
     * stored cards. With Kernel-managed credentials, user_id may only reference a user
     * already enrolled by a wallet in this organization under the same configuration.
     * The user and configuration bindings cannot be changed after creation. Import
     * validation is read-only and runs before creation: a failed validation leaves no
     * wallet or reserved key, so the user_id can be corrected and retried. Concurrent
     * imports of the same key may both validate, but create at most one wallet and
     * connected event.
     */
    export interface AgentCardWalletVaultItemSpec {
      provider: 'agentcard';

      /**
       * Select an AgentCard configuration. The wallet's configuration cannot be changed
       * after creation.
       */
      provider_config?: AgentCardWalletVaultItemSpec.ProviderConfig;

      user_id?: string;
    }

    export namespace AgentCardWalletVaultItemSpec {
      /**
       * Select an AgentCard configuration. The wallet's configuration cannot be changed
       * after creation.
       */
      export interface ProviderConfig {
        id?: string;

        name?: string;
      }
    }
  }

  export interface CardVaultItemRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Live Link card request. Test-mode card creation is not supported.
     * The spec can be changed with PATCH until the card is authorized at a checkout.
     * Authorize it with the browser at final checkout: Kernel inspects the checkout
     * through WebMCP and internally chooses a merchant-bound Link Pay Token when
     * supported or a virtual card otherwise. Callers do not choose how the credential
     * is delivered; after authorize, state.credential_type reports it.
     */
    spec: CardVaultItemSpec;

    /**
     * Body param
     */
    type: 'card';
  }

  export interface PaymentRequestVaultItemRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Live Link card request. Test-mode card creation is not supported.
     * The spec can be changed with PATCH until the card is authorized at a checkout.
     * Authorize it with the browser at final checkout: Kernel inspects the checkout
     * through WebMCP and internally chooses a merchant-bound Link Pay Token when
     * supported or a virtual card otherwise. Callers do not choose how the credential
     * is delivered; after authorize, state.credential_type reports it.
     */
    spec: PaymentRequestVaultItemSpec;

    /**
     * Body param
     */
    type: 'payment_request';
  }

  export interface CredentialAccountVaultItemRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param
     */
    spec: OnePasswordCredentialAccountSpec;

    /**
     * Body param
     */
    type: 'credential_account';
  }

  export interface CredentialVaultItemRequest {
    /**
     * Path param
     */
    id_or_name: string;

    /**
     * Body param: Credential fields are for login and other non-payment credentials.
     * Do not store, collect, or fill credit card data in credential items. Use wallet,
     * payment_request and card item types for credit cards and payment checkout
     * instead. Field order is preserved in the user-facing collection form, so list
     * fields in the same top-to-bottom order as the website.
     */
    spec: CredentialVaultItemSpecInput;

    /**
     * Body param
     */
    type: 'credential';
  }
}

export declare namespace Items {
  export {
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
