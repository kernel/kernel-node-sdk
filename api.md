# Shared

Types:

- <code><a href="./src/resources/shared.ts">AppAction</a></code>
- <code><a href="./src/resources/shared.ts">BrowserExtension</a></code>
- <code><a href="./src/resources/shared.ts">BrowserProfile</a></code>
- <code><a href="./src/resources/shared.ts">BrowserViewport</a></code>
- <code><a href="./src/resources/shared.ts">ErrorDetail</a></code>
- <code><a href="./src/resources/shared.ts">ErrorEvent</a></code>
- <code><a href="./src/resources/shared.ts">ErrorModel</a></code>
- <code><a href="./src/resources/shared.ts">HeartbeatEvent</a></code>
- <code><a href="./src/resources/shared.ts">LogEvent</a></code>

# Deployments

Types:

- <code><a href="./src/resources/deployments.ts">DeploymentStateEvent</a></code>
- <code><a href="./src/resources/deployments.ts">DeploymentCreateResponse</a></code>
- <code><a href="./src/resources/deployments.ts">DeploymentRetrieveResponse</a></code>
- <code><a href="./src/resources/deployments.ts">DeploymentListResponse</a></code>
- <code><a href="./src/resources/deployments.ts">DeploymentFollowResponse</a></code>

Methods:

- <code title="post /deployments">client.deployments.<a href="./src/resources/deployments.ts">create</a>({ ...params }) -> DeploymentCreateResponse</code>
- <code title="get /deployments/{id}">client.deployments.<a href="./src/resources/deployments.ts">retrieve</a>(id) -> DeploymentRetrieveResponse</code>
- <code title="get /deployments">client.deployments.<a href="./src/resources/deployments.ts">list</a>({ ...params }) -> DeploymentListResponsesOffsetPagination</code>
- <code title="delete /deployments/{id}">client.deployments.<a href="./src/resources/deployments.ts">delete</a>(id) -> void</code>
- <code title="get /deployments/{id}/events">client.deployments.<a href="./src/resources/deployments.ts">follow</a>(id, { ...params }) -> DeploymentFollowResponse</code>

# Apps

Types:

- <code><a href="./src/resources/apps.ts">AppListResponse</a></code>

Methods:

- <code title="get /apps">client.apps.<a href="./src/resources/apps.ts">list</a>({ ...params }) -> AppListResponsesOffsetPagination</code>

# Invocations

Types:

- <code><a href="./src/resources/invocations.ts">InvocationStateEvent</a></code>
- <code><a href="./src/resources/invocations.ts">InvocationCreateResponse</a></code>
- <code><a href="./src/resources/invocations.ts">InvocationRetrieveResponse</a></code>
- <code><a href="./src/resources/invocations.ts">InvocationUpdateResponse</a></code>
- <code><a href="./src/resources/invocations.ts">InvocationListResponse</a></code>
- <code><a href="./src/resources/invocations.ts">InvocationFollowResponse</a></code>
- <code><a href="./src/resources/invocations.ts">InvocationListBrowsersResponse</a></code>

Methods:

- <code title="post /invocations">client.invocations.<a href="./src/resources/invocations.ts">create</a>({ ...params }) -> InvocationCreateResponse</code>
- <code title="get /invocations/{id}">client.invocations.<a href="./src/resources/invocations.ts">retrieve</a>(id) -> InvocationRetrieveResponse</code>
- <code title="patch /invocations/{id}">client.invocations.<a href="./src/resources/invocations.ts">update</a>(id, { ...params }) -> InvocationUpdateResponse</code>
- <code title="get /invocations">client.invocations.<a href="./src/resources/invocations.ts">list</a>({ ...params }) -> InvocationListResponsesOffsetPagination</code>
- <code title="delete /invocations/{id}/browsers">client.invocations.<a href="./src/resources/invocations.ts">deleteBrowsers</a>(id) -> void</code>
- <code title="get /invocations/{id}/events">client.invocations.<a href="./src/resources/invocations.ts">follow</a>(id, { ...params }) -> InvocationFollowResponse</code>
- <code title="get /invocations/{id}/browsers">client.invocations.<a href="./src/resources/invocations.ts">listBrowsers</a>(id) -> InvocationListBrowsersResponse</code>

# ConfigRegistry

Types:

- <code><a href="./src/resources/config-registry/config-registry.ts">Analysis</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">AnalysisSummary</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">Browser</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">ConfigRegistryResponse</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">Evidence</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">LookupRequest</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">LookupResponse</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">NoRecommendation</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">Proxy</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">Recommendation</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">RecommendationResult</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">RecommendationSummary</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">ResolveRequest</a></code>
- <code><a href="./src/resources/config-registry/config-registry.ts">Target</a></code>

Methods:

- <code title="get /config-registry">client.configRegistry.<a href="./src/resources/config-registry/config-registry.ts">list</a>({ ...params }) -> RecommendationSummariesOffsetPagination</code>
- <code title="post /config-registry/lookup">client.configRegistry.<a href="./src/resources/config-registry/config-registry.ts">lookup</a>({ ...params }) -> LookupResponse</code>
- <code title="post /config-registry/resolve">client.configRegistry.<a href="./src/resources/config-registry/config-registry.ts">resolve</a>({ ...params }) -> ConfigRegistryResponse</code>

## Analyses

Methods:

- <code title="get /config-registry/analyses/{id}">client.configRegistry.analyses.<a href="./src/resources/config-registry/analyses.ts">retrieve</a>(id) -> ConfigRegistryResponse</code>
- <code title="get /config-registry/analyses">client.configRegistry.analyses.<a href="./src/resources/config-registry/analyses.ts">list</a>({ ...params }) -> AnalysisSummariesOffsetPagination</code>
- <code title="post /config-registry/analyses/{id}/cancel">client.configRegistry.analyses.<a href="./src/resources/config-registry/analyses.ts">cancel</a>(id) -> ConfigRegistryResponse</code>

# Browsers

Types:

- <code><a href="./src/resources/browsers/browsers.ts">BrowserAllowlistState</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserBandwidth</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserCaptchaSolver</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserChallengeHandling</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserCost</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserFingerprint</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserLocation</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserLocationRequest</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserLocationSource</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserLocationUpdateRequest</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserMemory</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserMemoryRequest</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserNetworkConfig</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserNetworkUpdate</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserOs</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserPlatform</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserPoolRef</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserProxy</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserProxyConfig</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserProxyMode</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserReplContent</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserReplImageContent</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserReplRequest</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserReplResult</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserReplTextContent</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserUsage</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserVideoMemory</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">Profile</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">SaveProfileRequest</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">Tags</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">VaultReference</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserCreateResponse</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserRetrieveResponse</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserUpdateResponse</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserListResponse</a></code>
- <code><a href="./src/resources/browsers/browsers.ts">BrowserCurlResponse</a></code>

Methods:

- <code title="post /browsers">client.browsers.<a href="./src/resources/browsers/browsers.ts">create</a>({ ...params }) -> BrowserCreateResponse</code>
- <code title="get /browsers/{id_or_name}">client.browsers.<a href="./src/resources/browsers/browsers.ts">retrieve</a>(idOrName, { ...params }) -> BrowserRetrieveResponse</code>
- <code title="patch /browsers/{id_or_name}">client.browsers.<a href="./src/resources/browsers/browsers.ts">update</a>(idOrName, { ...params }) -> BrowserUpdateResponse</code>
- <code title="get /browsers">client.browsers.<a href="./src/resources/browsers/browsers.ts">list</a>({ ...params }) -> BrowserListResponsesPageTokenPagination</code>
- <code title="post /browsers/{id_or_name}/curl">client.browsers.<a href="./src/resources/browsers/browsers.ts">curl</a>(idOrName, { ...params }) -> BrowserCurlResponse</code>
- <code title="delete /browsers/{id_or_name}">client.browsers.<a href="./src/resources/browsers/browsers.ts">deleteByID</a>(idOrName) -> void</code>
- <code title="post /browsers/{id_or_name}/extensions">client.browsers.<a href="./src/resources/browsers/browsers.ts">loadExtensions</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/repl">client.browsers.<a href="./src/resources/browsers/browsers.ts">repl</a>(idOrName, { ...params }) -> BrowserReplResult</code>
- <code title="post /browsers/{id_or_name}/profiles">client.browsers.<a href="./src/resources/browsers/browsers.ts">saveProfile</a>(idOrName, { ...params }) -> Profile</code>

