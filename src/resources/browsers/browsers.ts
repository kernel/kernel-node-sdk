// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInfo } from '../../internal/builtin-types';
import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ComputerAPI from './computer';
import {
  Computer,
  ComputerBatchParams,
  ComputerCaptureScreenshotParams,
  ComputerClickMouseParams,
  ComputerDragMouseParams,
  ComputerGetMousePositionResponse,
  ComputerMoveMouseParams,
  ComputerPressKeyParams,
  ComputerReadClipboardResponse,
  ComputerScrollParams,
  ComputerSetCursorVisibilityParams,
  ComputerSetCursorVisibilityResponse,
  ComputerTypeTextParams,
  ComputerWriteClipboardParams,
} from './computer';
import * as LiveViewAPI from './live-view';
import {
  BrowserLiveView,
  BrowserLiveViewRequest,
  BrowserLiveViewScope,
  LiveView,
  LiveViewCreateParams,
} from './live-view';
import * as LogsAPI from './logs';
import { LogStreamParams, Logs } from './logs';
import * as ProcessAPI from './process';
import {
  Process,
  ProcessExecParams,
  ProcessExecResponse,
  ProcessKillParams,
  ProcessKillResponse,
  ProcessResizeParams,
  ProcessResizeResponse,
  ProcessSpawnParams,
  ProcessSpawnResponse,
  ProcessStatusParams,
  ProcessStatusResponse,
  ProcessStdinParams,
  ProcessStdinResponse,
  ProcessStdoutStreamParams,
  ProcessStdoutStreamResponse,
} from './process';
import * as ReplaysAPI from './replays';
import {
  ReplayDownloadParams,
  ReplayListResponse,
  ReplayStartParams,
  ReplayStartResponse,
  ReplayStopParams,
  Replays,
} from './replays';
import * as TelemetryAPI from './telemetry';
import {
  BrowserAPICallEvent,
  BrowserCallStack,
  BrowserCaptchaChallengeResultEvent,
  BrowserCaptchaSolveResultEvent,
  BrowserCaptchaSolveStartedEvent,
  BrowserCdpCommandEvent,
  BrowserCdpCommandMethod,
  BrowserCdpConnectEvent,
  BrowserCdpDisconnectEvent,
  BrowserConsoleErrorEvent,
  BrowserConsoleLogEvent,
  BrowserEventContext,
  BrowserEventSource,
  BrowserHTTPHeaders,
  BrowserInteractionClickEvent,
  BrowserInteractionKeyEvent,
  BrowserInteractionScrollSettledEvent,
  BrowserLiveViewConnectEvent,
  BrowserLiveViewDisconnectEvent,
  BrowserMonitorDisconnectedEvent,
  BrowserMonitorInitFailedEvent,
  BrowserMonitorReconnectFailedEvent,
  BrowserMonitorReconnectedEvent,
  BrowserMonitorScreenshotEvent,
  BrowserNetworkIdleEvent,
  BrowserNetworkLoadingFailedEvent,
  BrowserNetworkRequestEvent,
  BrowserNetworkResponseEvent,
  BrowserPageCrashedEvent,
  BrowserPageDomContentLoadedEvent,
  BrowserPageLayoutSettledEvent,
  BrowserPageLayoutShiftEvent,
  BrowserPageLcpEvent,
  BrowserPageLoadEvent,
  BrowserPageNavigationEvent,
  BrowserPageNavigationSettledEvent,
  BrowserPageTabOpenedEvent,
  BrowserPlatformAPICallEvent,
  BrowserProxyErrorEvent,
  BrowserServiceCrashedEvent,
  BrowserSystemOomKillEvent,
  BrowserTelemetryCategoriesConfig,
  BrowserTelemetryCategoryConfig,
  BrowserTelemetryCdpControlConfig,
  BrowserTelemetryConfig,
  BrowserTelemetryControlConfig,
  BrowserTelemetryEvent,
  BrowserTelemetryExportConfig,
  BrowserTelemetryOtlpExportConfig,
  BrowserTelemetryStorageConfig,
  Telemetry as TelemetryAPITelemetry,
  TelemetryEventsParams,
  TelemetryEventsResponse,
  TelemetryEventsResponsesOffsetPagination,
  TelemetryStreamParams,
  TelemetryStreamResponse,
} from './telemetry';
import * as FsAPI from './fs/fs';
import {
  FCreateDirectoryParams,
  FDeleteDirectoryParams,
  FDeleteFileParams,
  FDownloadDirZipParams,
  FFileInfoParams,
  FFileInfoResponse,
  FListFilesParams,
  FListFilesResponse,
  FMoveParams,
  FReadFileParams,
  FSetFilePermissionsParams,
  FUploadParams,
  FUploadZipParams,
  FWriteFileParams,
  Fs,
} from './fs/fs';
import * as PlaywrightAPI from './playwright/playwright';
import {
  ExecutorLimitError,
  Playwright,
  PlaywrightExecuteParams,
  PlaywrightExecuteResponse,
  Tab,
} from './playwright/playwright';
import * as WebmcpAPI from './webmcp/webmcp';
import {
  CustomToolSource,
  InvocationFailure,
  InvocationResult,
  InvokeRequest,
  Tool,
  ToolAnnotations,
  ToolFrame,
  ToolMetadata,
  ToolSource,
  ToolsResponse,
  Webmcp,
  WebmcpInvokeToolParams,
  WebmcpListToolsParams,
} from './webmcp/webmcp';
import { APIPromise } from '../../core/api-promise';
import {
  OffsetPagination,
  PagePromise,
  PageTokenPagination,
  type PageTokenPaginationParams,
} from '../../core/pagination';
import { type Uploadable } from '../../core/uploads';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { multipartFormRequestOptions } from '../../internal/uploads';
import { path } from '../../internal/utils/path';
import { browserFetch, type BrowserFetchInit } from '../../lib/browser-fetch';

export class Browsers extends APIResource {
  telemetry: TelemetryAPI.Telemetry = new TelemetryAPI.Telemetry(this._client);
  liveView: LiveViewAPI.LiveView = new LiveViewAPI.LiveView(this._client);
  replays: ReplaysAPI.Replays = new ReplaysAPI.Replays(this._client);
  fs: FsAPI.Fs = new FsAPI.Fs(this._client);
  process: ProcessAPI.Process = new ProcessAPI.Process(this._client);
  logs: LogsAPI.Logs = new LogsAPI.Logs(this._client);
  computer: ComputerAPI.Computer = new ComputerAPI.Computer(this._client);
  playwright: PlaywrightAPI.Playwright = new PlaywrightAPI.Playwright(this._client);
  webmcp: WebmcpAPI.Webmcp = new WebmcpAPI.Webmcp(this._client);

