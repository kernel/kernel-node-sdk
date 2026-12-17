// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ExportDestinationsAPI from './export-destinations';
import {
  AuditLogExportDestination,
  AuditLogExportDestinationTestResult,
  AuditLogExportDestinationsOffsetPagination,
  CreateAuditLogExportDestinationRequest,
  ExportDestinationCreateParams,
  ExportDestinationListParams,
  ExportDestinationUpdateParams,
  ExportDestinations,
  UpdateAuditLogExportDestinationRequest,
} from './export-destinations';
import { APIPromise } from '../../core/api-promise';
import { PagePromise, PageTokenPagination, type PageTokenPaginationParams } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import {
  downloadAuditLogs,
  type AuditLogDownloadDestination,
  type AuditLogDownloadOptions,
  type AuditLogDownloadParams,
  type AuditLogDownloadProgress,
  type AuditLogDownloadResult,
} from '../../lib/audit-log-download';

export type {
  AuditLogDownloadDestination,
  AuditLogDownloadOptions,
  AuditLogDownloadParams,
  AuditLogDownloadProgress,
  AuditLogDownloadResult,
} from '../../lib/audit-log-download';

/**
 * Read audit log records for the authenticated organization.
 */
export class AuditLogs extends APIResource {
  exportDestinations: ExportDestinationsAPI.ExportDestinations = new ExportDestinationsAPI.ExportDestinations(
    this._client,
  );

  /**
   * API for searching audit logs. Limited to at most 30 day search, returns up to
   * 100 records per page. Not recommended for bulk export.
   */
  list(
    query: AuditLogListParams,
    options?: RequestOptions,
  ): PagePromise<AuditLogEntriesPageTokenPagination, AuditLogEntry> {
    return this._client.getAPIList('/audit-logs', PageTokenPagination<AuditLogEntry>, { query, ...options });
  }