## Telemetry

Types:

- <code><a href="./src/resources/browsers/telemetry.ts">BrowserAPICallEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCallStack</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCaptchaChallengeResultEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCaptchaSolveResultEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCaptchaSolveStartedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCdpCommandEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCdpCommandMethod</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCdpConnectEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserCdpDisconnectEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserConsoleErrorEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserConsoleLogEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserEventContext</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserEventSource</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserHTTPHeaders</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserInteractionClickEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserInteractionKeyEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserInteractionScrollSettledEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserLiveViewConnectEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserLiveViewDisconnectEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserMonitorDisconnectedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserMonitorInitFailedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserMonitorReconnectFailedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserMonitorReconnectedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserMonitorScreenshotEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserNetworkIdleEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserNetworkLoadingFailedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserNetworkRequestEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserNetworkResponseEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageCrashedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageDomContentLoadedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageLayoutSettledEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageLayoutShiftEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageLcpEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageLoadEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageNavigationEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageNavigationSettledEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPageTabOpenedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserPlatformAPICallEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserProxyErrorEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserServiceCrashedEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserSystemOomKillEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryCategoriesConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryCategoryConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryCdpControlConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryControlConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryEvent</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryExportConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryOtlpExportConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">BrowserTelemetryStorageConfig</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">TelemetryEventsResponse</a></code>
- <code><a href="./src/resources/browsers/telemetry.ts">TelemetryStreamResponse</a></code>

Methods:

- <code title="get /browsers/{id_or_name}/telemetry/events">client.browsers.telemetry.<a href="./src/resources/browsers/telemetry.ts">events</a>(idOrName, { ...params }) -> TelemetryEventsResponsesOffsetPagination</code>
- <code title="get /browsers/{id_or_name}/telemetry/stream">client.browsers.telemetry.<a href="./src/resources/browsers/telemetry.ts">stream</a>(idOrName, { ...params }) -> TelemetryStreamResponse</code>

## LiveView

Types:

- <code><a href="./src/resources/browsers/live-view.ts">BrowserLiveView</a></code>
- <code><a href="./src/resources/browsers/live-view.ts">BrowserLiveViewRequest</a></code>
- <code><a href="./src/resources/browsers/live-view.ts">BrowserLiveViewScope</a></code>

Methods:

- <code title="post /browsers/{id_or_name}/live_view">client.browsers.liveView.<a href="./src/resources/browsers/live-view.ts">create</a>(idOrName, { ...params }) -> BrowserLiveView</code>

## Replays

Types:

- <code><a href="./src/resources/browsers/replays.ts">ReplayListResponse</a></code>
- <code><a href="./src/resources/browsers/replays.ts">ReplayStartResponse</a></code>

Methods:

- <code title="get /browsers/{id_or_name}/replays">client.browsers.replays.<a href="./src/resources/browsers/replays.ts">list</a>(idOrName) -> ReplayListResponse</code>
- <code title="get /browsers/{id_or_name}/replays/{replay_id}">client.browsers.replays.<a href="./src/resources/browsers/replays.ts">download</a>(replayID, { ...params }) -> Response</code>
- <code title="post /browsers/{id_or_name}/replays">client.browsers.replays.<a href="./src/resources/browsers/replays.ts">start</a>(idOrName, { ...params }) -> ReplayStartResponse</code>
- <code title="post /browsers/{id_or_name}/replays/{replay_id}/stop">client.browsers.replays.<a href="./src/resources/browsers/replays.ts">stop</a>(replayID, { ...params }) -> void</code>

## Fs

Types:

- <code><a href="./src/resources/browsers/fs/fs.ts">FFileInfoResponse</a></code>
- <code><a href="./src/resources/browsers/fs/fs.ts">FListFilesResponse</a></code>

Methods:

- <code title="put /browsers/{id_or_name}/fs/create_directory">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">createDirectory</a>(idOrName, { ...params }) -> void</code>
- <code title="put /browsers/{id_or_name}/fs/delete_directory">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">deleteDirectory</a>(idOrName, { ...params }) -> void</code>
- <code title="put /browsers/{id_or_name}/fs/delete_file">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">deleteFile</a>(idOrName, { ...params }) -> void</code>
- <code title="get /browsers/{id_or_name}/fs/download_dir_zip">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">downloadDirZip</a>(idOrName, { ...params }) -> Response</code>
- <code title="get /browsers/{id_or_name}/fs/file_info">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">fileInfo</a>(idOrName, { ...params }) -> FFileInfoResponse</code>
- <code title="get /browsers/{id_or_name}/fs/list_files">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">listFiles</a>(idOrName, { ...params }) -> FListFilesResponse</code>
- <code title="put /browsers/{id_or_name}/fs/move">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">move</a>(idOrName, { ...params }) -> void</code>
- <code title="get /browsers/{id_or_name}/fs/read_file">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">readFile</a>(idOrName, { ...params }) -> Response</code>
- <code title="put /browsers/{id_or_name}/fs/set_file_permissions">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">setFilePermissions</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/fs/upload">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">upload</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/fs/upload_zip">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">uploadZip</a>(idOrName, { ...params }) -> void</code>
- <code title="put /browsers/{id_or_name}/fs/write_file">client.browsers.fs.<a href="./src/resources/browsers/fs/fs.ts">writeFile</a>(idOrName, contents, { ...params }) -> void</code>

### Watch

Types:

- <code><a href="./src/resources/browsers/fs/watch.ts">WatchEventsResponse</a></code>
- <code><a href="./src/resources/browsers/fs/watch.ts">WatchStartResponse</a></code>

Methods:

- <code title="get /browsers/{id_or_name}/fs/watch/{watch_id}/events">client.browsers.fs.watch.<a href="./src/resources/browsers/fs/watch.ts">events</a>(watchID, { ...params }) -> WatchEventsResponse</code>
- <code title="post /browsers/{id_or_name}/fs/watch">client.browsers.fs.watch.<a href="./src/resources/browsers/fs/watch.ts">start</a>(idOrName, { ...params }) -> WatchStartResponse</code>
- <code title="delete /browsers/{id_or_name}/fs/watch/{watch_id}">client.browsers.fs.watch.<a href="./src/resources/browsers/fs/watch.ts">stop</a>(watchID, { ...params }) -> void</code>

## Process

Types:

- <code><a href="./src/resources/browsers/process.ts">ProcessExecResponse</a></code>
- <code><a href="./src/resources/browsers/process.ts">ProcessKillResponse</a></code>
- <code><a href="./src/resources/browsers/process.ts">ProcessResizeResponse</a></code>
- <code><a href="./src/resources/browsers/process.ts">ProcessSpawnResponse</a></code>
- <code><a href="./src/resources/browsers/process.ts">ProcessStatusResponse</a></code>
- <code><a href="./src/resources/browsers/process.ts">ProcessStdinResponse</a></code>
- <code><a href="./src/resources/browsers/process.ts">ProcessStdoutStreamResponse</a></code>

Methods:

