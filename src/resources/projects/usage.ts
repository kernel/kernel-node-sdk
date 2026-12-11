// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as UsageAPI from '../organization/usage';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Create and manage projects for resource isolation within an organization.
 */
export class Usage extends APIResource {
  /**
   * Get month-to-date gross usage spend, meter breakdown, and spending-cap status
   * for a project. Usage figures are cached for up to 5 minutes; spending cap
   * settings and reached status are read live.
   *
   * @example
   * ```ts
   * const projectUsage = await client.projects.usage.retrieve(
   *   'id_or_name',
   * );
   * ```
   */
  retrieve(idOrName: string, options?: RequestOptions): APIPromise<ProjectUsage> {
    return this._client.get(path`/org/projects/${idOrName}/usage`, options);
  }
}

/**
 * Month-to-date project usage, spend, and spending-cap status.
 */
export interface ProjectUsage {
  /**
   * Timestamp when usage figures were fetched from billing. Usage figures are cached
   * for up to 5 minutes (contract rates refresh hourly and may be served stale for
   * up to 24 hours if refresh fails); spending cap configuration and reached status
   * are read live.
   */
  as_of: string;

  /**
   * Total month-to-date gross usage spend attributed to this project across all
   * meters before organization credits, formatted as a decimal string.
   */
  gross_spend_usd: string;

  /**
   * Month-to-date project usage and gross spend broken down by meter.
   */
  meters: Array<UsageAPI.UsageMeter>;

  /**
   * Whether the organization-wide spending cap has been reached in the current
   * billing period. When true, billable write operations in this project are blocked
   * even if the project cap is not reached.
   */
  org_spending_cap_reached: boolean;

  /**
   * Current UTC month-to-date billing period.
   */
  period: UsageAPI.UsagePeriod;

  /**
   * Resolved project ID.
   */
  project_id: string;

  /**
   * Configured monthly spending cap and current progress toward it.
   */
  spending_cap: UsageAPI.SpendingCapStatus | null;
}

export declare namespace Usage {
  export { type ProjectUsage as ProjectUsage };
}
