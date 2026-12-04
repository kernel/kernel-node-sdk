// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { OffsetPagination, type OffsetPaginationParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Discover report types and submit typed reports against tasks.
 */
export class Reports extends APIResource {
  /**
   * Submit a typed report against a task. The data is validated against the report
   * type's schema; a validation failure returns 400 with one detail per invalid
   * field. A task can have at most 500 reports.
   *
   * @example
   * ```ts
   * const report = await client.reports.create({
   *   data: { result: 'bar', evidence: 'bar' },
   *   task_id: 'x',
   *   type: 'task.result',
   * });
   * ```
   */
  create(body: ReportCreateParams, options?: RequestOptions): APIPromise<Report> {
    return this._client.post('/reports', { body, ...options });
  }

  /**
   * Retrieve a report.
   *
   * @example
   * ```ts
   * const report = await client.reports.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<Report> {
    return this._client.get(path`/reports/${id}`, options);
  }

  /**
   * List a task's reports in the order they were submitted, oldest first.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const report of client.reports.list({
   *   task_id: 'task_id',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(query: ReportListParams, options?: RequestOptions): PagePromise<ReportsOffsetPagination, Report> {
    return this._client.getAPIList('/reports', OffsetPagination<Report>, { query, ...options });
  }

  /**
   * Aggregate reports of one type, grouped by fields of their data. Results come
   * from exported analytics data, which lags by about 75 minutes, so recently
   * submitted reports may not be included yet. Tasks with no matching report do not
   * appear, and with count_distinct a task can be counted in more than one group. A
   * query that runs for more than 10 seconds returns 422 with code query_timeout.
   * Requires tasks:read on the whole project.
   *
   * @example
   * ```ts
   * const response = await client.reports.query({
   *   aggregate: { operation: 'count' },
   *   group_by: ['data.symptom'],
   *   occurred_after: '2019-12-27T18:11:19.117Z',
   *   occurred_before: '2019-12-27T18:11:19.117Z',
   *   type: 'bot_detection.observation',
   * });
   * ```
   */
  query(body: ReportQueryParams, options?: RequestOptions): APIPromise<ReportQueryResponse> {
    return this._client.post('/reports/query', { body, ...options });
  }
}

export type ReportsOffsetPagination = OffsetPagination<Report>;

/**
 * A typed, schema-validated report an agent submitted against a task. Reports are
 * immutable.
 */
export interface Report {
  /**
   * Unique identifier for the report
   */
  id: string;

  /**
   * When the report was submitted
   */
  created_at: string;

  /**
   * Report data, matching the report type's schema
   */
  data: { [key: string]: unknown };

  /**
   * When the reported event happened
   */
  occurred_at: string;

  /**
   * Version of the report type's schema that data was validated against
   */
  schema_version: number;

  /**
   * ID of the task the report belongs to
   */
  task_id: string;

  /**
   * Report type name
   */
  type: string;

  /**
   * ID of the browser the report was observed in, if any
   */
  session_id?: string | null;
}

export interface ReportQueryResponse {
  groups: Array<ReportQueryResponse.Group>;
}

export namespace ReportQueryResponse {
  export interface Group {
    /**
     * Value of each group_by field for this group, such as {"data.symptom":"captcha"};
     * null when reports lack the field.
     */
    key: { [key: string]: unknown };

    /**
     * The aggregate for this group.
     */
    value: number;
  }
}

export interface ReportCreateParams {
  /**
   * Report data. It must match the schema of the report type's version and encode to
   * at most 16 KB of JSON.
   */
  data: { [key: string]: unknown };

  /**
   * ID of the task to report against.
   */
  task_id: string;

  /**
   * Report type name. List report types to see the available types and their
   * schemas.
   */
  type: string;

  /**
   * When the reported event happened. Defaults to the time the report is submitted.
   * Must be no more than 5 minutes in the future or 30 days in the past.
   */
  occurred_at?: string;

  /**
   * Version of the report type's schema to validate data against. Defaults to the
   * type's latest version, which the response returns.
   */
  schema_version?: number;

  /**
   * ID of the browser the report was observed in. It must belong to the task's
   * project; deleted browsers are accepted. The browser is linked to the task if it
   * is not already.
   */
  session_id?: string;
}

export interface ReportListParams extends OffsetPaginationParams {
  /**
   * Task whose reports to list.
   */
  task_id: string;

  /**
   * Only return reports of this type.
   */
  type?: string;
}

export interface ReportQueryParams {
  /**
   * The value computed for each group.
   */
  aggregate: ReportQueryParams.Aggregate;

  /**
   * Fields of the report data to group by, such as data.symptom. Enums, numbers,
   * booleans and strings of at most 255 characters can be grouped by. A report
   * without a field groups under null.
   */
  group_by: Array<string>;

  /**
   * Include reports that occurred at or after this time.
   */
  occurred_after: string;

  /**
   * Include reports that occurred before this time. At most 30 days after
   * occurred_after.
   */
  occurred_before: string;

  /**
   * Report type to query.
   */
  type: string;

  /**
   * Exact matches on fields of the report data, keyed by field, such as
   * {"data.site":"booking.com"}. Reports without the field do not match.
   */
  filters?: { [key: string]: string | number | boolean };

  /**
   * Maximum number of groups to return, largest value first.
   */
  limit?: number;

  /**
   * Schema version to query. Fields are checked against this version's schema and
   * only reports submitted with it are included. Defaults to the type's latest
   * version.
   */
  schema_version?: number;

  /**
   * Only include reports whose task matches every filter given.
   */
  task_filter?: ReportQueryParams.TaskFilter;
}

export namespace ReportQueryParams {
  /**
   * The value computed for each group.
   */
  export interface Aggregate {
    /**
     * count counts reports; count_distinct counts distinct task_id values; sum and avg
     * aggregate a numeric field of the report data, leaving out reports without it.
     */
    operation: 'count' | 'count_distinct' | 'sum' | 'avg';

    /**
     * Optional for count, where it can only be id. task_id for count_distinct, or a
     * numeric data field such as data.expected_amount.minor_units for sum and avg.
     */
    field?: string;
  }

  /**
   * Only include reports whose task matches every filter given.
   */
  export interface TaskFilter {
    /**
     * Only tasks linked to at least one of these browsers.
     */
    browser_ids?: Array<string>;

    /**
     * Task metadata entries the task must have, with these exact values.
     */
    metadata?: { [key: string]: string };

    /**
     * Only tasks that started at or after this time.
     */
    started_after?: string;

    /**
     * Only tasks that started before this time.
     */
    started_before?: string;
  }
}

export declare namespace Reports {
  export {
    type Report as Report,
    type ReportQueryResponse as ReportQueryResponse,
    type ReportsOffsetPagination as ReportsOffsetPagination,
    type ReportCreateParams as ReportCreateParams,
    type ReportListParams as ReportListParams,
    type ReportQueryParams as ReportQueryParams,
  };
}