- <code title="post /browsers/{id_or_name}/process/exec">client.browsers.process.<a href="./src/resources/browsers/process.ts">exec</a>(idOrName, { ...params }) -> ProcessExecResponse</code>
- <code title="post /browsers/{id_or_name}/process/{process_id}/kill">client.browsers.process.<a href="./src/resources/browsers/process.ts">kill</a>(processID, { ...params }) -> ProcessKillResponse</code>
- <code title="post /browsers/{id_or_name}/process/{process_id}/resize">client.browsers.process.<a href="./src/resources/browsers/process.ts">resize</a>(processID, { ...params }) -> ProcessResizeResponse</code>
- <code title="post /browsers/{id_or_name}/process/spawn">client.browsers.process.<a href="./src/resources/browsers/process.ts">spawn</a>(idOrName, { ...params }) -> ProcessSpawnResponse</code>
- <code title="get /browsers/{id_or_name}/process/{process_id}/status">client.browsers.process.<a href="./src/resources/browsers/process.ts">status</a>(processID, { ...params }) -> ProcessStatusResponse</code>
- <code title="post /browsers/{id_or_name}/process/{process_id}/stdin">client.browsers.process.<a href="./src/resources/browsers/process.ts">stdin</a>(processID, { ...params }) -> ProcessStdinResponse</code>
- <code title="get /browsers/{id_or_name}/process/{process_id}/stdout/stream">client.browsers.process.<a href="./src/resources/browsers/process.ts">stdoutStream</a>(processID, { ...params }) -> ProcessStdoutStreamResponse</code>

## Logs

Methods:

- <code title="get /browsers/{id_or_name}/logs/stream">client.browsers.logs.<a href="./src/resources/browsers/logs.ts">stream</a>(idOrName, { ...params }) -> LogEvent</code>

## Computer

Types:

- <code><a href="./src/resources/browsers/computer.ts">ComputerGetMousePositionResponse</a></code>
- <code><a href="./src/resources/browsers/computer.ts">ComputerReadClipboardResponse</a></code>
- <code><a href="./src/resources/browsers/computer.ts">ComputerSetCursorVisibilityResponse</a></code>

Methods:

- <code title="post /browsers/{id_or_name}/computer/batch">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">batch</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/screenshot">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">captureScreenshot</a>(idOrName, { ...params }) -> Response</code>
- <code title="post /browsers/{id_or_name}/computer/click_mouse">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">clickMouse</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/drag_mouse">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">dragMouse</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/get_mouse_position">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">getMousePosition</a>(idOrName) -> ComputerGetMousePositionResponse</code>
- <code title="post /browsers/{id_or_name}/computer/move_mouse">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">moveMouse</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/press_key">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">pressKey</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/clipboard/read">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">readClipboard</a>(idOrName) -> ComputerReadClipboardResponse</code>
- <code title="post /browsers/{id_or_name}/computer/scroll">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">scroll</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/cursor">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">setCursorVisibility</a>(idOrName, { ...params }) -> ComputerSetCursorVisibilityResponse</code>
- <code title="post /browsers/{id_or_name}/computer/type">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">typeText</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browsers/{id_or_name}/computer/clipboard/write">client.browsers.computer.<a href="./src/resources/browsers/computer.ts">writeClipboard</a>(idOrName, { ...params }) -> void</code>

## Playwright

Types:

- <code><a href="./src/resources/browsers/playwright/playwright.ts">ExecutorLimitError</a></code>
- <code><a href="./src/resources/browsers/playwright/playwright.ts">Tab</a></code>
- <code><a href="./src/resources/browsers/playwright/playwright.ts">PlaywrightExecuteResponse</a></code>

Methods:

- <code title="post /browsers/{id_or_name}/playwright/execute">client.browsers.playwright.<a href="./src/resources/browsers/playwright/playwright.ts">execute</a>(idOrName, { ...params }) -> PlaywrightExecuteResponse</code>

### Executors

Types:

- <code><a href="./src/resources/browsers/playwright/executors.ts">Executor</a></code>
- <code><a href="./src/resources/browsers/playwright/executors.ts">ExecutorList</a></code>

Methods:

- <code title="get /browsers/{id_or_name}/playwright/executors">client.browsers.playwright.executors.<a href="./src/resources/browsers/playwright/executors.ts">list</a>(idOrName) -> ExecutorList</code>
- <code title="delete /browsers/{id_or_name}/playwright/executors/{name}">client.browsers.playwright.executors.<a href="./src/resources/browsers/playwright/executors.ts">delete</a>(name, { ...params }) -> void</code>

## Webmcp

Types:

- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">CustomToolSource</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">InvocationFailure</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">InvocationResult</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">InvokeRequest</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">Tool</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">ToolAnnotations</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">ToolFrame</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">ToolMetadata</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">ToolSource</a></code>
- <code><a href="./src/resources/browsers/webmcp/webmcp.ts">ToolsResponse</a></code>

Methods:

- <code title="post /browsers/{id_or_name}/webmcp/invoke">client.browsers.webmcp.<a href="./src/resources/browsers/webmcp/webmcp.ts">invokeTool</a>(idOrName, { ...params }) -> InvocationResult</code>
- <code title="get /browsers/{id_or_name}/webmcp/tools">client.browsers.webmcp.<a href="./src/resources/browsers/webmcp/webmcp.ts">listTools</a>(idOrName, { ...params }) -> ToolsResponse</code>

### CustomTools

Types:

- <code><a href="./src/resources/browsers/webmcp/custom-tools.ts">AddRequest</a></code>
- <code><a href="./src/resources/browsers/webmcp/custom-tools.ts">CustomToolsResponse</a></code>
- <code><a href="./src/resources/browsers/webmcp/custom-tools.ts">Definition</a></code>
- <code><a href="./src/resources/browsers/webmcp/custom-tools.ts">Match</a></code>

Methods:

- <code title="get /browsers/{id_or_name}/webmcp/custom-tools">client.browsers.webmcp.customTools.<a href="./src/resources/browsers/webmcp/custom-tools.ts">list</a>(idOrName) -> CustomToolsResponse</code>
- <code title="post /browsers/{id_or_name}/webmcp/custom-tools">client.browsers.webmcp.customTools.<a href="./src/resources/browsers/webmcp/custom-tools.ts">add</a>(idOrName, { ...params }) -> CustomToolsResponse</code>
- <code title="delete /browsers/{id_or_name}/webmcp/custom-tools/{id}">client.browsers.webmcp.customTools.<a href="./src/resources/browsers/webmcp/custom-tools.ts">remove</a>(id, { ...params }) -> void</code>

# Profiles

Methods:

- <code title="post /profiles">client.profiles.<a href="./src/resources/profiles.ts">create</a>({ ...params }) -> Profile</code>
- <code title="get /profiles/{id_or_name}">client.profiles.<a href="./src/resources/profiles.ts">retrieve</a>(idOrName) -> Profile</code>
- <code title="patch /profiles/{id_or_name}">client.profiles.<a href="./src/resources/profiles.ts">update</a>(idOrName, { ...params }) -> Profile</code>
- <code title="get /profiles">client.profiles.<a href="./src/resources/profiles.ts">list</a>({ ...params }) -> ProfilesOffsetPagination</code>
- <code title="delete /profiles/{id_or_name}">client.profiles.<a href="./src/resources/profiles.ts">delete</a>(idOrName) -> void</code>
- <code title="get /profiles/{id_or_name}/download">client.profiles.<a href="./src/resources/profiles.ts">download</a>(idOrName, { ...params }) -> Response</code>

# Tasks

Types:

- <code><a href="./src/resources/tasks.ts">Task</a></code>
- <code><a href="./src/resources/tasks.ts">TaskMetadata</a></code>

Methods:

- <code title="post /tasks">client.tasks.<a href="./src/resources/tasks.ts">create</a>({ ...params }) -> Task</code>
- <code title="get /tasks/{id}">client.tasks.<a href="./src/resources/tasks.ts">retrieve</a>(id) -> Task</code>
- <code title="get /tasks">client.tasks.<a href="./src/resources/tasks.ts">list</a>({ ...params }) -> TasksOffsetPagination</code>
- <code title="post /tasks/{id}/browsers">client.tasks.<a href="./src/resources/tasks.ts">linkBrowsers</a>(id, { ...params }) -> Task</code>