  /**
   * Create a new browser session from within an action. Returns 409 with code
   * `profile_storage_unavailable` if the requested profile is stored in the
   * organization's own storage bucket and that storage is paused or Kernel can't
   * reach it, or the object there doesn't start with a profile archive's header or
   * is larger than 4 GiB.
   *
   * @example
   * ```ts
   * const browser = await client.browsers.create();
   * ```
   */
  create(
    body: BrowserCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BrowserCreateResponse> {
    return this._client.post('/browsers', { body, ...options });
  }

  /**
   * Get information about a browser session.
   *
   * @example
   * ```ts
   * const browser = await client.browsers.retrieve(
   *   'htzv5orfit78e1m2biiifpbv',
   * );
   * ```
   */
  retrieve(
    idOrName: string,
    query: BrowserRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BrowserRetrieveResponse> {
    return this._client.get(path`/browsers/${idOrName}`, { query, ...options });
  }

  /**
   * Update a browser session. Loading a profile returns 409 with code
   * `profile_storage_unavailable` if the profile is stored in the organization's own
   * storage bucket and that storage is paused or Kernel can't reach it, or the
   * object there doesn't start with a profile archive's header or is larger than 4
   * GiB.
   *
   * A proxy change that affects location applies the new location before saving the
   * proxy binding. Traffic switches asynchronously. If the API returns
   * `browser_location_unconfirmed`, create a new browser. If applying a saved
   * override fails without a proxy change, retry the location update.
   *
   * @example
   * ```ts
   * const browser = await client.browsers.update(
   *   'htzv5orfit78e1m2biiifpbv',
   * );
   * ```
   */
  update(
    idOrName: string,
    body: BrowserUpdateParams,
    options?: RequestOptions,
  ): APIPromise<BrowserUpdateResponse> {
    return this._client.patch(path`/browsers/${idOrName}`, { body, ...options });
  }

  /**
   * List all browser sessions with pagination support. Use status parameter to
   * filter by session state.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const browserListResponse of client.browsers.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: BrowserListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<BrowserListResponsesPageTokenPagination, BrowserListResponse> {
    return this._client.getAPIList('/browsers', PageTokenPagination<BrowserListResponse>, {
      query,
      ...options,
    });
  }

  /**
   * Sends an HTTP request through Chrome's HTTP request stack, inheriting the
   * browser's TLS fingerprint, cookies, proxy configuration, and headers. Returns a
   * structured JSON response with status, headers, body, and timing.
   *
   * @example
   * ```ts
   * const response = await client.browsers.curl(
   *   'htzv5orfit78e1m2biiifpbv',
   *   { url: 'url' },
   * );
   * ```
   */
  curl(idOrName: string, body: BrowserCurlParams, options?: RequestOptions): APIPromise<BrowserCurlResponse> {
    return this._client.post(path`/browsers/${idOrName}/curl`, { body, ...options });
  }

  /**
   * Issues an HTTP request through the browser VM network stack, routing directly
   * to the browser's `base_url` using the shared browser route cache.
   */
  fetch(id: string, input: RequestInfo | URL, init?: BrowserFetchInit): Promise<Response> {
    return browserFetch(this._client, id, input, init);
  }

  /**
   * Delete a browser session by ID or name
   *
   * @example
   * ```ts
   * await client.browsers.deleteByID(
   *   'htzv5orfit78e1m2biiifpbv',
   * );
   * ```
   */
  deleteByID(idOrName: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/browsers/${idOrName}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Loads one or more unpacked extensions using live CDP activation when eligible.
   * Chromium restarts when enterprise policy requires it or live activation fails.
   *
   * @example
   * ```ts
   * await client.browsers.loadExtensions(
   *   'htzv5orfit78e1m2biiifpbv',
   *   {
   *     extensions: [
   *       {
   *         name: 'name',
   *         zip_file: fs.createReadStream('path/to/file'),
   *       },
   *     ],
   *   },
   * );
   * ```
   */
  loadExtensions(
    idOrName: string,
    body: BrowserLoadExtensionsParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.post(
      path`/browsers/${idOrName}/extensions`,
      multipartFormRequestOptions(
        { body, ...options, headers: buildHeaders([{ Accept: '*/*' }, options?.headers]) },
        this._client,
      ),
    );
  }

  /**
   * Execute JavaScript in a persistent Node.js runtime inside the browser VM.
   * Top-level bindings, closures, mutations, and dynamically imported modules
   * persist across calls until the REPL is reset or replaced. Start with
   * `repl.help()` to list available methods, or call `repl.help("click")` for
   * detailed help.
   *
   * Expression values are ignored. Emit ordered text or image output with
   * `repl.write(...)`, console methods, or `repl.emitImage(...)`. The runtime also
   * exposes browser-control helpers, WebMCP, Patchright, Playwright, and raw CDP.
   *
   * Executions are serialized. A timeout, crash, OOM, or protocol failure terminates
   * the REPL and changes its `repl_id`. This is unrestricted code execution inside
   * the browser VM and is not sandboxed.
   *
   * @example
   * ```ts
   * const browserReplResult = await client.browsers.repl(
   *   'htzv5orfit78e1m2biiifpbv',
   *   { code: 'code' },
   * );
   * ```
   */
  repl(idOrName: string, body: BrowserReplParams, options?: RequestOptions): APIPromise<BrowserReplResult> {
    return this._client.post(path`/browsers/${idOrName}/repl`, { body, ...options });
  }

  /**
   * Saves the running browser's current user-data state to an existing or new
   * profile without ending the browser session.
   *
   * Saving restarts the browser. Active CDP and WebDriver connections are closed and
   * must reconnect, and WebDriver clients must create a new session. Open tabs are
   * restored, but pages reload and in-memory page state is lost. The browser is
   * stopped only while its user data is copied; this request returns once the
   * restarted browser accepts CDP connections again and the profile has been
   * uploaded. Caches, Service Worker storage and Google Drive IndexedDB data are
   * left out of the saved profile but kept in the running browser.
   *
   * This does not attach the destination profile to the browser or change its
   * save_changes setting. Active browsers that already loaded the destination
   * profile keep their in-memory state. Pools with refresh_on_profile_update enabled
   * flush idle sessions and replenish them from the new snapshot; other browsers
   * receive it the next time they load the profile. When saves made with this
   * endpoint to the same profile overlap, the save that started most recently wins,
   * even if an earlier one finishes later. The automatic save at the end of a
   * session whose profile has save_changes enabled is ordered against these saves by
   * when each finishes.
   *
   * A successful save restarts the browser's inactivity timeout (timeout_seconds). A
   * failed save leaves it unchanged.
   *
   * Returns 409 when the browser is no longer active, when a pooled browser was
   * released or reacquired after the request was made (browser_lease_changed), or
   * when the browser is briefly unable to accept a save (browser_busy), in which
   * case the request can be retried.
   *
   * Profiles stored in the organization's own storage bucket can't be saved from a
   * running browser: this returns 400 with code `unsupported_profile_storage`. Their
   * changes are saved at the end of a session that loaded them with save_changes
   * enabled. Saving to a new profile that would be stored there returns the same
   * 400, or 409 with code `profile_storage_unavailable` if that storage is paused.
   *
   * @example
   * ```ts
   * const profile = await client.browsers.saveProfile(
   *   'htzv5orfit78e1m2biiifpbv',
   * );
   * ```
   */
  saveProfile(
    idOrName: string,
    body: BrowserSaveProfileParams,
    options?: RequestOptions,
  ): APIPromise<Profile> {
    return this._client.post(path`/browsers/${idOrName}/profiles`, { body, ...options });
  }
}

export type BrowserListResponsesPageTokenPagination = PageTokenPagination<BrowserListResponse>;

export type ProfilesOffsetPagination = OffsetPagination<Profile>;

export interface BrowserAllowlistState {
  /**
   * Opaque revision to pass as network.expected_allowlist_revision on an update.
   */
  revision: string;

  /**
   * Revision against which that mutation was accepted; reuse it when retrying the
   * mutation.
   */
  base_revision?: string;

  /**
   * ID of the last conditional allowlist update saved on this browser.
   */
  mutation_id?: string;
}

/**
 * Network bandwidth limits for a browser, in megabits per second. A limit can only
 * be lowered from the default of 300; set 300 to return to the default. Omit a
 * field to leave that direction unchanged.
 */
export interface BrowserBandwidth {
  /**
   * Download limit (internet to browser) in megabits per second.
   */
  download_mbps?: number;

  /**
   * Upload limit (browser to internet) in megabits per second.
   */
  upload_mbps?: number;
}

/**
 * Automatic CAPTCHA solving configuration. Deprecated alias of
 * BrowserChallengeHandling.
 */
export interface BrowserCaptchaSolver {
  /**
   * Whether the browser automatically solves CAPTCHAs.
   */
  enabled: boolean;
}

/**
 * Automatic challenge handling configuration, including CAPTCHA solving.
 */
export interface BrowserChallengeHandling {
  /**
   * Whether the browser automatically handles challenges such as CAPTCHAs.
   */
  enabled: boolean;
}

export interface BrowserCost {
  /**
   * Pending means the billing checkpoint or rate calculation is not ready;
   * unavailable means the session cannot currently be priced safely.
   */
  status: 'provisional' | 'pending' | 'unavailable';

  /**
   * Time of the live uptime read or durable billing checkpoint. A running or
   * recently deleted session may accrue additional usage.
   */
  as_of?: string;

  /**
   * Gross provisional USD browser-meter cost before credits, subscriptions, tax, and
   * adjustments. Present only with provisional status, including zero for a
   * completed zero-uptime session. Not an invoice total.
   */
  estimated_usage_spend_usd?: string;
}

/**
 * Overrides for browser attributes presented to websites.
 */
export interface BrowserFingerprint {
  /**
   * Operating system the browser reports to websites.
   */
  os: 'linux' | 'macos';
}

export interface BrowserLocation {
  /**
   * Effective canonical BCP 47 formatting locale selected for the browser session.
   */
  locale: string;

  /**
   * Source of the selected timezone or locale. `override` is set on the session,
   * `proxy` comes from the proxy's configured geography, and `default` comes from
   * the browser region.
   */
  locale_source: BrowserLocationSource;

  /**
   * Effective IANA timezone selected for the browser session.
   */
  timezone: string;

  /**
   * Source of the selected timezone or locale. `override` is set on the session,
   * `proxy` comes from the proxy's configured geography, and `default` comes from
   * the browser region.
   */
  timezone_source: BrowserLocationSource;
}

export interface BrowserLocationRequest {
  /**
   * Supported canonical BCP 47 locale override for this session.
   */
  locale?: string;

  /**
   * IANA timezone override for this session.
   */
  timezone?: string;
}

/**
 * Source of the selected timezone or locale. `override` is set on the session,
 * `proxy` comes from the proxy's configured geography, and `default` comes from
 * the browser region.
 */
export type BrowserLocationSource = 'override' | 'proxy' | 'default';

/**
 * Omit a field to keep its override, set a string to replace it, or set `null` to
 * clear it and use the session's proxy-derived value if available, otherwise the
 * browser region default.
 */
export interface BrowserLocationUpdateRequest {
  /**
   * Supported canonical BCP 47 locale override for this session.
   */
  locale?: string | null;

  /**
   * IANA timezone override for this session.
   */
  timezone?: string | null;
}

/**
 * Memory allocated to the browser session.
 */
export type BrowserMemory = '1GiB' | '2GiB' | '4GiB' | '6GiB' | '8GiB' | '12GiB' | '16GiB';

/**
 * Memory requested for a non-GPU browser. Headless browsers support 1GiB
 * (default), 2GiB, or 4GiB; headful browsers support 8GiB (default) or 16GiB.
 */
export type BrowserMemoryRequest = '1GiB' | '2GiB' | '4GiB' | '8GiB' | '16GiB';

/**
 * Network configuration for a browser session or browser pool.
 */
export interface BrowserNetworkConfig {
  /**
   * Egress allowlist for a browser session: the only destinations the browser may
   * reach through Kernel-managed egress. Any other destination is refused with a 403
   * whose X-Kernel-Proxy-Error header is network_policy_denied, so pages cannot load
   * or send data to unlisted hosts, including with fetch() and WebSockets. Omit the
   * field for unfiltered egress; an empty list is invalid. The allowlist applies
   * from the browser's first request, and start_url must be allowed by it. Entries
   * are exact hostnames ("example.com"), one leading "_." wildcard that matches
   * subdomains at any depth but not the domain itself ("_.example.com" matches
   * api.example.com, not example.com), public IPv4 addresses ("8.8.8.8"), bracketed
   * public IPv6 addresses ("[2001:4860:4860::8888]"), or public CIDR ranges in
   * canonical form ("8.8.4.0/24", "2001:4860::/32"). IP and CIDR entries only match
   * destinations written as an IP address, never hostnames that resolve into the
   * range. Entries cannot include ports, paths, or schemes, and match every port on
   * their host. Wildcards over a public suffix ("_.com", "_.github.io") and private
   * or reserved IP ranges are rejected, as are entries that overlap private_hosts.
   * Enforced at Kernel's egress proxy only: destinations in private_hosts, and
   * processes in the browser VM that do not use the browser's proxy, are not
   * filtered, and Kernel's own control traffic is always allowed. Can be replaced or
   * removed while the session runs with PATCH /browsers/{id_or_name}, but not added
   * to a browser created without one. Supported on browser pools and their leased
   * browsers. Per-lease changes are reset to the pool's allowlist on release. If a
   * lessee removes the allowlist and the pool still requires one, the browser is
   * replaced on release rather than given an allowlist again. Requires proxy v3.
   */
  allowed_hosts?: Array<string>;

  /**
   * Concurrency metadata for a browser's saved allowlist configuration. Browser
   * pools omit it. This remains present after removal so an uncertain removal can be
   * retried. It does not prove proxy or VM application completed. Do not include it
   * in creation or pool updates.
   */
  allowlist_state?: BrowserAllowlistState;

  /**
   * Destinations the browser reaches directly through the session's own network
   * instead of through Kernel-managed egress — for private hosts reachable over a
   * VPN or tunnel the session has joined (e.g. a Tailscale tailnet). By default,
   * private IP ranges already route directly: RFC1918 (10.0.0.0/8, 172.16.0.0/12,
   * 192.168.0.0/16), CGNAT/Tailscale (100.64.0.0/10), and IPv6 ULA (fc00::/7). An
   * explicitly supplied list replaces those defaults with exactly the entries given,
   * and an empty list ([]) disables them so all traffic uses Kernel-managed egress;
   * omit private_hosts to keep the defaults. Entries are hostname patterns
   * ("_.example.ts.net", "preview.internal") or IP/CIDR literals ("100.64.0.0/10",
   * "10.1.30.63"). IP and CIDR entries only match URLs written with a literal IP
   * address; they never match hostnames that resolve into the range, so private DNS
   * names need a hostname entry even when they resolve inside the default ranges.
   * CIDRs must be in canonical masked form (host bits zero), and only the private
   * ranges listed above are accepted; public, loopback, link-local, and unspecified
   * ranges are rejected. Exact IPv6 addresses must be bracketed ("[fd00::1]"); IPv6
   * CIDR ranges are unbracketed ("fd00::/8"). Wildcards are limited to one leading
   * "_." over a suffix with at least two labels that is not a public suffix (so
   * "_.co.uk" or "_.ts.net" are rejected, while "\*.example.ts.net" is accepted).
   * Hostname and IP entries may carry a port; CIDR ranges may not. Hostname entries
   * are not resolved during validation, so callers must ensure they identify private
   * destinations. Not related to a proxy's bypass_hosts, which selects between
   * upstream-proxy and Kernel-managed direct egress and cannot reach into a VPN.
   */
  private_hosts?: Array<string>;

  /**
   * Per-destination proxy routes for a browser session. A destination hostname is
   * matched against every route's hosts, regardless of port; route order does not
   * matter. An exact hostname beats a wildcard, and a longer wildcard suffix beats a
   * shorter one (for a.b.example.com: "a.b.example.com" > "_.b.example.com" >
   * "_.example.com"). A host pattern may appear in only one route. "\*.example.com"
   * matches subdomains only, not example.com. A matched request selects the route's
   * proxy instead of the session's top-level proxy (including mode: direct); the
   * route proxy's own bypass_hosts still apply. If the route proxy becomes
   * unavailable, matched requests fail closed without falling back. Requests that
   * match no route use the session's default egress from the top-level proxy field
   * (or the browser default when proxy is omitted: stealth proxy or direct egress).
   * Routes apply from the start of the session, including to start_url and other
   * traffic during browser setup. Setting routes requires proxy v3. Browser pools
   * also support these routes.
   */
  proxy_routes?: Array<BrowserNetworkConfig.ProxyRoute>;
}

export namespace BrowserNetworkConfig {
  export interface ProxyRoute {
    /**
     * Exact hostnames or leading \*. wildcard patterns (subdomains only); patterns
     * cannot include ports, and matching ignores the destination port. Hosts not
     * matched by any route use the session's top-level proxy (or the browser default
     * when proxy is omitted).
     */
    hosts: Array<string>;

    /**
     * Select an active non-direct proxy by ID or name. Responses always use ID.
     */
    proxy: ProxyRoute.Proxy;
  }

  export namespace ProxyRoute {
    /**
     * Select an active non-direct proxy by ID or name. Responses always use ID.
     */
    export interface Proxy {
      id?: string;

      name?: string;
    }
  }
}

/**
 * Network configuration changes for a running browser session. Other network
 * settings can only be set at creation.
 */
export interface BrowserNetworkUpdate {
  /**
   * Replaces the session's egress allowlist, using the same entry rules as
   * network.allowed_hosts on create. Only an allowlist the browser was created with
   * can be changed: a browser created without one can't be given one, and an
   * allowlist removed with null can't be added back. Omit to leave the allowlist
   * unchanged, or set to null to remove it and return to unfiltered egress; an empty
   * list is invalid. The new list applies without restarting the browser: new
   * requests to destinations it no longer allows are refused within a few seconds,
   * and open connections to them are closed within about 30 seconds, or up to 10
   * minutes during a Kernel deploy. Connections to destinations it still allows,
   * such as WebSockets, stay open. A start_url in the same request must be allowed
   * by the updated list, and is loaded only after the list takes effect. Requires a
   * browser created with proxy v3. Supported on leased pooled browsers; the pool's
   * allowlist is restored before reuse, or the browser is destroyed if it cannot be
   * safely restored. If the request fails, retry it: the new list may already apply
   * to some requests.
   */
  allowed_hosts?: Array<string> | null;

  /**
   * The network.allowlist_state.revision from the browser's last saved snapshot.
   * Supply together with mutation_id to opt into conditional allowlist updates. The
   * revision is checked atomically with the configuration write. A stale request
   * returns 409 stale_network without changing the allowlist. A GET alone does not
   * fence an earlier unfinished PATCH.
   */
  expected_allowlist_revision?: string;

  /**
   * A unique ID for this allowlist update, supplied together with
   * expected_allowlist_revision. Reuse both values and the identical allowed_hosts
   * payload when retrying an uncertain update. If it is still the current mutation,
   * the retry finishes proxy and VM application without creating another revision. A
   * superseded mutation returns 409 stale_network. These fields guard only
   * network.allowed_hosts, not other browser update fields.
   */
  mutation_id?: string;
}

/**
 * Operating system of the browser's host.
 */
export type BrowserOs = 'linux' | 'macos';

/**
 * Host platform settings for the browser session.
 */
export interface BrowserPlatform {
  /**
   * Operating system of the browser's host.
   */
  os: BrowserOs;
}

/**
 * Browser pool this session was acquired from, if any.
 */
export interface BrowserPoolRef {
  /**
   * Browser pool ID
   */
  id: string;

  /**
   * Browser pool name, if set
   */
  name?: string;
}

/**
 * Resolved proxy configuration for a browser session. Selected proxies are
 * returned by stable ID.
 */
export interface BrowserProxy {
  /**
   * Selected proxy ID.
   */
  id?: string;

  /**
   * Proxy egress mode. direct forces no proxy. auto uses Kernel's default stealth
   * proxy for browsers with challenge handling enabled, including stealth browsers,
   * or direct egress otherwise. auto is primarily useful on browser update to
   * restore the browser default after selected-proxy egress. default is a deprecated
   * alias of auto: it is still accepted in requests, and responses report auto.
   */
  mode?: BrowserProxyMode;

  /**
   * Selected proxy name.
   */
  name?: string;
}

/**
 * Browser proxy configuration. Provide exactly one of mode, id, or name; an empty
 * object is invalid. Set mode to direct for no proxy. Set mode to auto to use
 * Kernel's default stealth proxy for browsers with challenge handling enabled,
 * including stealth browsers, or direct egress otherwise. Select id or name to use
 * that proxy. The selected proxy must be in the same project as the browser. Names
 * must match exactly one active proxy; use id for stable references. Proxy
 * configuration changes only egress and does not change challenge handling
 * behavior. A browser using mode=direct keeps challenge handling if it was
 * enabled. When proxy is omitted on browser creation, stealth browsers use
 * Kernel's default stealth proxy and other browsers use direct egress. When
 * omitted on update, the current configuration is unchanged.
 */
export interface BrowserProxyConfig {
  /**
   * Proxy ID.
   */
  id?: string;

  /**
   * Proxy egress mode. direct forces no proxy. auto uses Kernel's default stealth
   * proxy for browsers with challenge handling enabled, including stealth browsers,
   * or direct egress otherwise. auto is primarily useful on browser update to
   * restore the browser default after selected-proxy egress. default is a deprecated
   * alias of auto: it is still accepted in requests, and responses report auto.
   */
  mode?: BrowserProxyMode;

  /**
   * Proxy name. Must match exactly one active proxy in the project.
   */
  name?: string;
}

/**
 * Proxy egress mode. direct forces no proxy. auto uses Kernel's default stealth
 * proxy for browsers with challenge handling enabled, including stealth browsers,
 * or direct egress otherwise. auto is primarily useful on browser update to
 * restore the browser default after selected-proxy egress. default is a deprecated
 * alias of auto: it is still accepted in requests, and responses report auto.
 */
export type BrowserProxyMode = 'direct' | 'auto' | 'default';

/**
 * Ordered discriminated union of Browser REPL output items.
 */
export type BrowserReplContent = BrowserReplTextContent | BrowserReplImageContent;

export interface BrowserReplImageContent {
  data_b64: string;

  mime_type: string;

  type: 'image';
}

/**
 * Request to execute code in the persistent Browser REPL.
 */
export interface BrowserReplRequest {
  /**
   * JavaScript evaluated in a persistent Node.js runtime. Top-level bindings persist
   * until the browser VM's API process exits, the REPL is reset, or the REPL is
   * terminated after a crash or timeout. Static top-level imports are unsupported;
   * use dynamic `import()`. Expression values are ignored; emit output with
   * `repl.write(...)`, console methods, or `repl.emitImage(...)`. May be empty only
   * when `reset` is true.
   */
  code: string;

  /**
   * Terminate the current REPL, start a fresh one, and then evaluate code.
   */
  reset?: boolean;

  /**
   * Maximum execution time in seconds. Default is 60.
   */
  timeout_sec?: number;
}

/**
 * Result of Browser REPL code execution.
 */
export interface BrowserReplResult {
  /**
   * CUID2 identifying the exact state-holding REPL process used for this execution.
   * Stable across calls and Chromium reconnects; changes after an API restart,
   * explicit reset, execution timeout, or REPL crash.
   */
  repl_id: string;

  /**
   * Whether the code executed successfully.
   */
  success: boolean;

  /**
   * Optional ordered text/image output produced by the execution.
   */
  content?: Array<BrowserReplContent>;

  /**
   * True if text or image output was dropped or truncated due to response limits.
   */
  content_truncated?: boolean;

  /**
   * Wall-clock execution time in milliseconds.
   */
  duration_ms?: number;

  /**
   * Error message if execution failed.
   */
  error?: string;

  /**
   * True if the REPL identified by `repl_id` was terminated by this request. The
   * next request lazily starts a fresh REPL with a new `repl_id`.
   */
  repl_terminated?: boolean;

  /**
   * Stack trace if execution failed.
   */
  stack?: string;
}

export interface BrowserReplTextContent {
  /**
   * `write` is emitted by `repl.write`; `stdout` and `stderr` are emitted by console
   * methods.
   */
  channel: 'write' | 'stdout' | 'stderr';

  text: string;

  type: 'text';
}

/**
 * Session usage metrics. Present on live GET detail responses when available, and
 * on deleted sessions once usage_status is ready.
 */
export interface BrowserUsage {
  /**
   * Time in milliseconds the session was actively running.
   */
  uptime_ms: number;

  /**
   * Current guest memory usage in bytes for a running browser VM. Omitted for
   * standby or deleted sessions.
   */
  current_memory_bytes?: number;

  /**
   * Peak guest memory usage in bytes observed for the browser session (per lease for
   * pooled sessions; omitted when unavailable, such as sessions that entered standby
   * before deletion).
   */
  peak_memory_bytes?: number;
}

/**
 * Video memory (VRAM) of a GPU browser session. 3GiB sessions have 4 vCPU and 6GiB
 * memory. 6GiB sessions have 8 vCPU and 12GiB memory. 2GiB and 4GiB are deprecated
 * aliases for 3GiB and 6GiB: they are accepted on create and never returned.
 */
export type BrowserVideoMemory = '3GiB' | '6GiB' | '2GiB' | '4GiB';

/**
 * Browser profile metadata.
 */
export interface Profile {
  /**
   * Unique identifier for the profile
   */
  id: string;

  /**
   * Timestamp when the profile was created
   */
  created_at: string;

  /**
   * Timestamp when the profile was last used
   */
  last_used_at?: string;

  /**
   * Optional, easier-to-reference name for the profile
   */
  name?: string | null;

  /**
   * Timestamp when the profile was last updated
   */
  updated_at?: string;
}

/**
 * Destination profile for a snapshot of the running browser. Provide either id or
 * name. An id must identify an existing profile. A name overwrites the matching
 * profile in the browser's project, or creates it when no matching profile exists.
 */
export interface SaveProfileRequest {
  /**
   * Existing profile ID to overwrite.
   */
  id?: string;

  /**
   * Profile name to overwrite or create.
   */
  name?: string;
}

/**
 * User-defined key-value tags.
 */
export type Tags = { [key: string]: string };

/**
 * Reference to a project-scoped vault. Provide exactly one of id or name.
 */
export interface VaultReference {
  id?: string;

  name?: string;
}

export interface BrowserCreateResponse {
  /**
   * @deprecated Deprecated alias of challenge_handling. Always reports the same
   * value.
   */
  captcha_solver: BrowserCaptchaSolver;

  /**
   * Websocket URL for Chrome DevTools Protocol connections to the browser session
   */
  cdp_ws_url: string;

  /**
   * When the browser session was created.
   */
  created_at: string;

  /**
   * Whether the browser session is running in headless mode.
   */
  headless: boolean;

  /**
   * Memory allocated to the browser session.
   */
  memory: BrowserMemory;

  /**
   * Geographic region of the browser session. Fixed once the session is created.
   */
  region: 'us-east' | 'us-west' | 'eu-west' | 'ap-southeast';

  /**
   * Unique identifier for the browser session
   */
  session_id: string;

  /**
   * @deprecated Whether the browser session has challenge handling enabled, in which
   * case proxy.mode=auto uses Kernel's default stealth proxy. A browser created with
   * only challenge_handling reports true with proxy.mode=direct. Deprecated in favor
   * of challenge_handling and proxy.
   */
  stealth: boolean;

  /**
   * The number of seconds of inactivity before the browser session is terminated.
   */
  timeout_seconds: number;

  /**
   * Websocket URL for WebDriver BiDi connections to the browser session
   */
  webdriver_ws_url: string;

  /**
   * Metro-API HTTP base URL for this browser session.
   */
  base_url?: string;

  /**
   * Remote URL for live viewing the browser session. Only available for non-headless
   * browsers.
   */
  browser_live_view_url?: string;

  /**
   * Automatic challenge handling configuration, including CAPTCHA solving.
   */
  challenge_handling?: BrowserChallengeHandling;

  /**
   * Custom Chrome enterprise policy overrides that were applied to this browser
   * session, if any. Echoed back for verification. Keys are Chrome enterprise policy
   * names.
   */
  chrome_policy?: { [key: string]: unknown };

  /**
   * Provisional browser-session usage cost. Present only on GET detail responses
   * requested with include_cost=true; omitted otherwise and from list and other
   * browser responses.
   */
  cost?: BrowserCost;

  /**
   * When the browser session was soft-deleted. Only present for deleted sessions.
   */
  deleted_at?: string;

  /**
   * Fingerprint applied to this browser session. Omitted when the session was
   * created without one.
   */
  fingerprint?: BrowserFingerprint;

  /**
   * Whether GPU acceleration is enabled for the browser session (only supported for
   * headful sessions).
   */
  gpu?: boolean;

  /**
   * Whether the browser session is running in kiosk mode.
   */
  kiosk_mode?: boolean;

  /**
   * When the pooled browser session was last leased. Only present for leased pooled
   * sessions.
   */
  leased_at?: string;

  /**
   * Effective browser timezone and locale with per-field provenance.
   */
  location?: BrowserLocation;

  /**
   * Human-readable name of the browser session, if one was set at creation.
   */
  name?: string;

  /**
   * Network configuration the session was created with, if any. Omitted when the
   * session has no network configuration.
   */
  network?: BrowserNetworkConfig;

  /**
   * Host platform for the browser session. Absent means linux.
   */
  platform?: BrowserPlatform;

  /**
   * Browser pool this session was acquired from, if any.
   */
  pool?: BrowserPoolRef;

  /**
   * Browser profile metadata.
   */
  profile?: Profile;

  /**
   * Whether changes made during this browser session are saved back to its profile
   * when the session ends. Omitted when no profile is attached.
   */
  profile_save_changes?: boolean;

  /**
   * Resolved proxy configuration for this browser session.
   */
  proxy?: BrowserProxy;

  /**
   * @deprecated ID of the proxy associated with this browser session, if any.
   * Deprecated in favor of proxy.
   */
  proxy_id?: string;

  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  replay?: BrowserCreateResponse.Replay;

  /**
   * Seconds the browser waits after its last connection closes before entering
   * standby. Omitted when the browser uses the platform default.
   */
  standby_idle_timeout_seconds?: number;

  /**
   * URL the session was most recently asked to navigate to, if any. Recorded for
   * debugging. Navigation is fire-and-forget — the URL is dispatched to the browser
   * without waiting for it to load, and any errors (DNS failure, bad status,
   * timeout) are silently dropped. Captures what was requested, not what the browser
   * actually loaded.
   */
  start_url?: string;

  /**
   * User-defined key-value tags that were set on this browser session, if any.
   * Echoed back when present.
   */
  tags?: Tags;

  /**
   * Active telemetry configuration for the session, if any.
   */
  telemetry?: TelemetryAPI.BrowserTelemetryConfig | null;

  /**
   * Session usage metrics. Present on live GET detail responses when available, and
   * on deleted sessions once usage_status is ready.
   */
  usage?: BrowserUsage;

  /**
   * Whether final usage billing is still pending or complete. Only present for
   * deleted sessions.
   */
  usage_status?: 'pending' | 'ready';

  /**
   * Vaults linked when the browser session was created.
   */
  vaults?: Array<VaultReference>;

  /**
   * Video memory (VRAM) of the GPU browser session. Only present when gpu is true.
   */
  video_memory?: BrowserVideoMemory;

  /**
   * Initial browser window size in pixels with optional refresh rate.
   *
   * For Linux browsers: If omitted, image defaults apply (1920x1080@25). For GPU
   * images, the default is 1920x1080@60. Arbitrary viewport dimensions and refresh
   * rates are accepted. Known-good presets include: 2560x1440@10, 1920x1080@25,
   * 1920x1200@25, 1440x900@25, 1280x800@60, 1024x768@60, 1200x800@60, 768x1024@60,
   * 390x844@60. For GPU images, recommended presets use one of these resolutions
   * with refresh rates 60, 30, 25, or 10: 800x600, 960x720, 1024x576, 1024x768,
   * 1152x648, 1200x800, 1280x720, 1368x768, 1440x900, 1600x900, 1920x1080,
   * 1920x1200, 390x844, 360x250, 768x1024, 800x1600. Viewports outside this list may
   * exhibit unstable live view or recording behavior. If refresh_rate is not
   * provided, it will be automatically determined based on the resolution (higher
   * resolutions use lower refresh rates to keep bandwidth reasonable).
   *
   * macOS browsers do not accept arbitrary dimensions or refresh rates. The virtual
   * display supports only these sizes at 60 Hz: 800x520, 800x600, 1024x666,
   * 1024x768, 1280x832, 1280x960, 1344x872, 1344x1008, 1512x982, 1600x1040,
   * 1600x1200, 1920x1246, 2048x1330, 3024x1964. If refresh_rate is omitted, it
   * defaults to 60 Hz on both create and update.
   */
  viewport?: Shared.BrowserViewport;
}

export namespace BrowserCreateResponse {
  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  export interface Replay {
    /**
     * Unique identifier for the replay recording.
     */
    replay_id: string;

    /**
     * Timestamp when replay finished
     */
    finished_at?: string | null;

    /**
     * URL for viewing the replay recording.
     */
    replay_view_url?: string;

    /**
     * Timestamp when replay started
     */
    started_at?: string | null;
  }
}

export interface BrowserRetrieveResponse {
  /**
   * @deprecated Deprecated alias of challenge_handling. Always reports the same
   * value.
   */
  captcha_solver: BrowserCaptchaSolver;

  /**
   * Websocket URL for Chrome DevTools Protocol connections to the browser session
   */
  cdp_ws_url: string;

  /**
   * When the browser session was created.
   */
  created_at: string;

  /**
   * Whether the browser session is running in headless mode.
   */
  headless: boolean;

  /**
   * Memory allocated to the browser session.
   */
  memory: BrowserMemory;

  /**
   * Geographic region of the browser session. Fixed once the session is created.
   */
  region: 'us-east' | 'us-west' | 'eu-west' | 'ap-southeast';

  /**
   * Unique identifier for the browser session
   */
  session_id: string;

  /**
   * @deprecated Whether the browser session has challenge handling enabled, in which
   * case proxy.mode=auto uses Kernel's default stealth proxy. A browser created with
   * only challenge_handling reports true with proxy.mode=direct. Deprecated in favor
   * of challenge_handling and proxy.
   */
  stealth: boolean;

  /**
   * The number of seconds of inactivity before the browser session is terminated.
   */
  timeout_seconds: number;

  /**
   * Websocket URL for WebDriver BiDi connections to the browser session
   */
  webdriver_ws_url: string;

  /**
   * Metro-API HTTP base URL for this browser session.
   */
  base_url?: string;

  /**
   * Remote URL for live viewing the browser session. Only available for non-headless
   * browsers.
   */
  browser_live_view_url?: string;

  /**
   * Automatic challenge handling configuration, including CAPTCHA solving.
   */
  challenge_handling?: BrowserChallengeHandling;

  /**
   * Custom Chrome enterprise policy overrides that were applied to this browser
   * session, if any. Echoed back for verification. Keys are Chrome enterprise policy
   * names.
   */
  chrome_policy?: { [key: string]: unknown };

  /**
   * Provisional browser-session usage cost. Present only on GET detail responses
   * requested with include_cost=true; omitted otherwise and from list and other
   * browser responses.
   */
  cost?: BrowserCost;

  /**
   * When the browser session was soft-deleted. Only present for deleted sessions.
   */
  deleted_at?: string;

  /**
   * Fingerprint applied to this browser session. Omitted when the session was
   * created without one.
   */
  fingerprint?: BrowserFingerprint;

  /**
   * Whether GPU acceleration is enabled for the browser session (only supported for
   * headful sessions).
   */
  gpu?: boolean;

  /**
   * Whether the browser session is running in kiosk mode.
   */
  kiosk_mode?: boolean;

  /**
   * When the pooled browser session was last leased. Only present for leased pooled
   * sessions.
   */
  leased_at?: string;

  /**
   * Effective browser timezone and locale with per-field provenance.
   */
  location?: BrowserLocation;

  /**
   * Human-readable name of the browser session, if one was set at creation.
   */
  name?: string;

  /**
   * Network configuration the session was created with, if any. Omitted when the
   * session has no network configuration.
   */
  network?: BrowserNetworkConfig;

  /**
   * Host platform for the browser session. Absent means linux.
   */
  platform?: BrowserPlatform;

  /**
   * Browser pool this session was acquired from, if any.
   */
  pool?: BrowserPoolRef;

  /**
   * Browser profile metadata.
   */
  profile?: Profile;

  /**
   * Whether changes made during this browser session are saved back to its profile
   * when the session ends. Omitted when no profile is attached.
   */
  profile_save_changes?: boolean;

  /**
   * Resolved proxy configuration for this browser session.
   */
  proxy?: BrowserProxy;

  /**
   * @deprecated ID of the proxy associated with this browser session, if any.
   * Deprecated in favor of proxy.
   */
  proxy_id?: string;

  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  replay?: BrowserRetrieveResponse.Replay;

  /**
   * Seconds the browser waits after its last connection closes before entering
   * standby. Omitted when the browser uses the platform default.
   */
  standby_idle_timeout_seconds?: number;

  /**
   * URL the session was most recently asked to navigate to, if any. Recorded for
   * debugging. Navigation is fire-and-forget — the URL is dispatched to the browser
   * without waiting for it to load, and any errors (DNS failure, bad status,
   * timeout) are silently dropped. Captures what was requested, not what the browser
   * actually loaded.
   */
  start_url?: string;

  /**
   * User-defined key-value tags that were set on this browser session, if any.
   * Echoed back when present.
   */
  tags?: Tags;

  /**
   * Active telemetry configuration for the session, if any.
   */
  telemetry?: TelemetryAPI.BrowserTelemetryConfig | null;

  /**
   * Session usage metrics. Present on live GET detail responses when available, and
   * on deleted sessions once usage_status is ready.
   */
  usage?: BrowserUsage;

  /**
   * Whether final usage billing is still pending or complete. Only present for
   * deleted sessions.
   */
  usage_status?: 'pending' | 'ready';

  /**
   * Vaults linked when the browser session was created.
   */
  vaults?: Array<VaultReference>;

  /**
   * Video memory (VRAM) of the GPU browser session. Only present when gpu is true.
   */
  video_memory?: BrowserVideoMemory;

  /**
   * Initial browser window size in pixels with optional refresh rate.
   *
   * For Linux browsers: If omitted, image defaults apply (1920x1080@25). For GPU
   * images, the default is 1920x1080@60. Arbitrary viewport dimensions and refresh
   * rates are accepted. Known-good presets include: 2560x1440@10, 1920x1080@25,
   * 1920x1200@25, 1440x900@25, 1280x800@60, 1024x768@60, 1200x800@60, 768x1024@60,
   * 390x844@60. For GPU images, recommended presets use one of these resolutions
   * with refresh rates 60, 30, 25, or 10: 800x600, 960x720, 1024x576, 1024x768,
   * 1152x648, 1200x800, 1280x720, 1368x768, 1440x900, 1600x900, 1920x1080,
   * 1920x1200, 390x844, 360x250, 768x1024, 800x1600. Viewports outside this list may
   * exhibit unstable live view or recording behavior. If refresh_rate is not
   * provided, it will be automatically determined based on the resolution (higher
   * resolutions use lower refresh rates to keep bandwidth reasonable).
   *
   * macOS browsers do not accept arbitrary dimensions or refresh rates. The virtual
   * display supports only these sizes at 60 Hz: 800x520, 800x600, 1024x666,
   * 1024x768, 1280x832, 1280x960, 1344x872, 1344x1008, 1512x982, 1600x1040,
   * 1600x1200, 1920x1246, 2048x1330, 3024x1964. If refresh_rate is omitted, it
   * defaults to 60 Hz on both create and update.
   */
  viewport?: Shared.BrowserViewport;
}

export namespace BrowserRetrieveResponse {
  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  export interface Replay {
    /**
     * Unique identifier for the replay recording.
     */
    replay_id: string;

    /**
     * Timestamp when replay finished
     */
    finished_at?: string | null;

    /**
     * URL for viewing the replay recording.
     */
    replay_view_url?: string;

    /**
     * Timestamp when replay started
     */
    started_at?: string | null;
  }
}

export interface BrowserUpdateResponse {
  /**
   * @deprecated Deprecated alias of challenge_handling. Always reports the same
   * value.
   */
  captcha_solver: BrowserCaptchaSolver;

  /**
   * Websocket URL for Chrome DevTools Protocol connections to the browser session
   */
  cdp_ws_url: string;

  /**
   * When the browser session was created.
   */
  created_at: string;

  /**
   * Whether the browser session is running in headless mode.
   */
  headless: boolean;

  /**
   * Memory allocated to the browser session.
   */
  memory: BrowserMemory;

  /**
   * Geographic region of the browser session. Fixed once the session is created.
   */
  region: 'us-east' | 'us-west' | 'eu-west' | 'ap-southeast';

  /**
   * Unique identifier for the browser session
   */
  session_id: string;

  /**
   * @deprecated Whether the browser session has challenge handling enabled, in which
   * case proxy.mode=auto uses Kernel's default stealth proxy. A browser created with
   * only challenge_handling reports true with proxy.mode=direct. Deprecated in favor
   * of challenge_handling and proxy.
   */
  stealth: boolean;

  /**
   * The number of seconds of inactivity before the browser session is terminated.
   */
  timeout_seconds: number;

  /**
   * Websocket URL for WebDriver BiDi connections to the browser session
   */
  webdriver_ws_url: string;

  /**
   * Metro-API HTTP base URL for this browser session.
   */
  base_url?: string;

  /**
   * Remote URL for live viewing the browser session. Only available for non-headless
   * browsers.
   */
  browser_live_view_url?: string;

  /**
   * Automatic challenge handling configuration, including CAPTCHA solving.
   */
  challenge_handling?: BrowserChallengeHandling;

  /**
   * Custom Chrome enterprise policy overrides that were applied to this browser
   * session, if any. Echoed back for verification. Keys are Chrome enterprise policy
   * names.
   */
  chrome_policy?: { [key: string]: unknown };

  /**
   * Provisional browser-session usage cost. Present only on GET detail responses
   * requested with include_cost=true; omitted otherwise and from list and other
   * browser responses.
   */
  cost?: BrowserCost;

  /**
   * When the browser session was soft-deleted. Only present for deleted sessions.
   */
  deleted_at?: string;

  /**
   * Fingerprint applied to this browser session. Omitted when the session was
   * created without one.
   */
  fingerprint?: BrowserFingerprint;

  /**
   * Whether GPU acceleration is enabled for the browser session (only supported for
   * headful sessions).
   */
  gpu?: boolean;

  /**
   * Whether the browser session is running in kiosk mode.
   */
  kiosk_mode?: boolean;

  /**
   * When the pooled browser session was last leased. Only present for leased pooled
   * sessions.
   */
  leased_at?: string;

  /**
   * Effective browser timezone and locale with per-field provenance.
   */
  location?: BrowserLocation;

  /**
   * Human-readable name of the browser session, if one was set at creation.
   */
  name?: string;

  /**
   * Network configuration the session was created with, if any. Omitted when the
   * session has no network configuration.
   */
  network?: BrowserNetworkConfig;

  /**
   * Host platform for the browser session. Absent means linux.
   */
  platform?: BrowserPlatform;

  /**
   * Browser pool this session was acquired from, if any.
   */
  pool?: BrowserPoolRef;

  /**
   * Browser profile metadata.
   */
  profile?: Profile;

  /**
   * Whether changes made during this browser session are saved back to its profile
   * when the session ends. Omitted when no profile is attached.
   */
  profile_save_changes?: boolean;

  /**
   * Resolved proxy configuration for this browser session.
   */
  proxy?: BrowserProxy;

  /**
   * @deprecated ID of the proxy associated with this browser session, if any.
   * Deprecated in favor of proxy.
   */
  proxy_id?: string;

  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  replay?: BrowserUpdateResponse.Replay;

  /**
   * Seconds the browser waits after its last connection closes before entering
   * standby. Omitted when the browser uses the platform default.
   */
  standby_idle_timeout_seconds?: number;

  /**
   * URL the session was most recently asked to navigate to, if any. Recorded for
   * debugging. Navigation is fire-and-forget — the URL is dispatched to the browser
   * without waiting for it to load, and any errors (DNS failure, bad status,
   * timeout) are silently dropped. Captures what was requested, not what the browser
   * actually loaded.
   */
  start_url?: string;

  /**
   * User-defined key-value tags that were set on this browser session, if any.
   * Echoed back when present.
   */
  tags?: Tags;

  /**
   * Active telemetry configuration for the session, if any.
   */
  telemetry?: TelemetryAPI.BrowserTelemetryConfig | null;

  /**
   * Session usage metrics. Present on live GET detail responses when available, and
   * on deleted sessions once usage_status is ready.
   */
  usage?: BrowserUsage;

  /**
   * Whether final usage billing is still pending or complete. Only present for
   * deleted sessions.
   */
  usage_status?: 'pending' | 'ready';

  /**
   * Vaults linked when the browser session was created.
   */
  vaults?: Array<VaultReference>;

  /**
   * Video memory (VRAM) of the GPU browser session. Only present when gpu is true.
   */
  video_memory?: BrowserVideoMemory;

  /**
   * Initial browser window size in pixels with optional refresh rate.
   *
   * For Linux browsers: If omitted, image defaults apply (1920x1080@25). For GPU
   * images, the default is 1920x1080@60. Arbitrary viewport dimensions and refresh
   * rates are accepted. Known-good presets include: 2560x1440@10, 1920x1080@25,
   * 1920x1200@25, 1440x900@25, 1280x800@60, 1024x768@60, 1200x800@60, 768x1024@60,
   * 390x844@60. For GPU images, recommended presets use one of these resolutions
   * with refresh rates 60, 30, 25, or 10: 800x600, 960x720, 1024x576, 1024x768,
   * 1152x648, 1200x800, 1280x720, 1368x768, 1440x900, 1600x900, 1920x1080,
   * 1920x1200, 390x844, 360x250, 768x1024, 800x1600. Viewports outside this list may
   * exhibit unstable live view or recording behavior. If refresh_rate is not
   * provided, it will be automatically determined based on the resolution (higher
   * resolutions use lower refresh rates to keep bandwidth reasonable).
   *
   * macOS browsers do not accept arbitrary dimensions or refresh rates. The virtual
   * display supports only these sizes at 60 Hz: 800x520, 800x600, 1024x666,
   * 1024x768, 1280x832, 1280x960, 1344x872, 1344x1008, 1512x982, 1600x1040,
   * 1600x1200, 1920x1246, 2048x1330, 3024x1964. If refresh_rate is omitted, it
   * defaults to 60 Hz on both create and update.
   */
  viewport?: Shared.BrowserViewport;
}

export namespace BrowserUpdateResponse {
  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  export interface Replay {
    /**
     * Unique identifier for the replay recording.
     */
    replay_id: string;

    /**
     * Timestamp when replay finished
     */
    finished_at?: string | null;

    /**
     * URL for viewing the replay recording.
     */
    replay_view_url?: string;

    /**
     * Timestamp when replay started
     */
    started_at?: string | null;
  }
}

export interface BrowserListResponse {
  /**
   * @deprecated Deprecated alias of challenge_handling. Always reports the same
   * value.
   */
  captcha_solver: BrowserCaptchaSolver;

  /**
   * Websocket URL for Chrome DevTools Protocol connections to the browser session
   */
  cdp_ws_url: string;

  /**
   * When the browser session was created.
   */
  created_at: string;

  /**
   * Whether the browser session is running in headless mode.
   */
  headless: boolean;

  /**
   * Memory allocated to the browser session.
   */
  memory: BrowserMemory;

  /**
   * Geographic region of the browser session. Fixed once the session is created.
   */
  region: 'us-east' | 'us-west' | 'eu-west' | 'ap-southeast';

  /**
   * Unique identifier for the browser session
   */
  session_id: string;

  /**
   * @deprecated Whether the browser session has challenge handling enabled, in which
   * case proxy.mode=auto uses Kernel's default stealth proxy. A browser created with
   * only challenge_handling reports true with proxy.mode=direct. Deprecated in favor
   * of challenge_handling and proxy.
   */
  stealth: boolean;

  /**
   * The number of seconds of inactivity before the browser session is terminated.
   */
  timeout_seconds: number;

  /**
   * Websocket URL for WebDriver BiDi connections to the browser session
   */
  webdriver_ws_url: string;

  /**
   * Metro-API HTTP base URL for this browser session.
   */
  base_url?: string;

  /**
   * Remote URL for live viewing the browser session. Only available for non-headless
   * browsers.
   */
  browser_live_view_url?: string;

  /**
   * Automatic challenge handling configuration, including CAPTCHA solving.
   */
  challenge_handling?: BrowserChallengeHandling;

  /**
   * Custom Chrome enterprise policy overrides that were applied to this browser
   * session, if any. Echoed back for verification. Keys are Chrome enterprise policy
   * names.
   */
  chrome_policy?: { [key: string]: unknown };

  /**
   * Provisional browser-session usage cost. Present only on GET detail responses
   * requested with include_cost=true; omitted otherwise and from list and other
   * browser responses.
   */
  cost?: BrowserCost;

  /**
   * When the browser session was soft-deleted. Only present for deleted sessions.
   */
  deleted_at?: string;

  /**
   * Fingerprint applied to this browser session. Omitted when the session was
   * created without one.
   */
  fingerprint?: BrowserFingerprint;

  /**
   * Whether GPU acceleration is enabled for the browser session (only supported for
   * headful sessions).
   */
  gpu?: boolean;

  /**
   * Whether the browser session is running in kiosk mode.
   */
  kiosk_mode?: boolean;

  /**
   * When the pooled browser session was last leased. Only present for leased pooled
   * sessions.
   */
  leased_at?: string;

  /**
   * Effective browser timezone and locale with per-field provenance.
   */
  location?: BrowserLocation;

  /**
   * Human-readable name of the browser session, if one was set at creation.
   */
  name?: string;

  /**
   * Network configuration the session was created with, if any. Omitted when the
   * session has no network configuration.
   */
  network?: BrowserNetworkConfig;

  /**
   * Host platform for the browser session. Absent means linux.
   */
  platform?: BrowserPlatform;

  /**
   * Browser pool this session was acquired from, if any.
   */
  pool?: BrowserPoolRef;

  /**
   * Browser profile metadata.
   */
  profile?: Profile;

  /**
   * Whether changes made during this browser session are saved back to its profile
   * when the session ends. Omitted when no profile is attached.
   */
  profile_save_changes?: boolean;

  /**
   * Resolved proxy configuration for this browser session.
   */
  proxy?: BrowserProxy;

  /**
   * @deprecated ID of the proxy associated with this browser session, if any.
   * Deprecated in favor of proxy.
   */
  proxy_id?: string;

  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  replay?: BrowserListResponse.Replay;

  /**
   * Seconds the browser waits after its last connection closes before entering
   * standby. Omitted when the browser uses the platform default.
   */
  standby_idle_timeout_seconds?: number;

  /**
   * URL the session was most recently asked to navigate to, if any. Recorded for
   * debugging. Navigation is fire-and-forget — the URL is dispatched to the browser
   * without waiting for it to load, and any errors (DNS failure, bad status,
   * timeout) are silently dropped. Captures what was requested, not what the browser
   * actually loaded.
   */
  start_url?: string;

  /**
   * User-defined key-value tags that were set on this browser session, if any.
   * Echoed back when present.
   */
  tags?: Tags;

  /**
   * Active telemetry configuration for the session, if any.
   */
  telemetry?: TelemetryAPI.BrowserTelemetryConfig | null;

  /**
   * Session usage metrics. Present on live GET detail responses when available, and
   * on deleted sessions once usage_status is ready.
   */
  usage?: BrowserUsage;

  /**
   * Whether final usage billing is still pending or complete. Only present for
   * deleted sessions.
   */
  usage_status?: 'pending' | 'ready';

  /**
   * Vaults linked when the browser session was created.
   */
  vaults?: Array<VaultReference>;

  /**
   * Video memory (VRAM) of the GPU browser session. Only present when gpu is true.
   */
  video_memory?: BrowserVideoMemory;

  /**
   * Initial browser window size in pixels with optional refresh rate.
   *
   * For Linux browsers: If omitted, image defaults apply (1920x1080@25). For GPU
   * images, the default is 1920x1080@60. Arbitrary viewport dimensions and refresh
   * rates are accepted. Known-good presets include: 2560x1440@10, 1920x1080@25,
   * 1920x1200@25, 1440x900@25, 1280x800@60, 1024x768@60, 1200x800@60, 768x1024@60,
   * 390x844@60. For GPU images, recommended presets use one of these resolutions
   * with refresh rates 60, 30, 25, or 10: 800x600, 960x720, 1024x576, 1024x768,
   * 1152x648, 1200x800, 1280x720, 1368x768, 1440x900, 1600x900, 1920x1080,
   * 1920x1200, 390x844, 360x250, 768x1024, 800x1600. Viewports outside this list may
   * exhibit unstable live view or recording behavior. If refresh_rate is not
   * provided, it will be automatically determined based on the resolution (higher
   * resolutions use lower refresh rates to keep bandwidth reasonable).
   *
   * macOS browsers do not accept arbitrary dimensions or refresh rates. The virtual
   * display supports only these sizes at 60 Hz: 800x520, 800x600, 1024x666,
   * 1024x768, 1280x832, 1280x960, 1344x872, 1344x1008, 1512x982, 1600x1040,
   * 1600x1200, 1920x1246, 2048x1330, 3024x1964. If refresh_rate is omitted, it
   * defaults to 60 Hz on both create and update.
   */
  viewport?: Shared.BrowserViewport;
}

export namespace BrowserListResponse {
  /**
   * Replay recording started by `start_replay` when this browser was created or
   * acquired. Omitted otherwise; list replays with
   * `GET /browsers/{id_or_name}/replays`.
   */
  export interface Replay {
    /**
     * Unique identifier for the replay recording.
     */
    replay_id: string;

    /**
     * Timestamp when replay finished
     */
    finished_at?: string | null;

    /**
     * URL for viewing the replay recording.
     */
    replay_view_url?: string;

    /**
     * Timestamp when replay started
     */
    started_at?: string | null;
  }
}

/**
 * Structured response from the browser curl request.
 */
export interface BrowserCurlResponse {
  /**
   * Response body (UTF-8 string or base64 depending on request).
   */
  body: string;

  /**
   * Total request duration in milliseconds.
   */
  duration_ms: number;

  /**
   * Response headers (multi-value).
   */
  headers: { [key: string]: Array<string> };

  /**
   * HTTP status code from target.
   */
  status: number;
}

export interface BrowserCreateParams {
  /**
   * Lower the browser's network bandwidth limits. Omit to use the default limits.
   * Can be changed later with PATCH /browsers/{id_or_name}. Not supported on macOS
   * browsers. The limits are not returned in browser responses.
   */
  bandwidth?: BrowserBandwidth;

  /**
   * Deprecated alias of challenge_handling. Cannot be combined with a different
   * challenge_handling value.
   */
  captcha_solver?: BrowserCaptchaSolver;

  /**
   * Automatic challenge handling, including CAPTCHA solving. Disabled by default.
   * Enabling it does not select a proxy: when proxy is omitted, the browser uses
   * direct egress unless stealth=true.
   */
  challenge_handling?: BrowserChallengeHandling;

  /**
   * Custom Chrome enterprise policy overrides applied to this browser session. Keys
   * are Chrome enterprise policy names; values must match their expected types.
   * Blocked: kernel-managed policies (extensions, proxy, CDP/automation). See
   * https://chromeenterprise.google/policies/
   */
  chrome_policy?: { [key: string]: unknown };

  /**
   * List of browser extensions to load into the session. Provide each by id or name.
   */
  extensions?: Array<Shared.BrowserExtension>;

  /**
   * Closed beta: contact Kernel to enable fingerprint overrides for your
   * organization. Overrides browser attributes presented to websites for this
   * session. Supports linux and macos and requires challenge_handling.enabled=true,
   * headless=false, gpu=false, and default memory. Omit to preserve the default
   * browser behavior.
   */
  fingerprint?: BrowserFingerprint;

  /**
   * If true, enables GPU acceleration for the browser session. Requires Start-Up or
   * Enterprise plan, headless=false, and region=us-east.
   */
  gpu?: boolean;

  /**
   * If true, launches the browser using a headless image (no VNC/GUI). Defaults to
   * false.
   */
  headless?: boolean;

  /**
   * action invocation ID
   */
  invocation_id?: string;

  /**
   * If true, launches the browser in kiosk mode to hide address bar and tabs in live
   * view.
   */
  kiosk_mode?: boolean;

  /**
   * Optional timezone and locale overrides. Each omitted field uses the managed
   * proxy's configured geography when available for the session, otherwise the
   * browser region default.
   */
  location?: BrowserLocationRequest;

  /**
   * Memory for a non-GPU browser. Headless: 1GiB (default), 2GiB, or 4GiB. Headful:
   * 8GiB (default) or 16GiB.
   */
  memory?: BrowserMemoryRequest;

  /**
   * Optional human-readable name for the browser session, used to find it later in
   * the dashboard. Must be unique among active sessions within the project. Can be
   * changed later via PATCH /browsers/{id_or_name}.
   */
  name?: string;

  /**
   * Network configuration for the browser session. Only allowed_hosts can be changed
   * after creation, with PATCH /browsers/{id_or_name}.
   */
  network?: BrowserNetworkConfig;

  /**
   * Host platform for the browser. Omit it, or set `os` to `linux`, for a Linux
   * browser. This is the operating system the browser runs on; `fingerprint.os` only
   * changes what a Linux browser reports to websites. macOS browsers require an
   * active Start-Up or Enterprise plan (including Start-Up trials); other plans get
   * 403 `insufficient_plan`. macOS browsers are headful and run only in `us-east`.
   * Requests can return 503 `platform_unavailable` when no macOS capacity is
   * configured. A macOS request that sets `headless: true`, `memory`, `gpu`,
   * `video_memory`, `fingerprint`, `bandwidth`, `standby_idle_timeout_seconds`, or a
   * region other than `us-east` returns 400 `unsupported_configuration`, listing
   * those fields in `unsupported_fields`. Browser locale and timezone overrides do
   * not change placement.
   */
  platform?: BrowserPlatform;

  /**
   * Profile selection for the browser session. Provide either id or name. If
   * specified, the matching profile will be loaded into the browser session.
   * Profiles must be created beforehand.
   */
  profile?: Shared.BrowserProfile;

  /**
   * Proxy configuration for the browser session. Provide exactly one of mode, id, or
   * name. Cannot be combined with proxy_id. Omit to use direct egress, or Kernel's
   * default stealth proxy when stealth=true. Set mode to direct to force direct
   * egress. Set mode to auto to use Kernel's default stealth proxy when
   * challenge_handling.enabled=true, or direct egress otherwise. Select id or name
   * to use that proxy. Proxy selection does not change challenge handling behavior.
   */
  proxy?: BrowserProxyConfig;

  /**
   * @deprecated Optional proxy to associate to the browser session. Must reference a
   * proxy in the same project as the browser session. Deprecated in favor of proxy.
   */
  proxy_id?: string;

  /**
   * Geographic region for the browser session. It is fixed once the session is
   * created. Region selection requires a Start-Up or Enterprise plan, defaults to
   * us-east when omitted on create.
   */
  region?: 'us-east' | 'us-west' | 'eu-west' | 'ap-southeast';

  /**
   * Seconds the browser waits after its last connection (CDP, WebDriver, or live
   * view) closes before entering standby. A shorter value reduces billed idle time
   * for bursty workloads; a longer value keeps the browser awake between closely
   * spaced connections. Defaults to the platform default when omitted. Minimum
   * allowed is 10 seconds. Maximum allowed is 300 seconds. Not supported with
   * gpu=true or on macOS. Can be changed later via PATCH /browsers/{id_or_name}.
   */
  standby_idle_timeout_seconds?: number;

  /**
   * Start replay recording as part of creating this browser session.
   */
  start_replay?: boolean;

  /**
   * Optional URL to open when the browser session is created. Navigation is
   * best-effort and is attempted after any location settings are applied.
   */
  start_url?: string;

  /**
   * @deprecated If true, enables challenge handling and, when proxy is omitted, uses
   * Kernel's default stealth proxy. Defaults to false. Equivalent to
   * challenge_handling.enabled=true with proxy.mode=auto. Cannot be combined with
   * challenge_handling.enabled=false. Deprecated in favor of challenge_handling and
   * proxy.
   */
  stealth?: boolean;

  /**
   * Optional user-defined key-value tags for the browser session, used to find and
   * group sessions later. Can be changed later via PATCH /browsers/{id_or_name}. Up
   * to 50 pairs.
   */
  tags?: Tags;

  /**
   * Telemetry configuration for the browser session. Set enabled to true to start
   * capture using VM defaults, or provide browser category settings. If omitted,
   * null, set to an empty object ({}), set to enabled: false without browser
   * category settings, or all four categories are explicitly disabled, capture is
   * not started.
   */
  telemetry?: BrowserCreateParams.Telemetry | null;

  /**
   * The number of seconds of inactivity before the browser session is terminated.
   * Activity includes CDP connections and live view connections. Defaults to 60
   * seconds. Minimum allowed is 10 seconds. Maximum allowed is 259200 (72 hours). We
   * check for inactivity every 5 seconds, so the actual timeout behavior you will
   * see is +/- 5 seconds around the specified value.
   */
  timeout_seconds?: number;

  /**
   * Project-scoped vaults to link to the browser session. Links are immutable after
   * creation.
   */
  vaults?: Array<VaultReference>;

  /**
   * Video memory (VRAM) for a GPU browser session. Requires gpu=true. Defaults to
   * 3GiB, which comes with 4 vCPU and 6GiB memory. 6GiB comes with 8 vCPU and 12GiB
   * memory. 2GiB and 4GiB are deprecated aliases for 3GiB and 6GiB.
   */
  video_memory?: BrowserVideoMemory;

  /**
   * Initial browser window size in pixels with optional refresh rate.
   *
   * For Linux browsers: If omitted, image defaults apply (1920x1080@25). For GPU
   * images, the default is 1920x1080@60. Arbitrary viewport dimensions and refresh
   * rates are accepted. Known-good presets include: 2560x1440@10, 1920x1080@25,
   * 1920x1200@25, 1440x900@25, 1280x800@60, 1024x768@60, 1200x800@60, 768x1024@60,
   * 390x844@60. For GPU images, recommended presets use one of these resolutions
   * with refresh rates 60, 30, 25, or 10: 800x600, 960x720, 1024x576, 1024x768,
   * 1152x648, 1200x800, 1280x720, 1368x768, 1440x900, 1600x900, 1920x1080,
   * 1920x1200, 390x844, 360x250, 768x1024, 800x1600. Viewports outside this list may
   * exhibit unstable live view or recording behavior. If refresh_rate is not
   * provided, it will be automatically determined based on the resolution (higher
   * resolutions use lower refresh rates to keep bandwidth reasonable).
   *
   * macOS browsers do not accept arbitrary dimensions or refresh rates. The virtual
   * display supports only these sizes at 60 Hz: 800x520, 800x600, 1024x666,
   * 1024x768, 1280x832, 1280x960, 1344x872, 1344x1008, 1512x982, 1600x1040,
   * 1600x1200, 1920x1246, 2048x1330, 3024x1964. If refresh_rate is omitted, it
   * defaults to 60 Hz on both create and update.
   */
  viewport?: Shared.BrowserViewport;
}

export namespace BrowserCreateParams {
  /**
   * Telemetry configuration for the browser session. Set enabled to true to start
   * capture using VM defaults, or provide browser category settings. If omitted,
   * null, set to an empty object ({}), set to enabled: false without browser
   * category settings, or all four categories are explicitly disabled, capture is
   * not started.
   */
  export interface Telemetry {
    /**
     * Per-category capture flags. The operational categories (control, connection,
     * system, captcha) are captured whenever telemetry is enabled; set one to
     * enabled=false to opt out. The CDP categories (console, network, page,
     * interaction), screenshot and platform are off by default; set enabled=true to
     * opt in. On create, provided categories layer onto the default set. On update,
     * provided categories merge onto the session's current config; when no telemetry
     * is active this falls back to the default set (matching create). If browser is
     * omitted or empty, the default set is used. A browser config that disables every
     * category stops capture on update and starts no capture on create.
     */
    browser?: TelemetryAPI.BrowserTelemetryCategoriesConfig;

    /**
     * Request shortcut for browser telemetry capture. True enables capture; with no
     * browser category settings it captures the default set (control, connection,
     * system, captcha), and any browser category settings are layered onto that
     * default set. On update, enabled=true resolves the config fresh from the default
     * set plus any provided categories, replacing the session's current selection
     * rather than merging onto it; omit enabled to merge categories onto the current
     * selection instead. False stops capture on update and starts no capture on
     * create. enabled=false cannot be combined with browser category settings.
     */
    enabled?: boolean;

    /**
     * Where to export this session's captured telemetry. Omit to capture without
     * exporting.
     */
    export?: Telemetry.Export;

    /**
     * Whether to persist this session's captured telemetry to Kernel storage.
     */
    storage?: Telemetry.Storage;
  }

  export namespace Telemetry {
    /**
     * Where to export this session's captured telemetry. Omit to capture without
     * exporting.
     */
    export interface Export {
      /**
       * Export captured telemetry over OTLP to one of the org's configured destinations.
       */
      otlp?: Export.Otlp;
    }

    export namespace Export {
      /**
       * Export captured telemetry over OTLP to one of the org's configured destinations.
       */
      export interface Otlp {
        /**
         * OTLP destination to export this session's captured telemetry to. Provide either
         * id or name. Requires telemetry capture to be enabled.
         */
        destination?: Otlp.Destination;

        /**
         * Whether to export captured telemetry over OTLP. Setting destination implies
         * enabled=true, so this only needs to be set explicitly to disable export
         * (enabled=false with a destination is rejected).
         */
        enabled?: boolean;
      }

      export namespace Otlp {
        /**
         * OTLP destination to export this session's captured telemetry to. Provide either
         * id or name. Requires telemetry capture to be enabled.
         */
        export interface Destination {
          /**
           * OTLP destination ID
           */
          id?: string;

          /**
           * OTLP destination name
           */
          name?: string;
        }
      }
    }

    /**
     * Whether to persist this session's captured telemetry to Kernel storage.
     */
    export interface Storage {
      /**
       * Whether captured telemetry is persisted to Kernel storage. Defaults to true.
       * Setting false requires an OTLP destination and cannot be changed after the
       * browser is created.
       */
      enabled?: boolean;
    }
  }
}

export interface BrowserRetrieveParams {
  /**
   * When true, includes the session's provisional usage cost in the response.
   */
  include_cost?: boolean;

  /**
   * When true, includes soft-deleted browser sessions in the lookup.
   */
  include_deleted?: boolean;
}

export interface BrowserUpdateParams {
  /**
   * Change the browser's network bandwidth limits. Omit to leave them unchanged. Not
   * supported on macOS browsers or browsers from a browser pool. Returns 409 when
   * the browser can't apply the change right now; retry later. The limits are not
   * returned in browser responses.
   */
  bandwidth?: BrowserBandwidth;

  /**
   * @deprecated Deprecated alias of challenge_handling_enabled. Cannot be combined
   * with a different challenge_handling_enabled value.
   */
  captcha_solver_enabled?: boolean;

  /**
   * Enable or disable the browser's challenge handling immediately, without
   * restarting the browser or interrupting the current page. Omit to leave it
   * unchanged. Only available for browsers created with challenge handling, and for
   * macOS browsers.
   */
  challenge_handling_enabled?: boolean;

  /**
   * @deprecated If true, stealth browsers connect directly instead of using the
   * default stealth proxy. Deprecated in favor of proxy.mode.
   */
  disable_default_proxy?: boolean;

  /**
   * Omit a field to keep its override, set a string to replace it, or set `null` to
   * clear it and use the session's proxy-derived value if available, otherwise the
   * browser region default.
   */
  location?: BrowserLocationUpdateRequest;

  /**
   * Human-readable name for the browser session. Omit to leave unchanged, set to an
   * empty string to clear the name. When set, must be unique among active sessions
   * within the project.
   */
  name?: string | null;

  /**
   * Network configuration changes to apply to the running browser session.
   */
  network?: BrowserNetworkUpdate;

  /**
   * Profile to load into the browser session. Only allowed if the session does not
   * already have a profile loaded.
   */
  profile?: Shared.BrowserProfile;

  /**
   * Proxy configuration to apply. Provide exactly one of mode, id, or name. Omit to
   * leave the current configuration unchanged. Cannot be combined with proxy_id or
   * disable_default_proxy. Set mode to direct to switch to direct egress. Set mode
   * to auto to use Kernel's default stealth proxy for a browser with challenge
   * handling enabled, or direct egress otherwise. Updating proxy does not change
   * challenge handling behavior.
   */
  proxy?: BrowserProxyConfig;

  /**
   * @deprecated ID of the proxy to use. Omit to leave unchanged, set to empty string
   * to remove proxy. Deprecated in favor of proxy.
   */
  proxy_id?: string | null;

  /**
   * Seconds the browser waits after its last connection closes before entering
   * standby. Omit to leave unchanged. Minimum allowed is 10 seconds. Maximum allowed
   * is 300 seconds. Not supported on GPU browsers or macOS browsers. A browser
   * acquired from a browser pool returns to the platform default when released.
   */
  standby_idle_timeout_seconds?: number;

  /**
   * Optional URL to navigate the browser to after applying this update. When a
   * profile is loaded in the same update, this overrides the profile's restored
   * tabs. Navigation is best-effort, so failures do not fail the update. Omit or set
   * to an empty string to leave the current page unchanged.
   */
  start_url?: string;

  /**
   * User-defined key-value tags for the browser session. Omit to leave unchanged.
   * Provide a map to replace the entire tag set (full replace, not a merge). Set to
   * an empty object ({}) to clear all tags. Up to 50 pairs.
   */
  tags?: Tags | null;

  /**
   * Telemetry configuration. Omit, set to null, or set to an empty object ({}) to
   * leave the existing configuration unchanged. Set enabled to true to enable
   * capture using VM defaults. Set enabled to false to stop capture. Provide browser
   * category settings for per-category updates. Explicitly disabling all four
   * categories also stops capture.
   */
  telemetry?: BrowserUpdateParams.Telemetry | null;

  /**
   * Viewport configuration to apply to the browser session.
   */
  viewport?: BrowserUpdateParams.Viewport;
}

export namespace BrowserUpdateParams {
  /**
   * Telemetry configuration. Omit, set to null, or set to an empty object ({}) to
   * leave the existing configuration unchanged. Set enabled to true to enable
   * capture using VM defaults. Set enabled to false to stop capture. Provide browser
   * category settings for per-category updates. Explicitly disabling all four
   * categories also stops capture.
   */
  export interface Telemetry {
    /**
     * Per-category capture flags. The operational categories (control, connection,
     * system, captcha) are captured whenever telemetry is enabled; set one to
     * enabled=false to opt out. The CDP categories (console, network, page,
     * interaction), screenshot and platform are off by default; set enabled=true to
     * opt in. On create, provided categories layer onto the default set. On update,
     * provided categories merge onto the session's current config; when no telemetry
     * is active this falls back to the default set (matching create). If browser is
     * omitted or empty, the default set is used. A browser config that disables every
     * category stops capture on update and starts no capture on create.
     */
    browser?: TelemetryAPI.BrowserTelemetryCategoriesConfig;

    /**
     * Request shortcut for browser telemetry capture. True enables capture; with no
     * browser category settings it captures the default set (control, connection,
     * system, captcha), and any browser category settings are layered onto that
     * default set. On update, enabled=true resolves the config fresh from the default
     * set plus any provided categories, replacing the session's current selection
     * rather than merging onto it; omit enabled to merge categories onto the current
     * selection instead. False stops capture on update and starts no capture on
     * create. enabled=false cannot be combined with browser category settings.
     */
    enabled?: boolean;

    /**
     * Where to export this session's captured telemetry. Omit to capture without
     * exporting.
     */
    export?: Telemetry.Export;

    /**
     * Whether to persist this session's captured telemetry to Kernel storage.
     */
    storage?: Telemetry.Storage;
  }

  export namespace Telemetry {
    /**
     * Where to export this session's captured telemetry. Omit to capture without
     * exporting.
     */
    export interface Export {
      /**
       * Export captured telemetry over OTLP to one of the org's configured destinations.
       */
      otlp?: Export.Otlp;
    }

    export namespace Export {
      /**
       * Export captured telemetry over OTLP to one of the org's configured destinations.
       */
      export interface Otlp {
        /**
         * OTLP destination to export this session's captured telemetry to. Provide either
         * id or name. Requires telemetry capture to be enabled.
         */
        destination?: Otlp.Destination;

        /**
         * Whether to export captured telemetry over OTLP. Setting destination implies
         * enabled=true, so this only needs to be set explicitly to disable export
         * (enabled=false with a destination is rejected).
         */
        enabled?: boolean;
      }

      export namespace Otlp {
        /**
         * OTLP destination to export this session's captured telemetry to. Provide either
         * id or name. Requires telemetry capture to be enabled.
         */
        export interface Destination {
          /**
           * OTLP destination ID
           */
          id?: string;

          /**
           * OTLP destination name
           */
          name?: string;
        }
      }
    }

    /**
     * Whether to persist this session's captured telemetry to Kernel storage.
     */
    export interface Storage {
      /**
       * Whether captured telemetry is persisted to Kernel storage. Defaults to true.
       * Setting false requires an OTLP destination and cannot be changed after the
       * browser is created.
       */
      enabled?: boolean;
    }
  }

  /**
   * Viewport configuration to apply to the browser session.
   */
  export interface Viewport extends Shared.BrowserViewport {
    /**
     * If true, allow the viewport change even when a live view or recording/replay is
     * active. Active recordings will be gracefully stopped and restarted at the new
     * resolution as separate segments. If false (default), the resize is refused when
     * a live view or recording is active.
     */
    force?: boolean;
  }
}

export interface BrowserListParams extends PageTokenPaginationParams {
  /**
   * Deprecated: Use status=all instead. When true, includes soft-deleted browser
   * sessions in the results alongside active sessions.
   */
  include_deleted?: boolean;

  /**
   * Deprecated: Use page_token instead. Number of results to skip. Defaults to 0.
   * Ignored when page_token is set.
   */
  offset?: number;

  /**
   * Search browsers by name, session ID, profile name or ID, proxy ID, or pool name.
   * With `status=deleted` or `status=all`, only browsers created in the last 24
   * hours are searched, including active ones; use `status=active` to search all
   * active browsers.
   */
  query?: string;

  /**
   * Filter sessions by geographic region. Omit to list sessions in all regions.
   */
  region?: 'us-east' | 'us-west' | 'eu-west' | 'ap-southeast';

  /**
   * Filter sessions by status. "active" returns only active sessions (default),
   * "deleted" returns only soft-deleted sessions, "all" returns both.
   */
  status?: 'active' | 'deleted' | 'all';

  /**
   * Filter sessions by tag key-value pairs using deepObject style, e.g.
   * ?tags[team]=backend&tags[env]=staging. Multiple pairs are ANDed: a session must
   * match every supplied pair exactly. With `status=deleted` or `status=all`, only
   * browsers created in the last 24 hours are matched; use `status=active` to match
   * all active browsers.
   */
  tags?: { [key: string]: string };
}

export interface BrowserCurlParams {
  /**
   * Target URL (must be http or https).
   */
  url: string;

  /**
   * Request body (for POST/PUT/PATCH).
   */
  body?: string;

  /**
   * Custom headers merged with browser defaults.
   */
  headers?: { [key: string]: string };

  /**
   * HTTP method.
   */
  method?: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS';

  /**
   * Encoding for the response body. Use base64 for binary content.
   */
  response_encoding?: 'utf8' | 'base64';

  /**
   * Request timeout in milliseconds.
   */
  timeout_ms?: number;
}

export interface BrowserLoadExtensionsParams {
  /**
   * List of extensions to upload and activate
   */
  extensions: Array<BrowserLoadExtensionsParams.Extension>;
}

export namespace BrowserLoadExtensionsParams {
  export interface Extension {
    /**
     * Folder name to place the extension under /home/kernel/extensions/<name>
     */
    name: string;

    /**
     * Zip archive containing an unpacked Chromium extension (must include
     * manifest.json)
     */
    zip_file: Uploadable;
  }
}

export interface BrowserReplParams {
  /**
   * JavaScript evaluated in a persistent Node.js runtime. Top-level bindings persist
   * until the browser VM's API process exits, the REPL is reset, or the REPL is
   * terminated after a crash or timeout. Static top-level imports are unsupported;
   * use dynamic `import()`. Expression values are ignored; emit output with
   * `repl.write(...)`, console methods, or `repl.emitImage(...)`. May be empty only
   * when `reset` is true.
   */
  code: string;

  /**
   * Terminate the current REPL, start a fresh one, and then evaluate code.
   */
  reset?: boolean;

  /**
   * Maximum execution time in seconds. Default is 60.
   */
  timeout_sec?: number;
}

export interface BrowserSaveProfileParams {
  /**
   * Existing profile ID to overwrite.
   */
  id?: string;

  /**
   * Profile name to overwrite or create.
   */
  name?: string;
}

Browsers.Telemetry = TelemetryAPITelemetry;
Browsers.LiveView = LiveView;
Browsers.Replays = Replays;
Browsers.Fs = Fs;
Browsers.Process = Process;
Browsers.Logs = Logs;
Browsers.Computer = Computer;
Browsers.Playwright = Playwright;
Browsers.Webmcp = Webmcp;

export declare namespace Browsers {
  export {
    type BrowserAllowlistState as BrowserAllowlistState,
    type BrowserBandwidth as BrowserBandwidth,
    type BrowserCaptchaSolver as BrowserCaptchaSolver,
    type BrowserChallengeHandling as BrowserChallengeHandling,
    type BrowserCost as BrowserCost,
    type BrowserFingerprint as BrowserFingerprint,
    type BrowserLocation as BrowserLocation,
    type BrowserLocationRequest as BrowserLocationRequest,
    type BrowserLocationSource as BrowserLocationSource,
    type BrowserLocationUpdateRequest as BrowserLocationUpdateRequest,
    type BrowserMemory as BrowserMemory,
    type BrowserMemoryRequest as BrowserMemoryRequest,
    type BrowserNetworkConfig as BrowserNetworkConfig,
    type BrowserNetworkUpdate as BrowserNetworkUpdate,
    type BrowserOs as BrowserOs,
    type BrowserPlatform as BrowserPlatform,
    type BrowserPoolRef as BrowserPoolRef,
    type BrowserProxy as BrowserProxy,
    type BrowserProxyConfig as BrowserProxyConfig,
    type BrowserProxyMode as BrowserProxyMode,
    type BrowserReplContent as BrowserReplContent,
    type BrowserReplImageContent as BrowserReplImageContent,
    type BrowserReplRequest as BrowserReplRequest,
    type BrowserReplResult as BrowserReplResult,
    type BrowserReplTextContent as BrowserReplTextContent,
    type BrowserUsage as BrowserUsage,
    type BrowserVideoMemory as BrowserVideoMemory,
    type Profile as Profile,
    type SaveProfileRequest as SaveProfileRequest,
    type Tags as Tags,
    type VaultReference as VaultReference,
    type BrowserCreateResponse as BrowserCreateResponse,
    type BrowserRetrieveResponse as BrowserRetrieveResponse,
    type BrowserUpdateResponse as BrowserUpdateResponse,
    type BrowserListResponse as BrowserListResponse,
    type BrowserCurlResponse as BrowserCurlResponse,
    type BrowserListResponsesPageTokenPagination as BrowserListResponsesPageTokenPagination,
    type BrowserCreateParams as BrowserCreateParams,
    type BrowserRetrieveParams as BrowserRetrieveParams,
    type BrowserUpdateParams as BrowserUpdateParams,
    type BrowserListParams as BrowserListParams,
    type BrowserCurlParams as BrowserCurlParams,
    type BrowserLoadExtensionsParams as BrowserLoadExtensionsParams,
    type BrowserReplParams as BrowserReplParams,
    type BrowserSaveProfileParams as BrowserSaveProfileParams,
  };

  export {
    TelemetryAPITelemetry as Telemetry,
    type BrowserAPICallEvent as BrowserAPICallEvent,
    type BrowserCallStack as BrowserCallStack,
    type BrowserCaptchaChallengeResultEvent as BrowserCaptchaChallengeResultEvent,
    type BrowserCaptchaSolveResultEvent as BrowserCaptchaSolveResultEvent,
    type BrowserCaptchaSolveStartedEvent as BrowserCaptchaSolveStartedEvent,
    type BrowserCdpCommandEvent as BrowserCdpCommandEvent,
    type BrowserCdpCommandMethod as BrowserCdpCommandMethod,
    type BrowserCdpConnectEvent as BrowserCdpConnectEvent,
    type BrowserCdpDisconnectEvent as BrowserCdpDisconnectEvent,
    type BrowserConsoleErrorEvent as BrowserConsoleErrorEvent,
    type BrowserConsoleLogEvent as BrowserConsoleLogEvent,
    type BrowserEventContext as BrowserEventContext,
    type BrowserEventSource as BrowserEventSource,
    type BrowserHTTPHeaders as BrowserHTTPHeaders,
    type BrowserInteractionClickEvent as BrowserInteractionClickEvent,
    type BrowserInteractionKeyEvent as BrowserInteractionKeyEvent,
    type BrowserInteractionScrollSettledEvent as BrowserInteractionScrollSettledEvent,
    type BrowserLiveViewConnectEvent as BrowserLiveViewConnectEvent,
    type BrowserLiveViewDisconnectEvent as BrowserLiveViewDisconnectEvent,
    type BrowserMonitorDisconnectedEvent as BrowserMonitorDisconnectedEvent,
    type BrowserMonitorInitFailedEvent as BrowserMonitorInitFailedEvent,
    type BrowserMonitorReconnectFailedEvent as BrowserMonitorReconnectFailedEvent,
    type BrowserMonitorReconnectedEvent as BrowserMonitorReconnectedEvent,
    type BrowserMonitorScreenshotEvent as BrowserMonitorScreenshotEvent,
    type BrowserNetworkIdleEvent as BrowserNetworkIdleEvent,
    type BrowserNetworkLoadingFailedEvent as BrowserNetworkLoadingFailedEvent,
    type BrowserNetworkRequestEvent as BrowserNetworkRequestEvent,
    type BrowserNetworkResponseEvent as BrowserNetworkResponseEvent,
    type BrowserPageCrashedEvent as BrowserPageCrashedEvent,
    type BrowserPageDomContentLoadedEvent as BrowserPageDomContentLoadedEvent,
    type BrowserPageLayoutSettledEvent as BrowserPageLayoutSettledEvent,
    type BrowserPageLayoutShiftEvent as BrowserPageLayoutShiftEvent,
    type BrowserPageLcpEvent as BrowserPageLcpEvent,
    type BrowserPageLoadEvent as BrowserPageLoadEvent,
    type BrowserPageNavigationEvent as BrowserPageNavigationEvent,
    type BrowserPageNavigationSettledEvent as BrowserPageNavigationSettledEvent,
    type BrowserPageTabOpenedEvent as BrowserPageTabOpenedEvent,
    type BrowserPlatformAPICallEvent as BrowserPlatformAPICallEvent,
    type BrowserProxyErrorEvent as BrowserProxyErrorEvent,
    type BrowserServiceCrashedEvent as BrowserServiceCrashedEvent,
    type BrowserSystemOomKillEvent as BrowserSystemOomKillEvent,
    type BrowserTelemetryCategoriesConfig as BrowserTelemetryCategoriesConfig,
    type BrowserTelemetryCategoryConfig as BrowserTelemetryCategoryConfig,
    type BrowserTelemetryCdpControlConfig as BrowserTelemetryCdpControlConfig,
    type BrowserTelemetryConfig as BrowserTelemetryConfig,
    type BrowserTelemetryControlConfig as BrowserTelemetryControlConfig,
    type BrowserTelemetryEvent as BrowserTelemetryEvent,
    type BrowserTelemetryExportConfig as BrowserTelemetryExportConfig,
    type BrowserTelemetryOtlpExportConfig as BrowserTelemetryOtlpExportConfig,
    type BrowserTelemetryStorageConfig as BrowserTelemetryStorageConfig,
    type TelemetryEventsResponse as TelemetryEventsResponse,
    type TelemetryStreamResponse as TelemetryStreamResponse,
    type TelemetryEventsResponsesOffsetPagination as TelemetryEventsResponsesOffsetPagination,
    type TelemetryEventsParams as TelemetryEventsParams,
    type TelemetryStreamParams as TelemetryStreamParams,
  };

  export {
    LiveView as LiveView,
    type BrowserLiveView as BrowserLiveView,
    type BrowserLiveViewRequest as BrowserLiveViewRequest,
    type BrowserLiveViewScope as BrowserLiveViewScope,
    type LiveViewCreateParams as LiveViewCreateParams,
  };

  export {
    Replays as Replays,
    type ReplayListResponse as ReplayListResponse,
    type ReplayStartResponse as ReplayStartResponse,
    type ReplayDownloadParams as ReplayDownloadParams,
    type ReplayStartParams as ReplayStartParams,
    type ReplayStopParams as ReplayStopParams,
  };

  export {
    Fs as Fs,
    type FFileInfoResponse as FFileInfoResponse,
    type FListFilesResponse as FListFilesResponse,
    type FCreateDirectoryParams as FCreateDirectoryParams,
    type FDeleteDirectoryParams as FDeleteDirectoryParams,
    type FDeleteFileParams as FDeleteFileParams,
    type FDownloadDirZipParams as FDownloadDirZipParams,
    type FFileInfoParams as FFileInfoParams,
    type FListFilesParams as FListFilesParams,
    type FMoveParams as FMoveParams,
    type FReadFileParams as FReadFileParams,
    type FSetFilePermissionsParams as FSetFilePermissionsParams,
    type FUploadParams as FUploadParams,
    type FUploadZipParams as FUploadZipParams,
    type FWriteFileParams as FWriteFileParams,
  };

  export {
    Process as Process,
    type ProcessExecResponse as ProcessExecResponse,
    type ProcessKillResponse as ProcessKillResponse,
    type ProcessResizeResponse as ProcessResizeResponse,
    type ProcessSpawnResponse as ProcessSpawnResponse,
    type ProcessStatusResponse as ProcessStatusResponse,
    type ProcessStdinResponse as ProcessStdinResponse,
    type ProcessStdoutStreamResponse as ProcessStdoutStreamResponse,
    type ProcessExecParams as ProcessExecParams,
    type ProcessKillParams as ProcessKillParams,
    type ProcessResizeParams as ProcessResizeParams,
    type ProcessSpawnParams as ProcessSpawnParams,
    type ProcessStatusParams as ProcessStatusParams,
    type ProcessStdinParams as ProcessStdinParams,
    type ProcessStdoutStreamParams as ProcessStdoutStreamParams,
  };

  export { Logs as Logs, type LogStreamParams as LogStreamParams };

  export {
    Computer as Computer,
    type ComputerGetMousePositionResponse as ComputerGetMousePositionResponse,
    type ComputerReadClipboardResponse as ComputerReadClipboardResponse,
    type ComputerSetCursorVisibilityResponse as ComputerSetCursorVisibilityResponse,
    type ComputerBatchParams as ComputerBatchParams,
    type ComputerCaptureScreenshotParams as ComputerCaptureScreenshotParams,
    type ComputerClickMouseParams as ComputerClickMouseParams,
    type ComputerDragMouseParams as ComputerDragMouseParams,
    type ComputerMoveMouseParams as ComputerMoveMouseParams,
    type ComputerPressKeyParams as ComputerPressKeyParams,
    type ComputerScrollParams as ComputerScrollParams,
    type ComputerSetCursorVisibilityParams as ComputerSetCursorVisibilityParams,
    type ComputerTypeTextParams as ComputerTypeTextParams,
    type ComputerWriteClipboardParams as ComputerWriteClipboardParams,
  };

  export {
    Playwright as Playwright,
    type ExecutorLimitError as ExecutorLimitError,
    type Tab as Tab,
    type PlaywrightExecuteResponse as PlaywrightExecuteResponse,
    type PlaywrightExecuteParams as PlaywrightExecuteParams,
  };

  export {
    Webmcp as Webmcp,
    type CustomToolSource as CustomToolSource,
    type InvocationFailure as InvocationFailure,
    type InvocationResult as InvocationResult,
    type InvokeRequest as InvokeRequest,
    type Tool as Tool,
    type ToolAnnotations as ToolAnnotations,
    type ToolFrame as ToolFrame,
    type ToolMetadata as ToolMetadata,
    type ToolSource as ToolSource,
    type ToolsResponse as ToolsResponse,
    type WebmcpInvokeToolParams as WebmcpInvokeToolParams,
    type WebmcpListToolsParams as WebmcpListToolsParams,
  };
}