  /**
   * Download an organization's audit log records for a time range as a file, for
   * archival, compliance, or offline analysis. For interactive browsing, use GET
   * /audit-logs.
   */
  exportChunk(query: AuditLogExportChunkParams, options?: RequestOptions): APIPromise<Response> {
    return this._client.get('/audit-logs/export/chunk', {
      query,
      ...options,
      headers: buildHeaders([{ Accept: 'application/octet-stream' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * Download a complete gzip-compressed JSON Lines audit log export to a writable
   * destination. The SDK verifies every chunk and retries transient transfer
   * failures. It does not close the destination. If the download fails, the
   * destination may contain a partial export; use a temporary file and atomic
   * rename when the completed export must be published atomically.
   */
  download(
    query: AuditLogDownloadParams,
    destination: AuditLogDownloadDestination,
    options?: AuditLogDownloadOptions,
  ): Promise<AuditLogDownloadResult> {
    return downloadAuditLogs(
      (chunkQuery, chunkOptions) => this.exportChunk(chunkQuery, chunkOptions),
      query,
      destination,
      this._client.timeout,
      options,
    );
  }
}

export type AuditLogEntriesPageTokenPagination = PageTokenPagination<AuditLogEntry>;

export interface AuditLogEntry {
  /**
   * Authentication strategy used for the request.
   */
  auth_strategy: string;

  /**
   * Client IP address.
   */
  client_ip: string;

  /**
   * Request host.
   */
  domain: string;

  /**
   * Request duration in milliseconds.
   */
  duration_ms: number;

  /**
   * Email of the authenticated user at request time, if any.
   */
  email: string;

  /**
   * HTTP method.
   */
  method: string;

  /**
   * Request path.
   */
  path: string;

  /**
   * Matched API route pattern, if available.
   */
  route: string;

  /**
   * HTTP response status code.
   */
  status: number;

  /**
   * UTC time when the request was received.
   */
  timestamp: string;

  /**
   * User agent header.
   */
  user_agent: string;

  /**
   * ID of the authenticated user, if any.
   */
  user_id: string;

  /**
   * A committed change to a resource. A change made by Kernel support is its own
   * record, with `auth_strategy` set to `kernel_staff`, `email` set to the display
   * name `Kernel support`, and empty HTTP fields (method, path, route, domain,
   * client_ip, user_agent). A change made through the API instead appears on the
   * record of that request.
   */
  change?: AuditLogEntry.Change;
}

export namespace AuditLogEntry {
  /**
   * A committed change to a resource. A change made by Kernel support is its own
   * record, with `auth_strategy` set to `kernel_staff`, `email` set to the display
   * name `Kernel support`, and empty HTTP fields (method, path, route, domain,
   * client_ip, user_agent). A change made through the API instead appears on the
   * record of that request.
   */
  export interface Change {
    action: 'create' | 'update' | 'delete';

    /**
     * ID of the changed resource.
     */
    resource_id: string;

    /**
     * Type of the changed resource.
     */
    resource_type: string;

    /**
     * Values of the resource fields that changed. Only fields that were set appear.
     * Absent on the old side of a create and the new side of a delete.
     */
    new?: Change.New;

    /**
     * Values of the resource fields that changed. Only fields that were set appear.
     * Absent on the old side of a create and the new side of a delete.
     */
    old?: Change.Old;
  }

  export namespace Change {
    /**
     * Values of the resource fields that changed. Only fields that were set appear.
     * Absent on the old side of a create and the new side of a delete.
     */
    export interface New {
      bucket?: string;

      kms_key_id?: string;

      prefix?: string;

      project_ids?: Array<string>;

      region?: string;

      role_arn?: string;

      scope?: string;

      status?: string;
    }

    /**
     * Values of the resource fields that changed. Only fields that were set appear.
     * Absent on the old side of a create and the new side of a delete.
     */
    export interface Old {
      bucket?: string;

      kms_key_id?: string;

      prefix?: string;

      project_ids?: Array<string>;

      region?: string;

      role_arn?: string;

      scope?: string;

      status?: string;
    }
  }
}

export interface AuditLogListParams extends PageTokenPaginationParams {
  /**
   * Upper bound (exclusive) for the audit record timestamp.
   */
  end: string;

  /**
   * Lower bound (inclusive) for the audit record timestamp.
   */
  start: string;

  /**
   * Filter by authentication strategy.
   */
  auth_strategy?: string;

  /**
   * Filter out results by HTTP method.
   */
  exclude_method?: Array<string>;

  /**
   * Filter by HTTP method.
   */
  method?: string;

  /**
   * Free-text search over path, user ID, email, client IP, and status.
   */
  search?: string;

  /**
   * Additional user IDs to OR into free-text search.
   */
  search_user_id?: Array<string>;

  /**
   * Filter by service name.
   */
  service?: string;
}

export interface AuditLogExportChunkParams {
  /**
   * Upper bound (exclusive) for the audit record timestamp.
   */
  end: string;

  /**
   * Lower bound (inclusive) for the audit record timestamp.
   */
  start: string;

  /**
   * Filter by authentication strategy.
   */
  auth_strategy?: string;

  /**
   * Opaque cursor from X-Next-Cursor for the next chunk of older records.
   */
  cursor?: string;

  /**
   * Filter out results by HTTP method.
   */
  exclude_method?: Array<string>;

  /**
   * Encoding for the returned chunk.
   */
  format?: 'jsonl' | 'jsonl.gz';

  /**
   * Maximum number of records to return in this chunk.
   */
  limit?: number;

  /**
   * Filter by HTTP method.
   */
  method?: string;

  /**
   * Free-text search over path, user ID, email, client IP, and status.
   */
  search?: string;

  /**
   * Additional user IDs to OR into free-text search.
   */
  search_user_id?: Array<string>;

  /**
   * Filter by service name.
   */
  service?: string;
}

AuditLogs.ExportDestinations = ExportDestinations;

export declare namespace AuditLogs {
  export {
    type AuditLogEntry as AuditLogEntry,
    type AuditLogEntriesPageTokenPagination as AuditLogEntriesPageTokenPagination,
    type AuditLogListParams as AuditLogListParams,
    type AuditLogExportChunkParams as AuditLogExportChunkParams,
    type AuditLogDownloadDestination as AuditLogDownloadDestination,
    type AuditLogDownloadOptions as AuditLogDownloadOptions,
    type AuditLogDownloadParams as AuditLogDownloadParams,
    type AuditLogDownloadProgress as AuditLogDownloadProgress,
    type AuditLogDownloadResult as AuditLogDownloadResult,
  };

  export {
    ExportDestinations as ExportDestinations,
    type AuditLogExportDestination as AuditLogExportDestination,
    type AuditLogExportDestinationTestResult as AuditLogExportDestinationTestResult,
    type CreateAuditLogExportDestinationRequest as CreateAuditLogExportDestinationRequest,
    type UpdateAuditLogExportDestinationRequest as UpdateAuditLogExportDestinationRequest,
    type AuditLogExportDestinationsOffsetPagination as AuditLogExportDestinationsOffsetPagination,
    type ExportDestinationCreateParams as ExportDestinationCreateParams,
    type ExportDestinationUpdateParams as ExportDestinationUpdateParams,
    type ExportDestinationListParams as ExportDestinationListParams,
  };
}