# Reports

Types:

- <code><a href="./src/resources/reports.ts">Report</a></code>
- <code><a href="./src/resources/reports.ts">ReportQueryResponse</a></code>

Methods:

- <code title="post /reports">client.reports.<a href="./src/resources/reports.ts">create</a>({ ...params }) -> Report</code>
- <code title="get /reports/{id}">client.reports.<a href="./src/resources/reports.ts">retrieve</a>(id) -> Report</code>
- <code title="get /reports">client.reports.<a href="./src/resources/reports.ts">list</a>({ ...params }) -> ReportsOffsetPagination</code>
- <code title="post /reports/query">client.reports.<a href="./src/resources/reports.ts">query</a>({ ...params }) -> ReportQueryResponse</code>

# ReportTypes

Types:

- <code><a href="./src/resources/report-types/report-types.ts">ReportType</a></code>
- <code><a href="./src/resources/report-types/report-types.ts">ReportTypeSummary</a></code>
- <code><a href="./src/resources/report-types/report-types.ts">ReportTypeVersionSummary</a></code>

Methods:

- <code title="get /report_types/{type}">client.reportTypes.<a href="./src/resources/report-types/report-types.ts">retrieve</a>(type) -> ReportType</code>
- <code title="get /report_types">client.reportTypes.<a href="./src/resources/report-types/report-types.ts">list</a>({ ...params }) -> ReportTypeSummariesOffsetPagination</code>

## Versions

Types:

- <code><a href="./src/resources/report-types/versions.ts">ReportTypeVersion</a></code>

Methods:

- <code title="get /report_types/{type}/versions/{version}">client.reportTypes.versions.<a href="./src/resources/report-types/versions.ts">retrieve</a>(version, { ...params }) -> ReportTypeVersion</code>

# Auth

## Context

Types:

- <code><a href="./src/resources/auth/context.ts">AuthContext</a></code>
- <code><a href="./src/resources/auth/context.ts">AuthContextWorkloadIdentity</a></code>

Methods:

- <code title="get /auth/context">client.auth.context.<a href="./src/resources/auth/context.ts">retrieve</a>() -> AuthContext</code>

## Connections

Types:

- <code><a href="./src/resources/auth/connections.ts">LoginResponse</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuth</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthBrowserConfig</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthBrowserLocation</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthCreateRequest</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthErrorCode</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthHealthCheckEvidence</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthHealthCheckResult</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthHealthCheckSummary</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthPhase</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthTimelineEvent</a></code>
- <code><a href="./src/resources/auth/connections.ts">ManagedAuthUpdateRequest</a></code>
- <code><a href="./src/resources/auth/connections.ts">SubmitFieldsRequest</a></code>
- <code><a href="./src/resources/auth/connections.ts">SubmitFieldsResponse</a></code>
- <code><a href="./src/resources/auth/connections.ts">ConnectionFollowResponse</a></code>

Methods:

- <code title="post /auth/connections">client.auth.connections.<a href="./src/resources/auth/connections.ts">create</a>({ ...params }) -> ManagedAuth</code>
- <code title="get /auth/connections/{id}">client.auth.connections.<a href="./src/resources/auth/connections.ts">retrieve</a>(id) -> ManagedAuth</code>
- <code title="patch /auth/connections/{id}">client.auth.connections.<a href="./src/resources/auth/connections.ts">update</a>(id, { ...params }) -> ManagedAuth</code>
- <code title="get /auth/connections">client.auth.connections.<a href="./src/resources/auth/connections.ts">list</a>({ ...params }) -> ManagedAuthsOffsetPagination</code>
- <code title="delete /auth/connections/{id}">client.auth.connections.<a href="./src/resources/auth/connections.ts">delete</a>(id) -> void</code>
- <code title="get /auth/connections/{id}/events">client.auth.connections.<a href="./src/resources/auth/connections.ts">follow</a>(id) -> ConnectionFollowResponse</code>
- <code title="post /auth/connections/{id}/login">client.auth.connections.<a href="./src/resources/auth/connections.ts">login</a>(id, { ...params }) -> LoginResponse</code>
- <code title="post /auth/connections/{id}/submit">client.auth.connections.<a href="./src/resources/auth/connections.ts">submit</a>(id, { ...params }) -> SubmitFieldsResponse</code>
- <code title="get /auth/connections/{id}/timeline">client.auth.connections.<a href="./src/resources/auth/connections.ts">timeline</a>(id, { ...params }) -> ManagedAuthTimelineEventsOffsetPagination</code>

# Telemetry

## Destinations

Types:

- <code><a href="./src/resources/telemetry/destinations.ts">OtlpDestination</a></code>

Methods:

- <code title="post /telemetry/destinations">client.telemetry.destinations.<a href="./src/resources/telemetry/destinations.ts">create</a>({ ...params }) -> OtlpDestination</code>
- <code title="get /telemetry/destinations/{id_or_name}">client.telemetry.destinations.<a href="./src/resources/telemetry/destinations.ts">retrieve</a>(idOrName) -> OtlpDestination</code>
- <code title="patch /telemetry/destinations/{id_or_name}">client.telemetry.destinations.<a href="./src/resources/telemetry/destinations.ts">update</a>(idOrName, { ...params }) -> OtlpDestination</code>
- <code title="get /telemetry/destinations">client.telemetry.destinations.<a href="./src/resources/telemetry/destinations.ts">list</a>({ ...params }) -> OtlpDestinationsOffsetPagination</code>
- <code title="delete /telemetry/destinations/{id_or_name}">client.telemetry.destinations.<a href="./src/resources/telemetry/destinations.ts">delete</a>(idOrName) -> void</code>

# Proxies

Types:

- <code><a href="./src/resources/proxies.ts">ProxyCreateResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyRetrieveResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyUpdateResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyListResponse</a></code>
- <code><a href="./src/resources/proxies.ts">ProxyCheckResponse</a></code>

Methods:

- <code title="post /proxies">client.proxies.<a href="./src/resources/proxies.ts">create</a>({ ...params }) -> ProxyCreateResponse</code>
- <code title="get /proxies/{id_or_name}">client.proxies.<a href="./src/resources/proxies.ts">retrieve</a>(idOrName) -> ProxyRetrieveResponse</code>
- <code title="patch /proxies/{id_or_name}">client.proxies.<a href="./src/resources/proxies.ts">update</a>(idOrName, { ...params }) -> ProxyUpdateResponse</code>
- <code title="get /proxies">client.proxies.<a href="./src/resources/proxies.ts">list</a>({ ...params }) -> ProxyListResponsesPageTokenPagination</code>
- <code title="delete /proxies/{id_or_name}">client.proxies.<a href="./src/resources/proxies.ts">delete</a>(idOrName) -> void</code>
- <code title="post /proxies/{id_or_name}/check">client.proxies.<a href="./src/resources/proxies.ts">check</a>(idOrName, { ...params }) -> ProxyCheckResponse</code>

# ProxyIPs

Types:

- <code><a href="./src/resources/proxy-ips.ts">ProxyIP</a></code>
- <code><a href="./src/resources/proxy-ips.ts">ProxyIPDetail</a></code>

Methods:

- <code title="get /proxy_ips/{ip_address}">client.proxyIPs.<a href="./src/resources/proxy-ips.ts">retrieve</a>(ipAddress) -> ProxyIPDetail</code>
- <code title="get /proxy_ips">client.proxyIPs.<a href="./src/resources/proxy-ips.ts">list</a>({ ...params }) -> ProxyIPsOffsetPagination</code>

# Extensions

Types:

- <code><a href="./src/resources/extensions.ts">ExtensionListResponse</a></code>
- <code><a href="./src/resources/extensions.ts">ExtensionGetResponse</a></code>
- <code><a href="./src/resources/extensions.ts">ExtensionUploadResponse</a></code>

