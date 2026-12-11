// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Read and manage organization-level limits.
 */
export class Usage extends APIResource {
  /**
   * Get month-to-date organization usage, gross and net spend, active credits, meter
   * breakdown, and organization spending-cap status. Usage and credit figures are
   * cached for up to 5 minutes; spending cap settings and reached status are read
   * live. Project-scoped credentials cannot access organization-wide usage.
   */
  retrieve(options?: RequestOptions): APIPromise<OrgUsage> {
    return this._client.get('/org/usage', options);
  }
}

/**
 * Month-to-date organization usage, spend, credits, and spending-cap status.
 */
export interface OrgUsage {
  /**
   * Timestamp when usage and credit figures were fetched from billing. Usage and
   * credit figures are cached for up to 5 minutes (contract rates refresh hourly and
   * may be served stale for up to 24 hours if refresh fails); spending cap
   * configuration and reached status are read live.
   */
  as_of: string;

  /**
   * Active credit balance for the current billing period.
   */
  credits: UsageCredits;

  /**
   * Total month-to-date gross usage spend across all meters before credits,
   * formatted as a decimal string. Excludes fixed subscription fees, taxes, and
   * invoice adjustments.
   */
  gross_spend_usd: string;

  /**
   * Month-to-date usage and gross spend broken down by meter.
   */
  meters: Array<UsageMeter>;

  /**
   * Month-to-date out-of-pocket usage spend after subtracting credits applied to
   * this billing period's invoices, formatted as a decimal string.
   */
  net_spend_usd: string;

  /**
   * Current UTC month-to-date billing period.
   */
  period: UsagePeriod;

  /**
   * Configured monthly spending cap and current progress toward it.
   */
  spending_cap: SpendingCapStatus | null;
}

/**
 * Configured monthly spending cap and current progress toward it.
 */
export interface SpendingCapStatus {
  /**
   * Configured monthly spending cap in USD, formatted as a decimal string.
   */
  limit_usd: string;

  /**
   * Percentage of the spending cap consumed. May exceed 100 if usage accrued while
   * enforcement took effect.
   */
  percent_used: number;

  /**
   * Whether this spending cap has been reached in the current billing period. When
   * true, billable write operations are blocked until the cap is increased or the
   * next UTC month begins.
   */
  reached: boolean;

  /**
   * Timestamp when the cap was reached in the current billing period, or null if not
   * reached.
   */
  reached_at: string | null;

  /**
   * Current month-to-date USD spend counted against this cap (gross usage spend
   * minus the cap's configured credit offset for organization caps, matching
   * spending-cap alert enforcement; gross usage spend for project caps), formatted
   * as a decimal string.
   */
  used_usd: string;
}

/**
 * Active credit balance for the current billing period.
 */
export interface UsageCredits {
  /**
   * Total USD credit allowance active for the current period
   * (`used_usd + remaining_usd`), formatted as a decimal string.
   */
  allowance_usd: string;

  /**
   * Remaining active USD credit balance, formatted as a decimal string.
   */
  remaining_usd: string;

  /**
   * Cumulative USD credits consumed across active credit grants' lifespans,
   * formatted as a decimal string. For multi-month grants this includes draws from
   * prior billing periods, so `gross_spend_usd - net_spend_usd` (which deducts only
   * credits applied to this period's invoices) may be smaller than
   * `credits.used_usd`.
   */
  used_usd: string;
}

/**
 * Month-to-date usage and gross spend for a single billable meter.
 */
export interface UsageMeter {
  /**
   * Billable meter identifier.
   */
  meter: 'browser_uptime' | 'browser_uptime_gpu' | 'invocations';

  /**
   * Total metered quantity accrued during the period.
   */
  quantity: number;

  /**
   * Gross USD spend for this meter before credits, formatted as a decimal string.
   */
  spend_usd: string;

  /**
   * Unit of measurement for `quantity`.
   */
  unit: 'gb_seconds';
}

/**
 * Current UTC month-to-date billing period.
 */
export interface UsagePeriod {
  /**
   * Exclusive end of the current UTC billing period (first of the next month at
   * 00:00:00Z).
   */
  end: string;

  /**
   * Inclusive start of the current UTC billing period (first of the month at
   * 00:00:00Z).
   */
  start: string;
}

export declare namespace Usage {
  export {
    type OrgUsage as OrgUsage,
    type SpendingCapStatus as SpendingCapStatus,
    type UsageCredits as UsageCredits,
    type UsageMeter as UsageMeter,
    type UsagePeriod as UsagePeriod,
  };
}