Methods:

- <code title="get /extensions">client.extensions.<a href="./src/resources/extensions.ts">list</a>({ ...params }) -> ExtensionListResponsesOffsetPagination</code>
- <code title="delete /extensions/{id_or_name}">client.extensions.<a href="./src/resources/extensions.ts">delete</a>(idOrName) -> void</code>
- <code title="get /extensions/{id_or_name}">client.extensions.<a href="./src/resources/extensions.ts">download</a>(idOrName) -> Response</code>
- <code title="get /extensions/from_chrome_store">client.extensions.<a href="./src/resources/extensions.ts">downloadFromChromeStore</a>({ ...params }) -> Response</code>
- <code title="get /extensions/{id_or_name}/metadata">client.extensions.<a href="./src/resources/extensions.ts">get</a>(idOrName) -> ExtensionGetResponse</code>
- <code title="post /extensions">client.extensions.<a href="./src/resources/extensions.ts">upload</a>({ ...params }) -> ExtensionUploadResponse</code>

# BrowserPools

Types:

- <code><a href="./src/resources/browser-pools.ts">BrowserPool</a></code>
- <code><a href="./src/resources/browser-pools.ts">BrowserPoolAcquireResponse</a></code>

Methods:

- <code title="post /browser_pools">client.browserPools.<a href="./src/resources/browser-pools.ts">create</a>({ ...params }) -> BrowserPool</code>
- <code title="get /browser_pools/{id_or_name}">client.browserPools.<a href="./src/resources/browser-pools.ts">retrieve</a>(idOrName) -> BrowserPool</code>
- <code title="patch /browser_pools/{id_or_name}">client.browserPools.<a href="./src/resources/browser-pools.ts">update</a>(idOrName, { ...params }) -> BrowserPool</code>
- <code title="get /browser_pools">client.browserPools.<a href="./src/resources/browser-pools.ts">list</a>({ ...params }) -> BrowserPoolsOffsetPagination</code>
- <code title="delete /browser_pools/{id_or_name}">client.browserPools.<a href="./src/resources/browser-pools.ts">delete</a>(idOrName, { ...params }) -> void</code>
- <code title="post /browser_pools/{id_or_name}/acquire">client.browserPools.<a href="./src/resources/browser-pools.ts">acquire</a>(idOrName, { ...params }) -> BrowserPoolAcquireResponse</code>
- <code title="post /browser_pools/{id_or_name}/flush">client.browserPools.<a href="./src/resources/browser-pools.ts">flush</a>(idOrName) -> void</code>
- <code title="post /browser_pools/{id_or_name}/release">client.browserPools.<a href="./src/resources/browser-pools.ts">release</a>(idOrName, { ...params }) -> void</code>

# VaultProviderConfigs

Types:

- <code><a href="./src/resources/vault-provider-configs.ts">VaultProviderConfig</a></code>

Methods:

- <code title="post /vault-provider-configs">client.vaultProviderConfigs.<a href="./src/resources/vault-provider-configs.ts">create</a>({ ...params }) -> VaultProviderConfig</code>
- <code title="get /vault-provider-configs/{id_or_name}">client.vaultProviderConfigs.<a href="./src/resources/vault-provider-configs.ts">retrieve</a>(idOrName) -> VaultProviderConfig</code>
- <code title="patch /vault-provider-configs/{id_or_name}">client.vaultProviderConfigs.<a href="./src/resources/vault-provider-configs.ts">update</a>(idOrName, { ...params }) -> VaultProviderConfig</code>
- <code title="get /vault-provider-configs">client.vaultProviderConfigs.<a href="./src/resources/vault-provider-configs.ts">list</a>({ ...params }) -> VaultProviderConfigsOffsetPagination</code>
- <code title="delete /vault-provider-configs/{id_or_name}">client.vaultProviderConfigs.<a href="./src/resources/vault-provider-configs.ts">delete</a>(idOrName) -> void</code>

# Vaults

Types:

- <code><a href="./src/resources/vaults/vaults.ts">Vault</a></code>
- <code><a href="./src/resources/vaults/vaults.ts">VaultEcEncryptionKey</a></code>
- <code><a href="./src/resources/vaults/vaults.ts">VaultEncryptionKey</a></code>
- <code><a href="./src/resources/vaults/vaults.ts">VaultHpkeEncryptionKey</a></code>
- <code><a href="./src/resources/vaults/vaults.ts">VaultRsaEncryptionKey</a></code>

Methods:

- <code title="get /vaults/{id_or_name}">client.vaults.<a href="./src/resources/vaults/vaults.ts">retrieve</a>(idOrName) -> Vault</code>
- <code title="get /vaults">client.vaults.<a href="./src/resources/vaults/vaults.ts">list</a>({ ...params }) -> VaultsOffsetPagination</code>
- <code title="delete /vaults/{id_or_name}">client.vaults.<a href="./src/resources/vaults/vaults.ts">delete</a>(idOrName) -> void</code>
- <code title="get /vaults/{id_or_name}/encryption_key">client.vaults.<a href="./src/resources/vaults/vaults.ts">retrieveEncryptionKey</a>(idOrName, { ...params }) -> VaultEncryptionKey</code>
- <code title="post /vaults">client.vaults.<a href="./src/resources/vaults/vaults.ts">upsert</a>({ ...params }) -> Vault</code>

## Items

Types:

- <code><a href="./src/resources/vaults/items.ts">AddPaymentMethodVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">AddPaymentMethodVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">AgentcardCheckoutAuthorization</a></code>
- <code><a href="./src/resources/vaults/items.ts">AgentcardCheckoutPreparation</a></code>
- <code><a href="./src/resources/vaults/items.ts">AgentcardPreparedProcessor</a></code>
- <code><a href="./src/resources/vaults/items.ts">ArmPasskeyVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">AuthorizeVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">CardVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">CardVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">CollectVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">ConfirmTransactionVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialAccountVaultItem</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialAccountVaultItemRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialCollectionAction</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultFieldDefinition</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultFieldDefinitionInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultFieldInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultFieldState</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultFieldType</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultFieldUpdate</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItem</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItemRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItemSpecInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItemSpecUpdate</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">CredentialVaultItemUpdateRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">DisarmPasskeyVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">FillVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">FillVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelCardState</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelCardVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelCredentialVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelCredentialVaultItemSpecInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelCredentialVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelPaymentRequestVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelSingleUseCard</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelWalletState</a></code>
- <code><a href="./src/resources/vaults/items.ts">KernelWalletVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">LinkBalanceSetupVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">LinkBalanceSetupVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">LinkShippingAddress</a></code>
- <code><a href="./src/resources/vaults/items.ts">LinkUserInfo</a></code>
- <code><a href="./src/resources/vaults/items.ts">ManagedAuthCredentialVaultField</a></code>
- <code><a href="./src/resources/vaults/items.ts">ManagedAuthCredentialVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">ManagedAuthCredentialVaultItemSpecInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">ManagedAuthCredentialVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordCredentialAccountSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordCredentialAccountState</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordCredentialVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordCredentialVaultItemSpecInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordCredentialVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordFillVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordFillVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordOAuthAction</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordRecoverVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">OnePasswordRequestAccessVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">PasskeyVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">PaymentRequestVaultItem</a></code>
- <code><a href="./src/resources/vaults/items.ts">PaymentRequestVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">PaymentRequestVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">PrepareCheckoutVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">RegisterPasskeyVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">RemovePaymentMethodVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">RemovePaymentMethodVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">RestartVerificationVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">ShopPayCardState</a></code>
- <code><a href="./src/resources/vaults/items.ts">ShopPayCardVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">ShopPayWalletState</a></code>
- <code><a href="./src/resources/vaults/items.ts">ShopPayWalletVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">SingleUseCardBillingAddress</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultCardAliases</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultCardFillField</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultCheckoutContext</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultFillField</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultFillFieldResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultItem</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultItemAction</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultItemEvent</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultItemOperationResponse</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultPaymentMethod</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultPaymentMethodAmount</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultPaymentMethodBalance</a></code>
- <code><a href="./src/resources/vaults/items.ts">VaultWebmcpBinding</a></code>
- <code><a href="./src/resources/vaults/items.ts">VgsCardInput</a></code>
- <code><a href="./src/resources/vaults/items.ts">VgsCardState</a></code>
- <code><a href="./src/resources/vaults/items.ts">VgsCardVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">VgsWalletState</a></code>
- <code><a href="./src/resources/vaults/items.ts">VgsWalletVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">WalletVaultItemSpec</a></code>
- <code><a href="./src/resources/vaults/items.ts">WalletVaultItemState</a></code>
- <code><a href="./src/resources/vaults/items.ts">WebmcpInvokeVaultItemOperationRequest</a></code>
- <code><a href="./src/resources/vaults/items.ts">WebmcpInvokeVaultItemOperationResult</a></code>
- <code><a href="./src/resources/vaults/items.ts">ItemListResponse</a></code>
- <code><a href="./src/resources/vaults/items.ts">ItemEventsResponse</a></code>

Methods:

- <code title="get /vaults/{id_or_name}/items/{key}">client.vaults.items.<a href="./src/resources/vaults/items.ts">retrieve</a>(key, { ...params }) -> VaultItem</code>
- <code title="patch /vaults/{id_or_name}/items/{key}">client.vaults.items.<a href="./src/resources/vaults/items.ts">update</a>(key, { ...params }) -> VaultItem</code>
- <code title="get /vaults/{id_or_name}/items">client.vaults.items.<a href="./src/resources/vaults/items.ts">list</a>(idOrName) -> ItemListResponse</code>
- <code title="delete /vaults/{id_or_name}/items/{key}">client.vaults.items.<a href="./src/resources/vaults/items.ts">delete</a>(key, { ...params }) -> void</code>
- <code title="get /vaults/{id_or_name}/items/{key}/events">client.vaults.items.<a href="./src/resources/vaults/items.ts">events</a>(key, { ...params }) -> ItemEventsResponse</code>
- <code title="post /vaults/{id_or_name}/items/{key}/operations">client.vaults.items.<a href="./src/resources/vaults/items.ts">performOperation</a>(key, { ...params }) -> VaultItemOperationResponse</code>
- <code title="put /vaults/{id_or_name}/items/{key}">client.vaults.items.<a href="./src/resources/vaults/items.ts">upsert</a>(key, { ...params }) -> VaultItem</code>

# Credentials

Types:

- <code><a href="./src/resources/credentials.ts">CreateCredentialRequest</a></code>
- <code><a href="./src/resources/credentials.ts">Credential</a></code>
- <code><a href="./src/resources/credentials.ts">UpdateCredentialRequest</a></code>
- <code><a href="./src/resources/credentials.ts">CredentialTotpCodeResponse</a></code>

Methods:

- <code title="post /credentials">client.credentials.<a href="./src/resources/credentials.ts">create</a>({ ...params }) -> Credential</code>
- <code title="get /credentials/{id_or_name}">client.credentials.<a href="./src/resources/credentials.ts">retrieve</a>(idOrName) -> Credential</code>
- <code title="patch /credentials/{id_or_name}">client.credentials.<a href="./src/resources/credentials.ts">update</a>(idOrName, { ...params }) -> Credential</code>
- <code title="get /credentials">client.credentials.<a href="./src/resources/credentials.ts">list</a>({ ...params }) -> CredentialsOffsetPagination</code>
- <code title="delete /credentials/{id_or_name}">client.credentials.<a href="./src/resources/credentials.ts">delete</a>(idOrName) -> void</code>
- <code title="get /credentials/{id_or_name}/totp-code">client.credentials.<a href="./src/resources/credentials.ts">totpCode</a>(idOrName) -> CredentialTotpCodeResponse</code>

# Projects

Types:

- <code><a href="./src/resources/projects/projects.ts">CreateProjectRequest</a></code>
- <code><a href="./src/resources/projects/projects.ts">Project</a></code>
- <code><a href="./src/resources/projects/projects.ts">UpdateProjectRequest</a></code>

Methods:

- <code title="post /org/projects">client.projects.<a href="./src/resources/projects/projects.ts">create</a>({ ...params }) -> Project</code>
- <code title="get /org/projects/{id_or_name}">client.projects.<a href="./src/resources/projects/projects.ts">retrieve</a>(idOrName) -> Project</code>
- <code title="patch /org/projects/{id_or_name}">client.projects.<a href="./src/resources/projects/projects.ts">update</a>(idOrName, { ...params }) -> Project</code>
- <code title="get /org/projects">client.projects.<a href="./src/resources/projects/projects.ts">list</a>({ ...params }) -> ProjectsOffsetPagination</code>
- <code title="delete /org/projects/{id_or_name}">client.projects.<a href="./src/resources/projects/projects.ts">delete</a>(idOrName) -> void</code>

## Limits

Types:

- <code><a href="./src/resources/projects/limits.ts">ProjectLimits</a></code>
- <code><a href="./src/resources/projects/limits.ts">UpdateProjectLimitsRequest</a></code>

Methods:

- <code title="get /org/projects/{id_or_name}/limits">client.projects.limits.<a href="./src/resources/projects/limits.ts">retrieve</a>(idOrName) -> ProjectLimits</code>
- <code title="patch /org/projects/{id_or_name}/limits">client.projects.limits.<a href="./src/resources/projects/limits.ts">update</a>(idOrName, { ...params }) -> ProjectLimits</code>

## Usage

Types:

- <code><a href="./src/resources/projects/usage.ts">ProjectUsage</a></code>

Methods:

- <code title="get /org/projects/{id_or_name}/usage">client.projects.usage.<a href="./src/resources/projects/usage.ts">retrieve</a>(idOrName) -> ProjectUsage</code>

# Organization

## Entitlements

Types:

- <code><a href="./src/resources/organization/entitlements.ts">OrgEntitlements</a></code>

Methods:

- <code title="get /org/entitlements">client.organization.entitlements.<a href="./src/resources/organization/entitlements.ts">retrieve</a>() -> OrgEntitlements</code>

## Limits

Types:

- <code><a href="./src/resources/organization/limits.ts">OrgLimits</a></code>
- <code><a href="./src/resources/organization/limits.ts">UpdateOrgLimitsRequest</a></code>

Methods:

- <code title="get /org/limits">client.organization.limits.<a href="./src/resources/organization/limits.ts">retrieve</a>() -> OrgLimits</code>
- <code title="patch /org/limits">client.organization.limits.<a href="./src/resources/organization/limits.ts">update</a>({ ...params }) -> OrgLimits</code>

## Usage

Types:

- <code><a href="./src/resources/organization/usage.ts">OrgUsage</a></code>
- <code><a href="./src/resources/organization/usage.ts">SpendingCapStatus</a></code>
- <code><a href="./src/resources/organization/usage.ts">UsageCredits</a></code>
- <code><a href="./src/resources/organization/usage.ts">UsageMeter</a></code>
- <code><a href="./src/resources/organization/usage.ts">UsagePeriod</a></code>

Methods:

- <code title="get /org/usage">client.organization.usage.<a href="./src/resources/organization/usage.ts">retrieve</a>() -> OrgUsage</code>

# AuditLogs

Types:

- <code><a href="./src/resources/audit-logs/audit-logs.ts">AuditLogEntry</a></code>

Methods:

- <code title="get /audit-logs">client.auditLogs.<a href="./src/resources/audit-logs/audit-logs.ts">list</a>({ ...params }) -> AuditLogEntriesPageTokenPagination</code>
- <code title="get /audit-logs/export/chunk">client.auditLogs.<a href="./src/resources/audit-logs/audit-logs.ts">exportChunk</a>({ ...params }) -> Response</code>

## ExportDestinations

Types:

- <code><a href="./src/resources/audit-logs/export-destinations.ts">AuditLogExportDestination</a></code>
- <code><a href="./src/resources/audit-logs/export-destinations.ts">AuditLogExportDestinationTestResult</a></code>
- <code><a href="./src/resources/audit-logs/export-destinations.ts">CreateAuditLogExportDestinationRequest</a></code>
- <code><a href="./src/resources/audit-logs/export-destinations.ts">UpdateAuditLogExportDestinationRequest</a></code>

Methods:

- <code title="post /audit-logs/export/destinations">client.auditLogs.exportDestinations.<a href="./src/resources/audit-logs/export-destinations.ts">create</a>({ ...params }) -> AuditLogExportDestination</code>
- <code title="get /audit-logs/export/destinations/{id}">client.auditLogs.exportDestinations.<a href="./src/resources/audit-logs/export-destinations.ts">retrieve</a>(id) -> AuditLogExportDestination</code>
- <code title="patch /audit-logs/export/destinations/{id}">client.auditLogs.exportDestinations.<a href="./src/resources/audit-logs/export-destinations.ts">update</a>(id, { ...params }) -> AuditLogExportDestination</code>
- <code title="get /audit-logs/export/destinations">client.auditLogs.exportDestinations.<a href="./src/resources/audit-logs/export-destinations.ts">list</a>({ ...params }) -> AuditLogExportDestinationsOffsetPagination</code>
- <code title="delete /audit-logs/export/destinations/{id}">client.auditLogs.exportDestinations.<a href="./src/resources/audit-logs/export-destinations.ts">delete</a>(id) -> void</code>
- <code title="post /audit-logs/export/destinations/{id}/test">client.auditLogs.exportDestinations.<a href="./src/resources/audit-logs/export-destinations.ts">test</a>(id) -> AuditLogExportDestinationTestResult</code>

# APIKeys

Types:

- <code><a href="./src/resources/api-keys.ts">APIKey</a></code>
- <code><a href="./src/resources/api-keys.ts">APIKeyPrincipal</a></code>
- <code><a href="./src/resources/api-keys.ts">CreatedAPIKey</a></code>

Methods:

- <code title="post /org/api_keys">client.apiKeys.<a href="./src/resources/api-keys.ts">create</a>({ ...params }) -> CreatedAPIKey</code>
- <code title="get /org/api_keys/{id}">client.apiKeys.<a href="./src/resources/api-keys.ts">retrieve</a>(id, { ...params }) -> APIKey</code>
- <code title="patch /org/api_keys/{id}">client.apiKeys.<a href="./src/resources/api-keys.ts">update</a>(id, { ...params }) -> APIKey</code>
- <code title="get /org/api_keys">client.apiKeys.<a href="./src/resources/api-keys.ts">list</a>({ ...params }) -> APIKeysOffsetPagination</code>
- <code title="delete /org/api_keys/{id}">client.apiKeys.<a href="./src/resources/api-keys.ts">delete</a>(id) -> void</code>
- <code title="post /org/api_keys/{id}/rotate">client.apiKeys.<a href="./src/resources/api-keys.ts">rotate</a>(id, { ...params }) -> CreatedAPIKey</code>

# ServiceAccounts

Types:

- <code><a href="./src/resources/service-accounts.ts">ServiceAccount</a></code>
- <code><a href="./src/resources/service-accounts.ts">ServiceAccountConfig</a></code>

Methods:

- <code title="post /org/service_accounts">client.serviceAccounts.<a href="./src/resources/service-accounts.ts">create</a>({ ...params }) -> ServiceAccount</code>
- <code title="get /org/service_accounts/{id}">client.serviceAccounts.<a href="./src/resources/service-accounts.ts">retrieve</a>(id) -> ServiceAccount</code>
- <code title="patch /org/service_accounts/{id}">client.serviceAccounts.<a href="./src/resources/service-accounts.ts">update</a>(id, { ...params }) -> ServiceAccount</code>
- <code title="get /org/service_accounts">client.serviceAccounts.<a href="./src/resources/service-accounts.ts">list</a>({ ...params }) -> ServiceAccountsOffsetPagination</code>
- <code title="delete /org/service_accounts/{id}">client.serviceAccounts.<a href="./src/resources/service-accounts.ts">delete</a>(id) -> void</code>

# WorkloadIdentityIssuers

Types:

- <code><a href="./src/resources/workload-identity-issuers.ts">WorkloadIdentityIssuer</a></code>
- <code><a href="./src/resources/workload-identity-issuers.ts">WorkloadIdentityIssuerConfig</a></code>
- <code><a href="./src/resources/workload-identity-issuers.ts">WorkloadIdentityIssuerKeyCheck</a></code>
- <code><a href="./src/resources/workload-identity-issuers.ts">WorkloadIdentityKeySource</a></code>
- <code><a href="./src/resources/workload-identity-issuers.ts">WorkloadIdentityPresetType</a></code>
- <code><a href="./src/resources/workload-identity-issuers.ts">WorkloadIdentityTokenValidation</a></code>

Methods:

- <code title="post /org/workload_identity_issuers">client.workloadIdentityIssuers.<a href="./src/resources/workload-identity-issuers.ts">create</a>({ ...params }) -> WorkloadIdentityIssuer</code>
- <code title="get /org/workload_identity_issuers/{id}">client.workloadIdentityIssuers.<a href="./src/resources/workload-identity-issuers.ts">retrieve</a>(id) -> WorkloadIdentityIssuer</code>
- <code title="patch /org/workload_identity_issuers/{id}">client.workloadIdentityIssuers.<a href="./src/resources/workload-identity-issuers.ts">update</a>(id, { ...params }) -> WorkloadIdentityIssuer</code>
- <code title="get /org/workload_identity_issuers">client.workloadIdentityIssuers.<a href="./src/resources/workload-identity-issuers.ts">list</a>({ ...params }) -> WorkloadIdentityIssuersOffsetPagination</code>
- <code title="delete /org/workload_identity_issuers/{id}">client.workloadIdentityIssuers.<a href="./src/resources/workload-identity-issuers.ts">delete</a>(id) -> void</code>
- <code title="post /org/workload_identity_issuers/{id}/verify">client.workloadIdentityIssuers.<a href="./src/resources/workload-identity-issuers.ts">verify</a>(id) -> WorkloadIdentityIssuerKeyCheck</code>

# WorkloadIdentityFederationRules

Types:

- <code><a href="./src/resources/workload-identity-federation-rules.ts">WorkloadIdentityAuthorization</a></code>
- <code><a href="./src/resources/workload-identity-federation-rules.ts">WorkloadIdentityFederationRule</a></code>
- <code><a href="./src/resources/workload-identity-federation-rules.ts">WorkloadIdentityFederationRuleConfig</a></code>
- <code><a href="./src/resources/workload-identity-federation-rules.ts">WorkloadIdentityMatch</a></code>
- <code><a href="./src/resources/workload-identity-federation-rules.ts">WorkloadIdentityTarget</a></code>

Methods:

- <code title="post /org/workload_identity_federation_rules">client.workloadIdentityFederationRules.<a href="./src/resources/workload-identity-federation-rules.ts">create</a>({ ...params }) -> WorkloadIdentityFederationRule</code>
- <code title="get /org/workload_identity_federation_rules/{id}">client.workloadIdentityFederationRules.<a href="./src/resources/workload-identity-federation-rules.ts">retrieve</a>(id) -> WorkloadIdentityFederationRule</code>
- <code title="patch /org/workload_identity_federation_rules/{id}">client.workloadIdentityFederationRules.<a href="./src/resources/workload-identity-federation-rules.ts">update</a>(id, { ...params }) -> WorkloadIdentityFederationRule</code>
- <code title="get /org/workload_identity_federation_rules">client.workloadIdentityFederationRules.<a href="./src/resources/workload-identity-federation-rules.ts">list</a>({ ...params }) -> WorkloadIdentityFederationRulesOffsetPagination</code>
- <code title="delete /org/workload_identity_federation_rules/{id}">client.workloadIdentityFederationRules.<a href="./src/resources/workload-identity-federation-rules.ts">delete</a>(id) -> void</code>

# WorkloadIdentityAuthenticationEvents

Types:

- <code><a href="./src/resources/workload-identity-authentication-events.ts">WorkloadIdentityAuthenticationEvent</a></code>

Methods:

- <code title="get /org/workload_identity_authentication_events">client.workloadIdentityAuthenticationEvents.<a href="./src/resources/workload-identity-authentication-events.ts">list</a>({ ...params }) -> WorkloadIdentityAuthenticationEventsOffsetPagination</code>

# EnterpriseManagedAuth

Types:

- <code><a href="./src/resources/enterprise-managed-auth/enterprise-managed-auth.ts">EnterpriseManagedAuthSettings</a></code>

Methods:

- <code title="get /org/enterprise_managed_auth">client.enterpriseManagedAuth.<a href="./src/resources/enterprise-managed-auth/enterprise-managed-auth.ts">retrieve</a>() -> EnterpriseManagedAuthSettings</code>
- <code title="patch /org/enterprise_managed_auth">client.enterpriseManagedAuth.<a href="./src/resources/enterprise-managed-auth/enterprise-managed-auth.ts">update</a>({ ...params }) -> EnterpriseManagedAuthSettings</code>

## Issuers

Types:

- <code><a href="./src/resources/enterprise-managed-auth/issuers.ts">EnterpriseManagedAuthIssuer</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/issuers.ts">EnterpriseManagedAuthIssuerKind</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/issuers.ts">EnterpriseManagedAuthIssuerProblem</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/issuers.ts">EnterpriseManagedAuthProjectScopeMode</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/issuers.ts">EnterpriseManagedAuthSSO</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/issuers.ts">EnterpriseManagedAuthSSOConfig</a></code>

Methods:

- <code title="post /org/enterprise_managed_auth/issuers">client.enterpriseManagedAuth.issuers.<a href="./src/resources/enterprise-managed-auth/issuers.ts">create</a>({ ...params }) -> EnterpriseManagedAuthIssuer</code>
- <code title="get /org/enterprise_managed_auth/issuers/{id}">client.enterpriseManagedAuth.issuers.<a href="./src/resources/enterprise-managed-auth/issuers.ts">retrieve</a>(id) -> EnterpriseManagedAuthIssuer</code>
- <code title="patch /org/enterprise_managed_auth/issuers/{id}">client.enterpriseManagedAuth.issuers.<a href="./src/resources/enterprise-managed-auth/issuers.ts">update</a>(id, { ...params }) -> EnterpriseManagedAuthIssuer</code>
- <code title="get /org/enterprise_managed_auth/issuers">client.enterpriseManagedAuth.issuers.<a href="./src/resources/enterprise-managed-auth/issuers.ts">list</a>({ ...params }) -> EnterpriseManagedAuthIssuersOffsetPagination</code>
- <code title="delete /org/enterprise_managed_auth/issuers/{id}">client.enterpriseManagedAuth.issuers.<a href="./src/resources/enterprise-managed-auth/issuers.ts">delete</a>(id) -> void</code>

## Connections

Types:

- <code><a href="./src/resources/enterprise-managed-auth/connections.ts">EnterpriseManagedAuthConnection</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/connections.ts">ConnectionListResponse</a></code>

Methods:

- <code title="get /org/enterprise_managed_auth/connections">client.enterpriseManagedAuth.connections.<a href="./src/resources/enterprise-managed-auth/connections.ts">list</a>() -> ConnectionListResponse</code>

## Permissions

Types:

- <code><a href="./src/resources/enterprise-managed-auth/permissions.ts">EnterpriseManagedAuthPermissionCatalog</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/permissions.ts">EnterpriseManagedAuthPermissionGroup</a></code>
- <code><a href="./src/resources/enterprise-managed-auth/permissions.ts">EnterpriseManagedAuthPermissionOption</a></code>

Methods:

- <code title="get /org/enterprise_managed_auth/permissions">client.enterpriseManagedAuth.permissions.<a href="./src/resources/enterprise-managed-auth/permissions.ts">retrieve</a>() -> EnterpriseManagedAuthPermissionCatalog</code>

# CredentialProviders

Types:

- <code><a href="./src/resources/credential-providers.ts">CreateCredentialProviderRequest</a></code>
- <code><a href="./src/resources/credential-providers.ts">CredentialProvider</a></code>
- <code><a href="./src/resources/credential-providers.ts">CredentialProviderItem</a></code>
- <code><a href="./src/resources/credential-providers.ts">CredentialProviderTestResult</a></code>
- <code><a href="./src/resources/credential-providers.ts">UpdateCredentialProviderRequest</a></code>
- <code><a href="./src/resources/credential-providers.ts">CredentialProviderListItemsResponse</a></code>

Methods:

- <code title="post /org/credential_providers">client.credentialProviders.<a href="./src/resources/credential-providers.ts">create</a>({ ...params }) -> CredentialProvider</code>
- <code title="get /org/credential_providers/{id}">client.credentialProviders.<a href="./src/resources/credential-providers.ts">retrieve</a>(id) -> CredentialProvider</code>
- <code title="patch /org/credential_providers/{id}">client.credentialProviders.<a href="./src/resources/credential-providers.ts">update</a>(id, { ...params }) -> CredentialProvider</code>
- <code title="get /org/credential_providers">client.credentialProviders.<a href="./src/resources/credential-providers.ts">list</a>({ ...params }) -> CredentialProvidersOffsetPagination</code>
- <code title="delete /org/credential_providers/{id}">client.credentialProviders.<a href="./src/resources/credential-providers.ts">delete</a>(id) -> void</code>
- <code title="get /org/credential_providers/{id}/items">client.credentialProviders.<a href="./src/resources/credential-providers.ts">listItems</a>(id) -> CredentialProviderListItemsResponse</code>
- <code title="post /org/credential_providers/{id}/test">client.credentialProviders.<a href="./src/resources/credential-providers.ts">test</a>(id) -> CredentialProviderTestResult</code>

# Search

Types:

- <code><a href="./src/resources/search/search.ts">Attempt</a></code>
- <code><a href="./src/resources/search/search.ts">ProviderTarget</a></code>
- <code><a href="./src/resources/search/search.ts">Request</a></code>
- <code><a href="./src/resources/search/search.ts">Result</a></code>
- <code><a href="./src/resources/search/search.ts">Search</a></code>
- <code><a href="./src/resources/search/search.ts">Strategy</a></code>
- <code><a href="./src/resources/search/search.ts">Usage</a></code>
- <code><a href="./src/resources/search/search.ts">Warning</a></code>

Methods:

- <code title="post /search">client.search.<a href="./src/resources/search/search.ts">create</a>({ ...params }) -> Search</code>
- <code title="get /search/{id}">client.search.<a href="./src/resources/search/search.ts">retrieve</a>(id) -> Search</code>

## Contents

Types:

- <code><a href="./src/resources/search/contents.ts">FetchRequest</a></code>
- <code><a href="./src/resources/search/contents.ts">Response</a></code>

Methods:

- <code title="post /search/{id}/contents">client.search.contents.<a href="./src/resources/search/contents.ts">fetch</a>(id, { ...params }) -> Response</code>

## Providers

Types:

- <code><a href="./src/resources/search/providers.ts">Provider</a></code>
- <code><a href="./src/resources/search/providers.ts">ProviderListResponse</a></code>

Methods:

- <code title="get /search/providers">client.search.providers.<a href="./src/resources/search/providers.ts">list</a>({ ...params }) -> ProviderListResponse</code>
