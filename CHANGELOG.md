# Changelog

## [0.167.0](https://github.com/kernel/kernel-node-sdk/compare/v0.166.0...v0.167.0) (2026-12-22)


### Features

* Support vaults and location on browser pool acquire ([c31c2e6](https://github.com/kernel/kernel-node-sdk/commit/c31c2e6f6cee23798e09eddbfc3b44595a8a7053))

## [0.166.0](https://github.com/kernel/kernel-node-sdk/compare/v0.165.0...v0.166.0) (2026-12-22)


### Features

* Support HPKE with ML-KEM-768 for browser-encrypted vault credentials ([9c0ea1c](https://github.com/kernel/kernel-node-sdk/commit/9c0ea1c136680451ae25a4742b03769d9ee10d85))
* Add origin_stream_reset to proxy error codes and clarify browser_id requirements for initial card authorization ([2d76964](https://github.com/kernel/kernel-node-sdk/commit/2d7696427956eef95f30a18b07e171ec33a5ef6f))
* Document 409 conflicts on vault fill retries and unknown field outcomes ([4b8564d](https://github.com/kernel/kernel-node-sdk/commit/4b8564dbd9934777735a757698b76af776e0c29c))
* Describe browser fingerprint overrides as a beta feature ([a0d0ca5](https://github.com/kernel/kernel-node-sdk/commit/a0d0ca53454f1dbe958466159ac68acba649ddcf))

## [0.165.0](https://github.com/kernel/kernel-node-sdk/compare/v0.164.0...v0.165.0) (2026-12-18)


### Features

* Allow read-only macOS live view on supported images ([e1e5078](https://github.com/kernel/kernel-node-sdk/commit/e1e5078c37df7f5eb12de6bd8a08a2ccb6c1a46a))
* Gate new managed auth connections behind the create flag ([dada512](https://github.com/kernel/kernel-node-sdk/commit/dada512a4c7e1af4f68bab9d8bc14b20cec22fd5))

## [0.164.0](https://github.com/kernel/kernel-node-sdk/compare/v0.163.0...v0.164.0) (2026-12-17)


### ⚠ BREAKING CHANGES

* page browsers.list by page token

### Features

* page browsers.list by page token ([64d13d4](https://github.com/kernel/kernel-node-sdk/commit/64d13d4c62c9ca5dd8577f9eb2f25643c9649146))
* Support RSA-OAEP-256 for encrypted vault credential values ([665cde6](https://github.com/kernel/kernel-node-sdk/commit/665cde66601c6ae53508762b732b4fc1034a58b2))

## [0.163.0](https://github.com/kernel/kernel-node-sdk/compare/v0.162.0...v0.163.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* page proxies.list by page token. `client.proxies.list()` now returns `ProxyListResponsesPageTokenPagination` instead of `ProxyListResponsesOffsetPagination`, and the page has `next_page_token` instead of `next_offset`. Auto-pagination follows `X-Next-Page-Token`; `limit`, `offset`, `items`, `hasNextPage()` and `for await` keep working.

### Features

* Add a source_ip_restricted filter to the API keys list ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Align browser location before switching proxies ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Cap every GET /proxies page at 1000 ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Collect TOTP secrets in the hosted vault form with a confirmation code ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Give new personal API keys a source IP allowlist by default ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Load and save browser profiles on macOS ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Open continuous audit log export to all active paid plans ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* page proxies.list by page token ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Record Kernel staff resource changes in the customer audit log ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))
* Return 410 session_gone for replay start/stop on deleted browsers ([3109120](https://github.com/kernel/kernel-node-sdk/commit/310912093f6ad684511de06607c8023a3659aeb9))

## [0.162.0](https://github.com/kernel/kernel-node-sdk/compare/v0.161.0...v0.162.0) (2026-12-12)


### Features

* Add optional status and error_code to BrowserPageCrashedEvent schema ([cd7929b](https://github.com/kernel/kernel-node-sdk/commit/cd7929b338d3e23f389ac06bfe88bae2a6f6476f))
* chore(stlc): seal custom-code tracking files ([6a84a7b](https://github.com/kernel/kernel-node-sdk/commit/6a84a7be167e185d6566f3b72996601c2fb2f9fe))
* Declare the Enterprise Managed Auth schema and management API ([b95efa8](https://github.com/kernel/kernel-node-sdk/commit/b95efa8251aecc7f8178ca739dc3d3531b49b5bc))
* Validate macOS viewports and allow 60 fps replays ([a59177a](https://github.com/kernel/kernel-node-sdk/commit/a59177a939fcf11e04dc4e1f7c86a538a2cb6874))

## [0.161.0](https://github.com/kernel/kernel-node-sdk/compare/v0.160.0...v0.161.0) (2026-12-09)


### Features

* Accept case-insensitive currency in confirm_transaction and clarify Kernel card authorize timing ([f598662](https://github.com/kernel/kernel-node-sdk/commit/f598662f023d84889320a85203073b56c96ef2c6))
* Add challenge_handling and proxy.mode auto, keep old names as aliases ([563bb4e](https://github.com/kernel/kernel-node-sdk/commit/563bb4edc520308e88c4ce6cd35a7213afddacd5))
* Add per-project browser create rate limits ([4693c21](https://github.com/kernel/kernel-node-sdk/commit/4693c21642d57b09566361074491aa3878666054))
* Keep network telemetry off on browsers with a 1Password vault ([5b60287](https://github.com/kernel/kernel-node-sdk/commit/5b60287d108acac8b4fa81cbe03926dcb15da4d9))
* Open VGS payment windows at authorize for BYO VGS cards ([0df19d7](https://github.com/kernel/kernel-node-sdk/commit/0df19d7abb65aad28b0f6f28165be4ec2256aed2))
* Refuse a pool acquire whose profile storage is unavailable before leasing ([e11b125](https://github.com/kernel/kernel-node-sdk/commit/e11b1255c11cdae496ed0649f94f63338d65d536))
* Reject OTLP destination endpoints that carry a username or password ([1ef6c26](https://github.com/kernel/kernel-node-sdk/commit/1ef6c26cac742b2596d68e498fa10849a6369829))
* Surface accurate managed auth error codes, failure details, and health check results ([d36a87c](https://github.com/kernel/kernel-node-sdk/commit/d36a87c72ec11a7406d128d2284a9108a022a853))

## [0.160.0](https://github.com/kernel/kernel-node-sdk/compare/v0.159.0...v0.160.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* The API now rejects a standby idle timeout below 10 seconds (previously 3) for browsers and browser pools ([45420d6](https://github.com/kernel/kernel-node-sdk/commit/45420d6f37b299aa313ad650ea10f49cd07f62bb))


### Features

* Add a query method on reports for report aggregates (`POST /reports/query`) ([45420d6](https://github.com/kernel/kernel-node-sdk/commit/45420d6f37b299aa313ad650ea10f49cd07f62bb))
* Report current concurrent browser usage in project limits (`concurrent_sessions_used`) ([45420d6](https://github.com/kernel/kernel-node-sdk/commit/45420d6f37b299aa313ad650ea10f49cd07f62bb))


### Bug Fixes

* Fix misleading ProcessExecRequest.command description ([99c034b](https://github.com/kernel/kernel-node-sdk/commit/99c034bc3acb3b8e49eb2bb3897511a25e213ce2))

## [0.159.0](https://github.com/kernel/kernel-node-sdk/compare/v0.158.0...v0.159.0) (2026-12-03)


### Features

* Gate macOS browsers to paid Start-Up and Enterprise plans ([8225601](https://github.com/kernel/kernel-node-sdk/commit/82256019abcfcc7d2b670beecf6d71eafa6205f9))
* Let customers set the standby idle timeout per browser ([8015e57](https://github.com/kernel/kernel-node-sdk/commit/8015e573dc843d7054fe0d901c164100c13634d4))

## [0.158.0](https://github.com/kernel/kernel-node-sdk/compare/v0.157.0...v0.158.0) (2026-12-02)


### Features

* Keep macOS browsers warm in a per-host hot pool ([1ec8dc8](https://github.com/kernel/kernel-node-sdk/commit/1ec8dc887af1e5b5ef7e70a2b84dfa712843d59d))
* Let browsers lower their network bandwidth ([f132f9c](https://github.com/kernel/kernel-node-sdk/commit/f132f9c945bd4106f69ffeb423b23637986b9cb0))
* Validate proxy check URLs without resolving the hostname ([0020da3](https://github.com/kernel/kernel-node-sdk/commit/0020da37762e83685d80a7b4046d56913ee159f5))


### Bug Fixes

* keep credentials out of HTTP client logs ([#23](https://github.com/kernel/kernel-node-sdk/issues/23)) ([17e6820](https://github.com/kernel/kernel-node-sdk/commit/17e68203427c2a0dd764abaf412aab7f8710a31e))

## [0.157.0](https://github.com/kernel/kernel-node-sdk/compare/v0.156.0...v0.157.0) (2026-12-01)


### Features

* Allow browser location overrides on macOS ([1502a05](https://github.com/kernel/kernel-node-sdk/commit/1502a058351d307c76776ed66f62d1b31c0b1180))
* Answer 409 when a profile's storage in the customer's bucket can't be used ([fbbc205](https://github.com/kernel/kernel-node-sdk/commit/fbbc20524d2c9acfa35cc34285d4f467200042b3))

## [0.156.0](https://github.com/kernel/kernel-node-sdk/compare/v0.155.0...v0.156.0) (2026-11-30)


### Features

* Add an optional `domain` to Kernel credential vault items, used to show the site on collection pages and link previews ([17e87ee](https://github.com/kernel/kernel-node-sdk/commit/17e87ee55b24b8ce2cb47cf57d075b53ee8bc095))

## [0.155.0](https://github.com/kernel/kernel-node-sdk/compare/v0.154.0...v0.155.0) (2026-11-25)


### Features

* Accept a proxy object on browser pools ([b7f679f](https://github.com/kernel/kernel-node-sdk/commit/b7f679fa80ad4eb68dd0cf4739cb59eb8622e4a9))
* Let alias Kernel cards record a merchant outcome ([5df7d77](https://github.com/kernel/kernel-node-sdk/commit/5df7d7704bbf3f821355c99b5f3b1482cef446e7))

## [0.154.0](https://github.com/kernel/kernel-node-sdk/compare/v0.153.0...v0.154.0) (2026-11-20)


### Features

* Add macOS browsers: request contract and Hypeman allocation ([b2556f8](https://github.com/kernel/kernel-node-sdk/commit/b2556f8c4f8ac779e2e9c05ebaada8d371ca2082))
* Link balance: report balance amounts and add link_balance_setup ([896df53](https://github.com/kernel/kernel-node-sdk/commit/896df53bc34ef0a00be3d45264a700ea9b000a5b))
* Make browser cost opt-in with include_cost on browser detail ([11700e7](https://github.com/kernel/kernel-node-sdk/commit/11700e7d53acedec804049c9e4b37f69be4826be))

## [0.153.0](https://github.com/kernel/kernel-node-sdk/compare/v0.152.0...v0.153.0) (2026-11-20)


### Features

* Expose provisional browser cost on detail ([3701d3f](https://github.com/kernel/kernel-node-sdk/commit/3701d3fad65e1cf1bb32d477722ef3935b500216))

## [0.152.0](https://github.com/kernel/kernel-node-sdk/compare/v0.151.0...v0.152.0) (2026-11-19)


### Features

* Add `connect_url` to `OnePasswordOAuthAction`: a 1Password connect link for the same authorization, for the person to open on their own device ([299047d](https://github.com/kernel/kernel-node-sdk/commit/299047d7d3bb71ed18ae2bc1a5945b71b8e43ea0))

## [0.151.0](https://github.com/kernel/kernel-node-sdk/compare/v0.150.0...v0.151.0) (2026-11-19)


### Features

* Add service account, workload identity issuer, federation rule and authentication event resources. They require a signed-in session; API keys get 403 ([e6f9e6a](https://github.com/kernel/kernel-node-sdk/commit/e6f9e6a6fde3d8c29c1775a65f1774dec2b10f85))
* Add `service_account_id`, `principal_type`, `created_by` and `project_id` filters and the `expired` status to API key listing. `status=active`, the default, no longer returns expired keys ([e6f9e6a](https://github.com/kernel/kernel-node-sdk/commit/e6f9e6a6fde3d8c29c1775a65f1774dec2b10f85))
* Rename two types that 0.150.0 introduced: `APIKey.Principal` is now `APIKeyPrincipal`, and `AuthContext.WorkloadIdentity` is now `AuthContextWorkloadIdentity` ([e6f9e6a](https://github.com/kernel/kernel-node-sdk/commit/e6f9e6a6fde3d8c29c1775a65f1774dec2b10f85))

## [0.150.0](https://github.com/kernel/kernel-node-sdk/compare/v0.149.0...v0.150.0) (2026-11-19)


### Features

* Accept `browser_id` when authorizing a Kernel card: Evervault alias cards route that browser through the card vault's proxy as soon as the cardholder enters a fresh CVC ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* Add `captcha_solver` to browser creation; `stealth` is deprecated in favor of `captcha_solver` and `proxy` ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* Add `BrowserFingerprint` records to browsers, applied at claim time ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* Add `line_items` to AgentCard card specs, passed through to checkout authorizations ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* Add workload identity, the effective policy and the service account principal to the auth context ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* Add the `source_ip` condition to API key policies ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* Replace an API key's permissions in place with `PATCH /org/api_keys/{id}`, and link API keys to service accounts ([b481712](https://github.com/kernel/kernel-node-sdk/commit/b48171224adac023bb7e95b7d6a2afacca8bf628))
* add workload identity federation credentials ([f6f0ad7](https://github.com/kernel/kernel-node-sdk/commit/f6f0ad7cb0))
* Document conditions in the API key reference descriptions ([98a3c38](https://github.com/kernel/kernel-node-sdk/commit/98a3c38eabb6836f5c592292b36eefed1c06df22))
* Route VGS reveal-session payment windows through their own session in egress ([b5011d9](https://github.com/kernel/kernel-node-sdk/commit/b5011d977b102d4998afc49e5133c62a3f999de7))

## [0.149.0](https://github.com/kernel/kernel-node-sdk/compare/v0.148.0...v0.149.0) (2026-11-17)


### Features

* Add reports API and report type discovery ([73a9a6b](https://github.com/kernel/kernel-node-sdk/commit/73a9a6be92f7ea9692a25541ce767354760184d1))
* Add tasks API: create, list, get, and link browsers ([67da753](https://github.com/kernel/kernel-node-sdk/commit/67da753f985726dd2600c8cd11275dc6820292cb))
* Add the 1pw_disconnect operation ([6bf4425](https://github.com/kernel/kernel-node-sdk/commit/6bf44250c0befd954176b4bd116b34a9a95e4aec))
* Let vault item events be read after the item or vault is deleted ([908bc54](https://github.com/kernel/kernel-node-sdk/commit/908bc54b4c8559847abd9fee93ae7eade374bca7))
* Revoke 1Password connections on account and vault delete ([1915950](https://github.com/kernel/kernel-node-sdk/commit/1915950f177d7aa22d19048ec3c22d29adb2641d))

## [0.148.0](https://github.com/kernel/kernel-node-sdk/compare/v0.147.0...v0.148.0) (2026-11-12)


### Features

* Add scoped live view URLs ([a2b9c8f](https://github.com/kernel/kernel-node-sdk/commit/a2b9c8f6e8a42427c92ea239d61c6bb30b00be73))
* Pace 1Password status checks on the partner schedule ([a2b9c8f](https://github.com/kernel/kernel-node-sdk/commit/a2b9c8f6e8a42427c92ea239d61c6bb30b00be73))
* Return the 1Password access request reference on the approval action ([a2b9c8f](https://github.com/kernel/kernel-node-sdk/commit/a2b9c8f6e8a42427c92ea239d61c6bb30b00be73))

## [0.147.0](https://github.com/kernel/kernel-node-sdk/compare/v0.146.0...v0.147.0) (2026-11-12)


### Features

* Prepare native OAuth for MCP: path resource, exchange targets, static exchange client, retention, Clerk OAuth cutoff ([2034a51](https://github.com/kernel/kernel-node-sdk/commit/2034a51193390d4f1cc4aab298460dfd3fd92ce4))

## [0.146.0](https://github.com/kernel/kernel-node-sdk/compare/v0.145.0...v0.146.0) (2026-11-10)


### Features

* Allow auto-starting replays during browser creation and pool acquire ([f7caf3e](https://github.com/kernel/kernel-node-sdk/commit/f7caf3e0631ccce66694709001a9639bc3d1c144))

## [0.145.0](https://github.com/kernel/kernel-node-sdk/compare/v0.144.0...v0.145.0) (2026-11-10)


### Features

* Discard browser sessions on immediate API key revocation ([#5272](https://github.com/kernel/kernel-node-sdk/issues/5272)) ([b6a069d](https://github.com/kernel/kernel-node-sdk/commit/b6a069d808687661dce0ddd2f3cf7d5bc502d3ee))
* Expose Link card credential_type and explain pay token fill rejections ([37fe4d3](https://github.com/kernel/kernel-node-sdk/commit/37fe4d35c0d9fe1d002dcd31b36af2fdf3c85e20))

## [0.144.0](https://github.com/kernel/kernel-node-sdk/compare/v0.143.0...v0.144.0) (2026-11-09)


### Features

* Add server-to-server card ingest for Kernel wallets ([a00925b](https://github.com/kernel/kernel-node-sdk/commit/a00925b9bbc49a85d1e3589cd5500774e58ab3c5))

## [0.143.0](https://github.com/kernel/kernel-node-sdk/compare/v0.142.0...v0.143.0) (2026-11-07)


### Features

* chore(stlc): seal custom-code tracking files ([03da1c0](https://github.com/kernel/kernel-node-sdk/commit/03da1c0c06d328c07c09dcda54cd698b75c48f13))

## [0.142.0](https://github.com/kernel/kernel-node-sdk/compare/v0.141.0...v0.142.0) (2026-11-06)


### Features

* Let reserved orgs list, pin and move ISP proxy IPs ([4813633](https://github.com/kernel/kernel-node-sdk/commit/4813633d168204e991058d53f6f486dcd5c08e7a))

## [0.141.0](https://github.com/kernel/kernel-node-sdk/compare/v0.140.0...v0.141.0) (2026-11-05)


### Features

* Add customer-managed VGS vault card payments ([0caa5b0](https://github.com/kernel/kernel-node-sdk/commit/0caa5b0c57b0c4c278f138b41f1504074972f802))
* Move GPU browsers to L40S-3Q and 6Q vGPU profiles ([83e0781](https://github.com/kernel/kernel-node-sdk/commit/83e0781aa667b0cd238acc19b52aa99ce5fed328))
* Remove SerpApi and Valyu search providers ([80829c7](https://github.com/kernel/kernel-node-sdk/commit/80829c75c62f1c0002e349a3501e3ca866b299f6))
* Return access_token_rejected code when Link rejects a customer-supplied token ([d8c7df1](https://github.com/kernel/kernel-node-sdk/commit/d8c7df1730838dd4bcdf48b50eda833a77513951))


### Bug Fixes

* generate VGS card aliases in the TypeScript SDK ([f59f588](https://github.com/kernel/kernel-node-sdk/commit/f59f588595cba39391dbf91db44002cf6547bcbb))

## [0.140.0](https://github.com/kernel/kernel-node-sdk/compare/v0.139.0...v0.140.0) (2026-11-04)


### Features

* Add single-use Kernel cards to vaults ([05a01e6](https://github.com/kernel/kernel-node-sdk/commit/05a01e6dd33052d7fd8efa188111ad0b3ee9c5a8))
* Drop Kernel's origin gate from 1Password fill ([7d574cd](https://github.com/kernel/kernel-node-sdk/commit/7d574cd28c308cb6e13d16f3a86a88930feb6bf7))
* Let customers keep refreshing imported Link wallet grants ([49af4e9](https://github.com/kernel/kernel-node-sdk/commit/49af4e96ee6b3b0b86cfcf43ee3fafa47ffac590))
* Pass through tool_page_unloaded and disable SDK retries for WebMCP invoke failures ([15c227b](https://github.com/kernel/kernel-node-sdk/commit/15c227b28055c40c82087e23cddba3bdcad836f0))

## [0.139.0](https://github.com/kernel/kernel-node-sdk/compare/v0.138.0...v0.139.0) (2026-10-30)


### Features

* Expose leased_at on browser session responses ([c01f102](https://github.com/kernel/kernel-node-sdk/commit/c01f102ca3ee5e8a0473bdbb29aaa681fc0c5e2e))

## [0.138.0](https://github.com/kernel/kernel-node-sdk/compare/v0.137.0...v0.138.0) (2026-10-30)


### Features

* Pause managed auth logins for human verification on unsolvable captchas ([963393f](https://github.com/kernel/kernel-node-sdk/commit/963393ff0db25e9f547ec870ba8df57b6ee21a4c))

## [0.137.0](https://github.com/kernel/kernel-node-sdk/compare/v0.136.0...v0.137.0) (2026-10-29)


### Features

* Add request-only fingerprint beta contract ([8dfe062](https://github.com/kernel/kernel-node-sdk/commit/8dfe06253ded27d585baeca4353bace83f5eb098))
* Read Shop Pay card status one read at a time and report outcome details ([007451f](https://github.com/kernel/kernel-node-sdk/commit/007451f806e1f64e6ed8782dae7da383704da47a))
* Remove the projects_enabled flag from the API ([d4e4c24](https://github.com/kernel/kernel-node-sdk/commit/d4e4c24aa9b4c457542917debaa2d94f850ac31a))
* route browser REPL and WebMCP calls directly to browser VMs ([3a21439](https://github.com/kernel/kernel-node-sdk/commit/3a21439d98d030b77a820010a99f6736af91638d))
* Route Evervault alias payment windows through per-window upstreams ([3048bdb](https://github.com/kernel/kernel-node-sdk/commit/3048bdb506ad0f556f11dc94cf8fabd8d5f04360))
* Wire Shop Pay into the vault API ([a34a3a2](https://github.com/kernel/kernel-node-sdk/commit/a34a3a29ca2c0e3f3b8cf710ce88a168f24cbe9f))

## [0.136.0](https://github.com/kernel/kernel-node-sdk/compare/v0.135.0...v0.136.0) (2026-10-28)


### Features

* Import approved 1Password logins onto stored-token credentials ([efee572](https://github.com/kernel/kernel-node-sdk/commit/efee572e2333b46badb52e4c8f4cca944d55a92f))

## [0.135.0](https://github.com/kernel/kernel-node-sdk/compare/v0.134.0...v0.135.0) (2026-10-28)


### Features

* api: sort API keys by last_used_at ([9aa414b](https://github.com/kernel/kernel-node-sdk/commit/9aa414b330a821cf72edc0c08d91a80772968649))

## [0.134.0](https://github.com/kernel/kernel-node-sdk/compare/v0.133.0...v0.134.0) (2026-10-28)


### Features

* Add mid-session browser profile saves ([2aef0a4](https://github.com/kernel/kernel-node-sdk/commit/2aef0a43a0e013b09b31f4527a6af3f3c84ac4c9))

## [0.133.0](https://github.com/kernel/kernel-node-sdk/compare/v0.132.0...v0.133.0) (2026-10-28)


### Features

* Forward Idempotency-Key on playwright and REPL execution ([6a0b6b5](https://github.com/kernel/kernel-node-sdk/commit/6a0b6b52fe3eb64c619c7c53d0f5f0d83013fb36))
* Select 1Password fill pages by target and return stored-token grants ([1d60d43](https://github.com/kernel/kernel-node-sdk/commit/1d60d4398eda7c00432c14bab3264c739ecd9284))
* Support multiple Kernel wallet payment methods and payment requests ([e338fed](https://github.com/kernel/kernel-node-sdk/commit/e338fedec0766e6f214cc0bec287c8819f402e0b))

## [0.132.0](https://github.com/kernel/kernel-node-sdk/compare/v0.131.0...v0.132.0) (2026-10-26)


### Features

* Return `last_used_at` on API keys ([5182dac](https://github.com/kernel/kernel-node-sdk/commit/5182daceb2b512cde7982d7581eff3f989e16b53))

## [0.131.0](https://github.com/kernel/kernel-node-sdk/compare/v0.130.0...v0.131.0) (2026-10-26)


### Features

* Arm vault passkeys in browsers and sign WebAuthn requests in metro-api ([1423392](https://github.com/kernel/kernel-node-sdk/commit/14233922402fca4668216fc64bf222ab9947ad60))

## [0.130.0](https://github.com/kernel/kernel-node-sdk/compare/v0.129.0...v0.130.0) (2026-10-24)


### Features

* Support Link recurring spend requests on vault Link cards ([6becbe5](https://github.com/kernel/kernel-node-sdk/commit/6becbe5b788088db5334548a1b488208447181df))

## [0.129.0](https://github.com/kernel/kernel-node-sdk/compare/v0.128.0...v0.129.0) (2026-10-21)


### Features

* chore(stlc): seal custom-code tracking files ([c6f4ec6](https://github.com/kernel/kernel-node-sdk/commit/c6f4ec6ef617a099b2d944757003c78bc321b511))

## [0.128.0](https://github.com/kernel/kernel-node-sdk/compare/v0.127.0...v0.128.0) (2026-10-19)


### Features

* Add browser location session policy ([942881d](https://github.com/kernel/kernel-node-sdk/commit/942881d4f685d73cecdfc040115066852b7bf05a))
* chore(stlc): seal custom-code tracking files ([784dff8](https://github.com/kernel/kernel-node-sdk/commit/784dff8affa0abb1e752609bd1d645578e30677c))
* Fence browser allowlist updates with revision checks ([733ca11](https://github.com/kernel/kernel-node-sdk/commit/733ca11d1d2ec987d6ffc6e1a1ef96ba769b7bf6))
* Support existing-user AgentCard wallet imports ([e84e82f](https://github.com/kernel/kernel-node-sdk/commit/e84e82fd96e784397eff238790ab3fc495bc562c))

## [0.127.0](https://github.com/kernel/kernel-node-sdk/compare/v0.126.0...v0.127.0) (2026-10-16)


### Features

* Add atomic preconditions to pool network updates ([50d68f4](https://github.com/kernel/kernel-node-sdk/commit/50d68f4a37942f828a5ed2e1484d9f4e3f0604ec))
* Add passkey credential fields and PATCH field add/remove ([d1001f3](https://github.com/kernel/kernel-node-sdk/commit/d1001f3ada17f6951453337d61a66054d46ada91))
* Allow replacing vault cards whose provider outcome is unknown ([060038b](https://github.com/kernel/kernel-node-sdk/commit/060038b80d7bdc0a3feb63c5bb8a9dc9624b6308))
* chore(stlc): seal custom-code tracking files ([2b47c61](https://github.com/kernel/kernel-node-sdk/commit/2b47c615b08d72fb5ea27120cbc6509d22d9931f))
* Classify text captchas as token tasks and Binance as a provider ([0974d4f](https://github.com/kernel/kernel-node-sdk/commit/0974d4f31fa6104d5a7be2cfbb9b0fcdd1766559))
* Deliver Kernel card details through fill ([03d2609](https://github.com/kernel/kernel-node-sdk/commit/03d2609d2f0694f9a50988d476b5eb1ff0efeb0b))
* Raise Kernel card amount cap to $10,000 ([1f992aa](https://github.com/kernel/kernel-node-sdk/commit/1f992aaadfef30a8d8ddc2abd7105b855866d051))
* Remove Link expires_at, return 400 for missing credential values, and log fill failures ([8dea4a0](https://github.com/kernel/kernel-node-sdk/commit/8dea4a0085460718baf7cc210b74875138065407))

## [0.126.0](https://github.com/kernel/kernel-node-sdk/compare/v0.125.0...v0.126.0) (2026-10-14)


### Features

* support Link Pay Tokens when authorizing Link cards at checkout ([9b8ccd8](https://github.com/kernel/kernel-node-sdk/commit/9b8ccd8c2ac16091b1d57c0246aefa59d4d33eef))

## [0.125.0](https://github.com/kernel/kernel-node-sdk/compare/v0.124.0...v0.125.0) (2026-10-13)


### Features

* chore(stlc): seal custom-code tracking files ([635766d](https://github.com/kernel/kernel-node-sdk/commit/635766db0f0e9d2dada9f134403533b97c41e7b2))

## [0.124.0](https://github.com/kernel/kernel-node-sdk/compare/v0.123.0...v0.124.0) (2026-10-13)


### Features

* Accept intent creation without a fixed status ([7cf9f3d](https://github.com/kernel/kernel-node-sdk/commit/7cf9f3def47e2f39f0c7c21d6067882cc0b86201))
* Complete Visa vault verification and transaction reporting ([41d139b](https://github.com/kernel/kernel-node-sdk/commit/41d139b651d5231e6e32a0d43f6343a2c5bd34ac))


### Bug Fixes

* seal browser pool acquire SDK results ([05baf34](https://github.com/kernel/kernel-node-sdk/commit/05baf34b4a49ee7817c3f0f782fb6874fd6ab937))

## [0.123.0](https://github.com/kernel/kernel-node-sdk/compare/v0.122.0...v0.123.0) (2026-10-09)


### Features

* Add video_memory to request the 4GiB VRAM GPU browser tier ([364255d](https://github.com/kernel/kernel-node-sdk/commit/364255de6aa44d55e1563dec5696d76a4516e325))
* Filter the telemetry SSE stream by event type ([2ccedc6](https://github.com/kernel/kernel-node-sdk/commit/2ccedc68f5abfbfe048145e0ca91fc4f4707e130))
* Fix 1Password fill classification for repeat fills and unconfirmed submits ([4133242](https://github.com/kernel/kernel-node-sdk/commit/4133242031661afedca190f247a1c19e01070096))
* Support egress allowlists on browser pools ([41f4980](https://github.com/kernel/kernel-node-sdk/commit/41f49801bfe0c7fa67cacc13c096f07270b2a6af))

## [0.122.0](https://github.com/kernel/kernel-node-sdk/compare/v0.121.0...v0.122.0) (2026-10-09)


### Features

* Accept client-encrypted credential values in vault items ([78ee783](https://github.com/kernel/kernel-node-sdk/commit/78ee783d057d99807cb2693a017d22714113b94e))
* Add feature-gated Korean ISP proxies ([96d63e2](https://github.com/kernel/kernel-node-sdk/commit/96d63e2d31b3ee1b3d65d5056db49f58705f96ef))
* Describe vault fill as safe to retry ([b96e6ca](https://github.com/kernel/kernel-node-sdk/commit/b96e6cadb4decdbb9f2618853b1f571aa5af7f2b))
* Infer a challenge result for unobserved captcha providers in the relay ([84022be](https://github.com/kernel/kernel-node-sdk/commit/84022be96b336b7f43a8e89293b8c72985ddbbbe))
* Support proxy routes in browser pools ([e5b2ffc](https://github.com/kernel/kernel-node-sdk/commit/e5b2ffc07188d09ca6b04c253b5daf394aac7fbd))

## [0.121.0](https://github.com/kernel/kernel-node-sdk/compare/v0.120.0...v0.121.0) (2026-10-07)


### Features

* Create and poll 1Password access requests over the 1Password API ([b2e4e32](https://github.com/kernel/kernel-node-sdk/commit/b2e4e326e0bcde7957c8e18948d80a49080e73bf))
* Deprecate datacenter proxies in the API ([9254bdb](https://github.com/kernel/kernel-node-sdk/commit/9254bdbf083ce8e97ee9b03485521429ddcd0a8e))

## [0.120.0](https://github.com/kernel/kernel-node-sdk/compare/v0.119.0...v0.120.0) (2026-10-06)


### Features

* Accept network.allowed_hosts on browser create behind an org flag ([69b54dc](https://github.com/kernel/kernel-node-sdk/commit/69b54dcd5d6184312665abddfc73e446b70a768d))
* Add us-west placement region support ([555d03d](https://github.com/kernel/kernel-node-sdk/commit/555d03d1d36bb81a3a3d47a2dbe3a65b330de3a4))
* Add Visa passkey approval for VGS purchases ([0924846](https://github.com/kernel/kernel-node-sdk/commit/0924846a9b3909116344bed6bc1e0aee034be869))
* Connect Kernel wallets once the card is stored, with best-effort network tokens ([2f5b4d3](https://github.com/kernel/kernel-node-sdk/commit/2f5b4d3d9f5c1244383577a3e9b0f63f79ac9cf4))
* Enable Exa highlights and default Perplexity to medium context ([a1c3426](https://github.com/kernel/kernel-node-sdk/commit/a1c3426fc0837824b42d14312dcbb7b1f82363f3))
* Expose named Playwright executors on the browser API ([f2fc555](https://github.com/kernel/kernel-node-sdk/commit/f2fc555805093f7c4d405ddb10a00295134382e3))

## [0.119.0](https://github.com/kernel/kernel-node-sdk/compare/v0.118.0...v0.119.0) (2026-10-02)


### Features

* Add managed auth provider to vault credential items ([6a23c73](https://github.com/kernel/kernel-node-sdk/commit/6a23c73ccc4716c40fff473e2234194e76a354e0))

## [0.118.0](https://github.com/kernel/kernel-node-sdk/compare/v0.117.0...v0.118.0) (2026-10-02)


### Features

* Add a query filter to the vault list endpoint ([2a9d2e8](https://github.com/kernel/kernel-node-sdk/commit/2a9d2e844cb301f882f807a304b7fb6dc82ea077))
* Add Kernel wallets backed by VGS agentic network tokens, with hosted card capture ([3fced64](https://github.com/kernel/kernel-node-sdk/commit/3fced64a6872afc6dd92f22713c61716cc75ecaa))

## [0.117.0](https://github.com/kernel/kernel-node-sdk/compare/v0.116.0...v0.117.0) (2026-10-02)


### Features

* Invoke WebMCP tools with vault item fields ([c05cf49](https://github.com/kernel/kernel-node-sdk/commit/c05cf4977c3fa33b2525e61eebd74728991e5e36))

## [0.116.0](https://github.com/kernel/kernel-node-sdk/compare/v0.115.0...v0.116.0) (2026-10-01)


### Features

* chore(stlc): seal custom-code tracking files ([4616669](https://github.com/kernel/kernel-node-sdk/commit/461666905f32dd676b482af118c0e1bdf8d70f07))

## [0.115.0](https://github.com/kernel/kernel-node-sdk/compare/v0.114.0...v0.115.0) (2026-09-30)


### Features

* Fetch content for selected results from retained searches ([kernel/kernel#3978](https://github.com/kernel/kernel/pull/3978))

## [0.114.0](https://github.com/kernel/kernel-node-sdk/compare/v0.113.0...v0.114.0) (2026-09-30)


### Features

* Accept telemetry.storage and settle it at browser create ([3ef0e3b](https://github.com/kernel/kernel-node-sdk/commit/3ef0e3bdb82efcb7e0c507ea754c9873d3215269))
* Allow export-only network and console telemetry for BAA orgs ([db2aeee](https://github.com/kernel/kernel-node-sdk/commit/db2aeee160879f89df81a0bdd5c3147648fb4c89))
* Expose 1Password supplied-token inputs in the Node SDK ([eb88be6](https://github.com/kernel/kernel-node-sdk/commit/eb88be6f349083eb2eea6e0024b2b1362bca291d))
* Expose missing managed auth check URL as verification unavailable ([eafcdcf](https://github.com/kernel/kernel-node-sdk/commit/eafcdcf57f345c2495fdfc37501b1be2118cb5b8))
* Let Vaults fill credentials from 1Password ([d2383af](https://github.com/kernel/kernel-node-sdk/commit/d2383af2bd08443d548ae14bff22a790f87d03a9))
* Send Stripe publishable key when refreshing customer-owned Link grants ([0e42728](https://github.com/kernel/kernel-node-sdk/commit/0e427286118637317cb3f796f5124d4e868494a4))

## [0.113.0](https://github.com/kernel/kernel-node-sdk/compare/v0.112.0...v0.113.0) (2026-09-27)


### Features

* Randomize automatic search provider routing ([0b866b2](https://github.com/kernel/kernel-node-sdk/commit/0b866b2ad6a4f7486047afd5e2086c2791ab5dd5))
* Support 16GiB memory in browser pools ([8aa203e](https://github.com/kernel/kernel-node-sdk/commit/8aa203ed994b45bd978cabd260fb0c0f969e26c3))

## [0.112.0](https://github.com/kernel/kernel-node-sdk/compare/v0.111.0...v0.112.0) (2026-09-24)


### Features

* Add profiles to browser pool acquire ([0b0f348](https://github.com/kernel/kernel-node-sdk/commit/0b0f348c33f9e9c372b31dbcfd19b505a26057ef))
* Correct monitor_disconnected description on computed state ([809b9c8](https://github.com/kernel/kernel-node-sdk/commit/809b9c8be2eb8919389bc5369e8a8a3cc5590182))
* Expose Search rollout access in org entitlements ([68ff158](https://github.com/kernel/kernel-node-sdk/commit/68ff158188ce06e5f7526a324217d945e1970cc3))
* Filter archived telemetry events by type ([dc46ab2](https://github.com/kernel/kernel-node-sdk/commit/dc46ab213c0333cd16510c789a3fc10cb4bc0383))
* Proxy custom WebMCP tools in the control plane ([44e5665](https://github.com/kernel/kernel-node-sdk/commit/44e5665b3edd75f94605cca72479e89029225b38))
* Publish iframe and worker browser target types ([3d555d7](https://github.com/kernel/kernel-node-sdk/commit/3d555d700e9854a2ec1d095d484d916abea4541e))
* Route browser destinations through selected proxies ([27108aa](https://github.com/kernel/kernel-node-sdk/commit/27108aa04eb3be3f307a696421e33c45071a5584))

## [0.111.0](https://github.com/kernel/kernel-node-sdk/compare/v0.110.0...v0.111.0) (2026-09-22)


### Features

* Allow managed auth logins to disable learned skills ([44a8405](https://github.com/kernel/kernel-node-sdk/commit/44a84053583ee6cc6a9d4dd606e5ea451df84639))
* Distinguish optimistic managed auth reauth ([3e5f69d](https://github.com/kernel/kernel-node-sdk/commit/3e5f69d8cdeacb19c724492b3f7b1807e5bd4410))
* Implement Search API v1 providers ([114768a](https://github.com/kernel/kernel-node-sdk/commit/114768a44145ce1eaaf13345bf2f5ae665b7947a))
* Persist stable managed auth completion timestamps ([5495ce6](https://github.com/kernel/kernel-node-sdk/commit/5495ce64ac30df65e4550101a3e206b1bf011cb5))
* Publish restricted_route_unavailable and unknown proxy_error codes ([e1593e6](https://github.com/kernel/kernel-node-sdk/commit/e1593e60bd25ccf001acf7ad35ebc46e1c00dffc))
* Support native prepared Adyen Sessions checkout ([53311cd](https://github.com/kernel/kernel-node-sdk/commit/53311cd171547408c410b4389197abb8b100febc))

## [0.110.0](https://github.com/kernel/kernel-node-sdk/compare/v0.109.0...v0.110.0) (2026-09-18)


### Features

* Add credential field labels to the API ([0eb7822](https://github.com/kernel/kernel-node-sdk/commit/0eb782261faa49f87f562986fe0c60f897826428))

## [0.109.0](https://github.com/kernel/kernel-node-sdk/compare/v0.108.0...v0.109.0) (2026-09-17)


### Features

* Accept opaque AgentCard vaulted card IDs ([a843408](https://github.com/kernel/kernel-node-sdk/commit/a843408e9d90e180a92a7bf86c5110784e419852))
* Expose organization-wide concurrent browser capacity ([ec6d02f](https://github.com/kernel/kernel-node-sdk/commit/ec6d02f56d09920f0ec0b135fd82480f3ab65be1))
* Preserve credential field order ([319cd7e](https://github.com/kernel/kernel-node-sdk/commit/319cd7ebfd55902a67cb621c0e80bbe695412d42))

## [0.108.0](https://github.com/kernel/kernel-node-sdk/compare/v0.107.0...v0.108.0) (2026-09-17)


### Features

* feat: add config registry analysis waiter ([0c8d02a](https://github.com/kernel/kernel-node-sdk/commit/0c8d02a9f4baf1da7bb14cef4969d31e12ce804a))

## [0.107.0](https://github.com/kernel/kernel-node-sdk/compare/v0.106.0...v0.107.0) (2026-09-16)


### Features

* Classify unevaluable config registry targets ([e6d16a7](https://github.com/kernel/kernel-node-sdk/commit/e6d16a732f8581b7c46bc2b47ffd4f77a7bb6ed5))
* Expose persistent Browser REPL through the API ([f7b2e99](https://github.com/kernel/kernel-node-sdk/commit/f7b2e99d2b632ad36ef2f831afa53bc8175a1ae8))
* Return Link spend request errors directly ([25d898f](https://github.com/kernel/kernel-node-sdk/commit/25d898f383e7c712478df9ed62d2d7f460ee68f8))

## 0.106.0 (2026-09-16)

Full Changelog: [v0.104.0...v0.106.0](https://github.com/kernel/kernel-node-sdk/compare/v0.104.0...v0.106.0)

### Features

* Add processor-bound AgentCard preparation contracts ([725bcc8](https://github.com/kernel/kernel-node-sdk/commit/725bcc8dafab5fb2a7c348d4057990a58f476fbd))
* Add start_url to browser session updates ([10ab182](https://github.com/kernel/kernel-node-sdk/commit/10ab18213ba857f37aaa113c1f802f009db8ceab))
* Polish and publish the Config Registry API ([92a7d13](https://github.com/kernel/kernel-node-sdk/commit/92a7d131a4e1af661b4b05ab6be95ac27df166eb))
* Square UKP and Hypeman placement load factors ([ed270d2](https://github.com/kernel/kernel-node-sdk/commit/ed270d2c34763157eecd9c9f2177198071c0c810))

## [0.104.0](https://github.com/kernel/kernel-node-sdk/compare/v0.103.0...v0.104.0) (2026-09-15)


### Features

* Expose the WebMCP `awaiting_submission` status ([0265b8b](https://github.com/kernel/kernel-node-sdk/commit/0265b8be8ce22eb397d1d572c564ea973fa6a402))

## [0.103.0](https://github.com/kernel/kernel-node-sdk/compare/v0.102.0...v0.103.0) (2026-09-15)


### Features

* chore(stlc): seal custom-code tracking files ([90b03c0](https://github.com/kernel/kernel-node-sdk/commit/90b03c0dbce1bed5317ddff679cf3a5dec54c241))
* Expose managed auth field input modes ([6254d10](https://github.com/kernel/kernel-node-sdk/commit/6254d105b06c7b02aefeba97ff628675007751f9))
* Return working config registry configurations ([652e272](https://github.com/kernel/kernel-node-sdk/commit/652e272a070db532cc5a30707578cfcce74b0056))


### Bug Fixes

* disable automatic vault operation retries in SDKs ([efd27b5](https://github.com/kernel/kernel-node-sdk/commit/efd27b5b678fcb6931e512e5811720f8fe7c0954))
* preserve credential initial values in generated SDK inputs ([99cb849](https://github.com/kernel/kernel-node-sdk/commit/99cb84918ab20fcb99e015989187f565fecde330))

## [0.102.0](https://github.com/kernel/kernel-node-sdk/compare/v0.101.0...v0.102.0) (2026-09-14)


### Features

* Accept a workload intent and use it to widen vendor coverage ([3c6a789](https://github.com/kernel/kernel-node-sdk/commit/3c6a789765fef9a92606e261273b4ae58c96e314))
* Add guarded vault card fill operations ([d77b170](https://github.com/kernel/kernel-node-sdk/commit/d77b170936a96eb79327b189d05f2c8f1f0737c3))
* Add single-use AgentCard prepare_checkout for Square ([f6718d4](https://github.com/kernel/kernel-node-sdk/commit/f6718d4fb93818147fb51b53545fc1327294d5d2))
* Allow replacing AgentCard cards after unknown creates ([848944b](https://github.com/kernel/kernel-node-sdk/commit/848944b1ce0eb21f58700d41ed82b5121201a3ee))
* Document punctuation key sequences ([a008dfb](https://github.com/kernel/kernel-node-sdk/commit/a008dfbe12ab150df7154f28127175e4ceee3816))
* Honor managed auth browser regions ([d2cf7ff](https://github.com/kernel/kernel-node-sdk/commit/d2cf7fff8e38b84fee64733442cf8287c3ae9693))
* Reapply vendor guidance recommendations ([0fdcce8](https://github.com/kernel/kernel-node-sdk/commit/0fdcce80cec36d682f295d278ae88b5e4877560b))
* Report proxy-restricted targets from config registry lookup ([a57d992](https://github.com/kernel/kernel-node-sdk/commit/a57d992925092ebce6ba6e18fbb86844edfb67f5))

## [0.101.0](https://github.com/kernel/kernel-node-sdk/compare/v0.100.0...v0.101.0) (2026-09-11)


### Features

* Add config analysis lifecycle guarantees ([2468a0a](https://github.com/kernel/kernel-node-sdk/commit/2468a0a74d674ccfce2f3f301a5ca904ac689372))
* Brand origin TLS timeouts and classify provider failures ([1f63d03](https://github.com/kernel/kernel-node-sdk/commit/1f63d031eb68f79ea268200c035a07c4623004db))
* Clarify proxy country defaults ([43f283c](https://github.com/kernel/kernel-node-sdk/commit/43f283c8aecfc74b8daa9145cc0b8fe7a65d7a47))
* Expose vault access in organization entitlements ([0594999](https://github.com/kernel/kernel-node-sdk/commit/05949995501dcbccffed74f80e60a0447e0ef105))
* Integrate configurable vault providers across API and checkout ([406359a](https://github.com/kernel/kernel-node-sdk/commit/406359ab2f748f848631a9595af2bb6eddd9cd51))
* Limit free organizations to three vaults ([5c17e2d](https://github.com/kernel/kernel-node-sdk/commit/5c17e2d9b5ecfbbb5c2a959c1ce1112d543fbdb1))
* Populate safe failure reasons on invocation responses ([e86903d](https://github.com/kernel/kernel-node-sdk/commit/e86903d4934f27a5a332e151b5170a9c654e26c5))
* Return vendor guidance with config registry recommendations ([548c574](https://github.com/kernel/kernel-node-sdk/commit/548c574ecd913aff68b3342012f4478316faf040))
* Revert vendor guidance recommendations ([6dbf3c0](https://github.com/kernel/kernel-node-sdk/commit/6dbf3c0943160861cc7410f4958c885cff2c4077))
* Support international ISP proxy countries ([833e524](https://github.com/kernel/kernel-node-sdk/commit/833e5240c705ab73d9160f0cd9c6117e2fe726d3))

## [0.100.0](https://github.com/kernel/kernel-node-sdk/compare/v0.99.0...v0.100.0) (2026-09-04)


### Features

* Fix vault provider errors and remove test card mode ([5f74e21](https://github.com/kernel/kernel-node-sdk/commit/5f74e2163ca7f65f987eeb368ea4d915a71b7fd5))

## [0.99.0](https://github.com/kernel/kernel-node-sdk/compare/v0.98.0...v0.99.0) (2026-09-04)


### Features

* Expose OTLP destination delivery health ([c393d37](https://github.com/kernel/kernel-node-sdk/commit/c393d37d72171e841f1ebf8ce0a9720f5ae271d8))
* Repair Vault SDK custom-code seals ([c6a1099](https://github.com/kernel/kernel-node-sdk/commit/c6a1099b453b25a67f54154fadec6f5b0586b472))

## [0.98.0](https://github.com/kernel/kernel-node-sdk/compare/v0.97.0...v0.98.0) (2026-09-02)


### Features

* Accept browser session name on all /browsers/{id_or_name} sub-resource routes ([d1006ba](https://github.com/kernel/kernel-node-sdk/commit/d1006ba6723ae641097635a8d803db04b8f4e5bd))

## [0.97.0](https://github.com/kernel/kernel-node-sdk/compare/v0.96.0...v0.97.0) (2026-08-31)


### Features

* Expose captcha task and challenge outcomes ([66f6eaf](https://github.com/kernel/kernel-node-sdk/commit/66f6eaf26d7bdee5311b0a2a66c4806e319872a8))
* Unify managed auth reauth eligibility and blockers ([adf976e](https://github.com/kernel/kernel-node-sdk/commit/adf976e1e76d6f9ae6a043f91d1da671a944d8d6))

## [0.96.0](https://github.com/kernel/kernel-node-sdk/compare/v0.95.0...v0.96.0) (2026-08-27)


### Features

* Rename the site configs API to config registry ([32f4b97](https://github.com/kernel/kernel-node-sdk/commit/32f4b9747b9ba317b41d1a89a5162b6e81d61835))

## [0.95.0](https://github.com/kernel/kernel-node-sdk/compare/v0.94.0...v0.95.0) (2026-08-26)


### Features

* Add OTLP destination delivery health storage ([29d5ec5](https://github.com/kernel/kernel-node-sdk/commit/29d5ec569698b091f5063f491bc09e52a814fa43))
* route process calls directly to browser VMs ([9e1a053](https://github.com/kernel/kernel-node-sdk/commit/9e1a0535a4dde5ff635a7a6fc1f57c8119d410ff))

## [0.94.0](https://github.com/kernel/kernel-node-sdk/compare/v0.93.0...v0.94.0) (2026-08-24)


### Features

* Mirror the control/platform telemetry split into the public API ([3e6a496](https://github.com/kernel/kernel-node-sdk/commit/3e6a49697a76085176a2cc3f9a4cd8967e577813))
* site configs: report proxy-restricted analyses ([d6ad02a](https://github.com/kernel/kernel-node-sdk/commit/d6ad02ad064cda5296b9ef7bf7364be83c92adbc))

## [0.93.0](https://github.com/kernel/kernel-node-sdk/compare/v0.92.0...v0.93.0) (2026-08-19)


### Features

* Add proxy_error to browser telemetry event schema ([4f0478b](https://github.com/kernel/kernel-node-sdk/commit/4f0478b0dcb922baa03d82cbb38bb8b295f700da))
* Bind managed auth submissions to interactions ([c87e8f5](https://github.com/kernel/kernel-node-sdk/commit/c87e8f52b8e721f9f6c4eab892e5df1d4a06db67))
* Harden canonical managed auth interactions ([7fff9fe](https://github.com/kernel/kernel-node-sdk/commit/7fff9fe4b39d467c0583b9f1c0e5b951e35a2bde))

## [0.92.0](https://github.com/kernel/kernel-node-sdk/compare/v0.91.0...v0.92.0) (2026-08-17)


### Features

* chore(stlc): seal custom-code tracking files ([dddaa2a](https://github.com/kernel/kernel-node-sdk/commit/dddaa2aaabe3e31c71ed960ab0b117c452b657a6))

## [0.91.0](https://github.com/kernel/kernel-node-sdk/compare/v0.90.0...v0.91.0) (2026-08-14)


### Features

* Add customer-facing OTLP destination CRUD API ([9c5a7b1](https://github.com/kernel/kernel-node-sdk/commit/9c5a7b1e52fc4d4c42627bb6fe8248aee8022704))
* Expose configurable browser memory ([aee68a1](https://github.com/kernel/kernel-node-sdk/commit/aee68a1ddd6b270b55ee14fc05c6313752f44e60))
* Require a name on credential providers and backfill unnamed rows ([3a6b96e](https://github.com/kernel/kernel-node-sdk/commit/3a6b96e70770ac373a5252acc4dd34beae5b4906))

## [0.90.0](https://github.com/kernel/kernel-node-sdk/compare/v0.89.0...v0.90.0) (2026-08-12)


### Features

* Preserve canonical managed auth input metadata ([42d9a61](https://github.com/kernel/kernel-node-sdk/commit/42d9a61609bfee41832ed1f27ef107bb224ab797))
* Support project selection by ID or name ([38f0fae](https://github.com/kernel/kernel-node-sdk/commit/38f0fae987b96d5d908b74d08ad71cea6ed67697))

## [0.89.0](https://github.com/kernel/kernel-node-sdk/compare/v0.88.0...v0.89.0) (2026-08-12)


### Features

* Add region as a first-class API field with plan and flag gating ([6067810](https://github.com/kernel/kernel-node-sdk/commit/6067810fa97164eec17d09c17ab7de45522ec712))
* Add typed network config with private_hosts to browsers and pools ([bb0f6d9](https://github.com/kernel/kernel-node-sdk/commit/bb0f6d9adcc207b9b7778d9da9183f595f29c0c3))
* Expose plan-derived auth limits on GET /org/limits ([3afd564](https://github.com/kernel/kernel-node-sdk/commit/3afd56426a2d91294345b7c42a7878f47e0630d5))

## [0.88.0](https://github.com/kernel/kernel-node-sdk/compare/v0.87.1...v0.88.0) (2026-08-10)

### Features

* Add typed browser proxy configuration using `mode`, `id`, or `name`
* Add nested managed-auth browser configuration and per-login browser overrides

## 0.87.1 (2026-08-10)

### Bug Fixes

* preserve abort signals in browser routing, including cancellation via `stream.controller.abort()` ([#160](https://github.com/kernel/kernel-node-sdk/pull/160))

Full Changelog: [v0.87.0...v0.87.1](https://github.com/kernel/kernel-node-sdk/compare/v0.87.0...v0.87.1)

## 0.87.0 (2026-08-08)

Full Changelog: [v0.86.1...v0.87.0](https://github.com/kernel/kernel-node-sdk/compare/v0.86.1...v0.87.0)

### Features

* Add audit logs plan paywall to the dashboard ([b6b6518](https://github.com/kernel/kernel-node-sdk/commit/b6b6518d71b4a209d933d19fd5d612cd1e41427d))
* Expose authenticated request context ([ccf8448](https://github.com/kernel/kernel-node-sdk/commit/ccf84484a26f12234ba4df34ded9e864fc3a848b))
* Expose profile save behavior in browser responses ([bb67ffa](https://github.com/kernel/kernel-node-sdk/commit/bb67ffadedc5ba80f393a40588a94203c392ae7c))

## 0.86.1 (2026-08-06)

Full Changelog: [v0.86.0...v0.86.1](https://github.com/kernel/kernel-node-sdk/compare/v0.86.0...v0.86.1)

## 0.86.0 (2026-08-03)

Full Changelog: [v0.85.0...v0.86.0](https://github.com/kernel/kernel-node-sdk/compare/v0.85.0...v0.86.0)

### Features

* Harden managed auth verification and login recovery ([cc82869](https://github.com/kernel/kernel-node-sdk/commit/cc8286943eff0537e3875d7bcc9bf9cd017f2656))
* Report the unified concurrency ceiling from the org limits endpoint ([791aaa8](https://github.com/kernel/kernel-node-sdk/commit/791aaa802ad4d2037daf575826111d2711465907))


### Bug Fixes

* **stlc:** stop hand-edited CI workflows from blocking seals and builds ([1662249](https://github.com/kernel/kernel-node-sdk/commit/1662249ac1348575783e02ece590c371a1085097))

## 0.85.0 (2026-07-29)

Full Changelog: [v0.84.0...v0.85.0](https://github.com/kernel/kernel-node-sdk/compare/v0.84.0...v0.85.0)

### Features

* Add encrypted per-proxy CA bundle for BYO MITM proxies ([ea6d146](https://github.com/kernel/kernel-node-sdk/commit/ea6d146df79b2771a6ea633aff9c0ba7a249af55))
* Stabilize project lifecycle error codes ([ffe3238](https://github.com/kernel/kernel-node-sdk/commit/ffe32383fc01a2e79280ea52cd315d7dc3610f6e))

## 0.84.0 (2026-07-27)

Full Changelog: [v0.83.0...v0.84.0](https://github.com/kernel/kernel-node-sdk/compare/v0.83.0...v0.84.0)

### Features

* Expose telemetry state on managed auth timeline events ([ef529df](https://github.com/kernel/kernel-node-sdk/commit/ef529df7fe25b579bafda38107ee9008dc710e79))

## 0.83.0 (2026-07-24)

Full Changelog: [v0.82.0...v0.83.0](https://github.com/kernel/kernel-node-sdk/compare/v0.82.0...v0.83.0)

### Features

* Add browser telemetry to managed auth connections ([ca05977](https://github.com/kernel/kernel-node-sdk/commit/ca05977445e8dadc50de7a82bc238017ac43a944))

## 0.82.0 (2026-07-23)

Full Changelog: [v0.81.0...v0.82.0](https://github.com/kernel/kernel-node-sdk/compare/v0.81.0...v0.82.0)

### Features

* Count project names by Unicode code point ([c8134ef](https://github.com/kernel/kernel-node-sdk/commit/c8134eff380d31547e87ee8b77aac5d3a47a5774))
* Stream profile downloads as tar archives ([cae7386](https://github.com/kernel/kernel-node-sdk/commit/cae7386b5177282c885527ad3a14a6c15a25128a))
* Use format-neutral profile download Accept header ([679c015](https://github.com/kernel/kernel-node-sdk/commit/679c015c3756034fc76a8261ca5c1c507e1f7ec0))

## 0.81.0 (2026-07-21)

Full Changelog: [v0.80.0...v0.81.0](https://github.com/kernel/kernel-node-sdk/compare/v0.80.0...v0.81.0)

### Features

* add complete audit log downloads ([6cb8e9e](https://github.com/kernel/kernel-node-sdk/commit/6cb8e9e38540b5e2954a6304b61b848fca70909e))

## 0.80.0 (2026-07-19)

Full Changelog: [v0.79.0...v0.80.0](https://github.com/kernel/kernel-node-sdk/compare/v0.79.0...v0.80.0)

### Features

* Add example to ProxyCheckRequest.url so API reference sample shows it ([bd1c0ca](https://github.com/kernel/kernel-node-sdk/commit/bd1c0ca24864a06051c2deb0ef97d46a5d822caa))
* Expose browser sessions on auth timeline events ([9250344](https://github.com/kernel/kernel-node-sdk/commit/925034471eabbf215130abd829265d4c8e9a059a))
* **managed-auth:** add TS CUA worker contract (KERNEL-1456) ([0a5405f](https://github.com/kernel/kernel-node-sdk/commit/0a5405f257c7fd6138f1a25adba598b672f30b06))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([868a6e1](https://github.com/kernel/kernel-node-sdk/commit/868a6e1318fd09b9c54bab3f64c15d1682668c54))

## 0.79.0 (2026-07-15)

Full Changelog: [v0.78.1...v0.79.0](https://github.com/kernel/kernel-node-sdk/compare/v0.78.1...v0.79.0)

### Features

* Add telemetry support for browser pools with BAA enforcement ([20bce96](https://github.com/kernel/kernel-node-sdk/commit/20bce962d516cc11955689abd0c6c74a2d2ba76d))

## 0.78.1 (2026-07-15)

Full Changelog: [v0.78.0...v0.78.1](https://github.com/kernel/kernel-node-sdk/compare/v0.78.0...v0.78.1)

### Features

* Default dashboard browser pools to 25% fill rate ([55708d5](https://github.com/kernel/kernel-node-sdk/commit/55708d5e414392e2748e747be931e5d9dafdf62e))

## 0.78.0 (2026-07-13)

Full Changelog: [v0.76.0...v0.78.0](https://github.com/kernel/kernel-node-sdk/compare/v0.76.0...v0.78.0)

### Features

* Add exact-match name filter to list endpoints ([dd94a68](https://github.com/kernel/kernel-node-sdk/commit/dd94a6824da367c28f29a41a50ff220a7bbd0015))
* Add name-only rename for profiles and proxies ([2fe4124](https://github.com/kernel/kernel-node-sdk/commit/2fe41244b7e184914c6858a9533132d65b4380ba))
* Auto-default refresh_on_profile_update when browser pool profile changes ([adaf037](https://github.com/kernel/kernel-node-sdk/commit/adaf0372de1e2eaf1450a93d510c51f9b843957c))
* Document name uniqueness and query match semantics ([670f7c3](https://github.com/kernel/kernel-node-sdk/commit/670f7c32c4c63064198a53bab24117354a26832d))
* Expose telemetry exception message in API/SDK ([ddf0a65](https://github.com/kernel/kernel-node-sdk/commit/ddf0a65dc7fb1a64e299173462266a09af0d2605))
* Make the browser pool OpenAPI contract truthful ([cfc4539](https://github.com/kernel/kernel-node-sdk/commit/cfc45396ab79ee020ffd927ea2cd40291b5496bb))
* Persist and echo deployment source identity ([f8605df](https://github.com/kernel/kernel-node-sdk/commit/f8605df3e781a05a2beddb933273b0eb4fb0d24b))
* Support multiple audit log method exclusions ([a3b8713](https://github.com/kernel/kernel-node-sdk/commit/a3b871374783991780c24b16fee40945c4e383fd))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([6fca519](https://github.com/kernel/kernel-node-sdk/commit/6fca5191da0d3c4512a74e3246df0591459b6d29))


### Documentation

* **openapi:** describe unified concurrency limit, deprecate max_pooled_sessions (CUS-275) ([37d3e27](https://github.com/kernel/kernel-node-sdk/commit/37d3e277f98b068f23c5fc85e7b26269c254827c))

## 0.76.0 (2026-07-09)

Full Changelog: [v0.75.0...v0.76.0](https://github.com/kernel/kernel-node-sdk/compare/v0.75.0...v0.76.0)

### Features

* Layer telemetry request config onto the default set ([e0ac507](https://github.com/kernel/kernel-node-sdk/commit/e0ac5077b0114f4ed5dac88d405de15bd3459dde))
* Return credential value keys and support removing values on update ([050b83a](https://github.com/kernel/kernel-node-sdk/commit/050b83af9255031541f9db398cbdca1d53a25d8d))

## 0.75.0 (2026-07-08)

Full Changelog: [v0.74.0...v0.75.0](https://github.com/kernel/kernel-node-sdk/compare/v0.74.0...v0.75.0)

### Features

* Accept comma-separated search_user_id in audit-logs endpoints ([3de38df](https://github.com/kernel/kernel-node-sdk/commit/3de38dfc16bdca8ebcdab22eec87b253e3fb49ce))
* Auto-flush pools when a managed auth profile re-authenticates ([bb7b59e](https://github.com/kernel/kernel-node-sdk/commit/bb7b59ef8b3690bac2c34c50e5865e68a021c890))
* Document env var redaction on deployment and app reads ([aff324f](https://github.com/kernel/kernel-node-sdk/commit/aff324f5a779b188da8a3ab1f7d18726b35a2853))
* Expose resolved profile_id and extension_ids on browser pool reads ([9ad5716](https://github.com/kernel/kernel-node-sdk/commit/9ad571674fe95c1acb44f47ffbfdeaa7c81cdb5e))
* Reject API key self-deletion ([9cac0f1](https://github.com/kernel/kernel-node-sdk/commit/9cac0f1dc231364362b3b1f7f9a0f48259205864))
* Revert "Store and return a sha256 checksum for uploaded extensions (#… ([4b702a9](https://github.com/kernel/kernel-node-sdk/commit/4b702a92fd902bdf6b259e194a81e3ef0857149f))
* Store and return a sha256 checksum for uploaded extensions ([44b2c99](https://github.com/kernel/kernel-node-sdk/commit/44b2c99671cef89a61e2f84e734eb8800351bb20))
* Store and return a sha256 checksum for uploaded extensions (reland) ([5782907](https://github.com/kernel/kernel-node-sdk/commit/5782907899949dd9aafadefd8d3887cb3b7d4d16))


### Documentation

* **api:** clarify reuse/discard_all_idle pool config staleness ([83fd84c](https://github.com/kernel/kernel-node-sdk/commit/83fd84c9c88bb7764fe8f7fdfba0523485906a2c))

## 0.74.0 (2026-07-06)

Full Changelog: [v0.73.0...v0.74.0](https://github.com/kernel/kernel-node-sdk/compare/v0.73.0...v0.74.0)

### Features

* Add order=desc pagination to telemetry event reads ([9c363b7](https://github.com/kernel/kernel-node-sdk/commit/9c363b7479c66b28f7c09f836b5d5548a1cdd80b))
* Add tablet and mobile viewport presets to pool dashboard ([c1000cb](https://github.com/kernel/kernel-node-sdk/commit/c1000cb259c7bd06b220987fa5c641a963cb45c3))

## 0.73.0 (2026-07-01)

Full Changelog: [v0.72.0...v0.73.0](https://github.com/kernel/kernel-node-sdk/compare/v0.72.0...v0.73.0)

### Features

* Add hidden audit-logs export endpoint ([14db0ea](https://github.com/kernel/kernel-node-sdk/commit/14db0ea3dfa7c2f0bd2f8f50e8b0415866a3f512))

## 0.72.0 (2026-06-26)

Full Changelog: [v0.71.1...v0.72.0](https://github.com/kernel/kernel-node-sdk/compare/v0.71.1...v0.72.0)

### ⚠ BREAKING CHANGES

* browser pool `profile` is now `BrowserPoolProfile` (id/name only); `save_changes` is no longer accepted on pool profiles. Wire-compatible for inline callers; typed callers must update. Sending `save_changes` on a pool used to return `400` and is now silently ignored.

### Chores

* re-release browser pool profile change as 0.72.0 ([3efca49](https://github.com/kernel/kernel-node-sdk/commit/3efca4930b67cb8460bc8c3880cc38fa8d026309))

## 0.71.1 (2026-06-26)

Full Changelog: [v0.71.0...v0.71.1](https://github.com/kernel/kernel-node-sdk/compare/v0.71.0...v0.71.1)

### Bug Fixes

* **api:** browser pool profile omits save_changes (BrowserPoolProfile) ([41f382e](https://github.com/kernel/kernel-node-sdk/commit/41f382e07d767dd998533de4e2904f5db46b1ea8))

## 0.71.0 (2026-06-26)

Full Changelog: [v0.70.0...v0.71.0](https://github.com/kernel/kernel-node-sdk/compare/v0.70.0...v0.71.0)

### Features

* Add auth connection event timeline endpoint ([460845e](https://github.com/kernel/kernel-node-sdk/commit/460845e5171937bc16bbcb03b93bf95f659b8e64))
* Expose audit logs in public SDK ([e08b560](https://github.com/kernel/kernel-node-sdk/commit/e08b560f83fd5532f2e45940dd2b92bdbbe27951))

## 0.70.0 (2026-06-24)

Full Changelog: [v0.69.0...v0.70.0](https://github.com/kernel/kernel-node-sdk/compare/v0.69.0...v0.70.0)

### Features

* Add GET /browsers/{id}/telemetry/events (read from S2) ([ea6e530](https://github.com/kernel/kernel-node-sdk/commit/ea6e530b0b5a6a0c9894d210d11561cafd6efce0))
* Align browser-pool timeout/viewport/fill-rate contract with implementation; reject save_changes on update ([3d11ac3](https://github.com/kernel/kernel-node-sdk/commit/3d11ac39a69d4ac0692e3a382d7fe8a7c09a6b18))
* api: support per-acquire start_url override on browser pool acquire ([9c18267](https://github.com/kernel/kernel-node-sdk/commit/9c182671033468c6d1ee262938cf69991310947e))
* **api:** add GET /extensions/{id_or_name}/metadata ([7d4d430](https://github.com/kernel/kernel-node-sdk/commit/7d4d43047db620474d7216543516775a56598b5d))
* **api:** resolve GET /org/projects/{id} by ID or name ([8503b01](https://github.com/kernel/kernel-node-sdk/commit/8503b0141181d9501710befe7e4b592631250feb))
* Forward replay param through telemetry stream passthrough ([feafd18](https://github.com/kernel/kernel-node-sdk/commit/feafd18c80e73aa304dd3628d23f10dc288c8ab8))


### Bug Fixes

* don't misroute telemetry/events to the browser VM ([2f75392](https://github.com/kernel/kernel-node-sdk/commit/2f75392bef0d5fabebcf0d6e86f3a8ea8794138e))

## 0.69.0 (2026-06-18)

Full Changelog: [v0.68.0...v0.69.0](https://github.com/kernel/kernel-node-sdk/compare/v0.68.0...v0.69.0)

### Features

* Add free-text search to remaining paginated list endpoints ([bc595a5](https://github.com/kernel/kernel-node-sdk/commit/bc595a51a8d1f53ec70b56ecf2fbc0ade8d471ff))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([2cde4eb](https://github.com/kernel/kernel-node-sdk/commit/2cde4eb8a2469ffe31bad3462e9c3e3339d9bd7c))

## 0.68.0 (2026-06-15)

Full Changelog: [v0.67.0...v0.68.0](https://github.com/kernel/kernel-node-sdk/compare/v0.67.0...v0.68.0)

### Features

* Add API key rotate endpoint ([c0d9f90](https://github.com/kernel/kernel-node-sdk/commit/c0d9f9023e79159def22465bb2249fdbd689cd98))
* **api:** surface deleted/expired API keys for audit trail (KERNEL-1350) ([2b7164c](https://github.com/kernel/kernel-node-sdk/commit/2b7164c38b4ecc99faf594914a6e2c6b4b094afb))


### Bug Fixes

* **pagination:** fail loudly when X-Has-More contradicts a missing X-Next-Offset ([994749d](https://github.com/kernel/kernel-node-sdk/commit/994749dd56176dfae27a60d9b8df6bf10c335eb8))
* **pagination:** stop on the X-Next-Offset 0 sentinel, not just has_more ([d318410](https://github.com/kernel/kernel-node-sdk/commit/d3184109680279c5c6565f730c874ae04c52a58d))
* **pagination:** stop skipping a page per auto-pagination iteration ([f7bf2d9](https://github.com/kernel/kernel-node-sdk/commit/f7bf2d92d25c85be6b0b33d6ce738f75917dceff))


### Styles

* prettier-format pagination test ([16ee899](https://github.com/kernel/kernel-node-sdk/commit/16ee899f00f755d72db94fe7cd37c1af1770d51f))


### Refactors

* **api:** align API key audit surface with browser sibling (KERNEL-1350) ([faf4119](https://github.com/kernel/kernel-node-sdk/commit/faf4119ff60ad8805c20e01f05ea59684dc91205))

## 0.67.0 (2026-06-11)

Full Changelog: [v0.66.0...v0.67.0](https://github.com/kernel/kernel-node-sdk/compare/v0.66.0...v0.67.0)

### Features

* Add project_id SDK client option mapped to X-Kernel-Project-Id ([2de4df2](https://github.com/kernel/kernel-node-sdk/commit/2de4df21f6d2d2dd570bed37c4da34b2df34cf83))


### Documentation

* **api:** correct project-scoping descriptions in OpenAPI spec ([5320bde](https://github.com/kernel/kernel-node-sdk/commit/5320bdeec70aa344ccdf2c7f601574c655a8eac1))

## 0.66.0 (2026-06-10)

Full Changelog: [v0.65.0...v0.66.0](https://github.com/kernel/kernel-node-sdk/compare/v0.65.0...v0.66.0)

### Features

* Add org-level default per-project concurrency cap ([b5aa208](https://github.com/kernel/kernel-node-sdk/commit/b5aa208786bf91940ba8e9efec4eaa34c2e9f547))
* Support updating browser session name and tags via PATCH ([608cb36](https://github.com/kernel/kernel-node-sdk/commit/608cb360a226f5968f253ea3ab928231f649c12e))

## 0.65.0 (2026-06-08)

Full Changelog: [v0.64.0...v0.65.0](https://github.com/kernel/kernel-node-sdk/compare/v0.64.0...v0.65.0)

### Features

* **api:** allow setting a name and tags on a pool-acquired browser session ([0c107dd](https://github.com/kernel/kernel-node-sdk/commit/0c107ddca43080fea6e209e252b49e697035d7f8))
* **api:** support id-or-name lookup on browser session get/patch/delete ([1384691](https://github.com/kernel/kernel-node-sdk/commit/1384691c39a0af40184379b50417f7cfeb34ed60))

## 0.64.0 (2026-06-05)

Full Changelog: [v0.63.0...v0.64.0](https://github.com/kernel/kernel-node-sdk/compare/v0.63.0...v0.64.0)

### Features

* Telemetry: expose opt-in categories + full event taxonomy (public API) ([6694395](https://github.com/kernel/kernel-node-sdk/commit/66943955bff80f219199e13961315750075acc52))

## 0.63.0 (2026-06-05)

Full Changelog: [v0.62.0...v0.63.0](https://github.com/kernel/kernel-node-sdk/compare/v0.62.0...v0.63.0)

### Features

* **api:** allow setting a custom name on a browser session at create time ([1c1b647](https://github.com/kernel/kernel-node-sdk/commit/1c1b647518635e41e9ff3aec818917c9f7d02ab9))
* **api:** allow setting key-value tags on a browser session at create time ([93f8e0e](https://github.com/kernel/kernel-node-sdk/commit/93f8e0e46477364d095503e0d0c276e4f14d2bbc))


### Documentation

* **api:** use neutral example for browser session name field ([316ea2e](https://github.com/kernel/kernel-node-sdk/commit/316ea2eb22cee52340deb53299bb131c9391aa6e))

## 0.62.0 (2026-06-04)

Full Changelog: [v0.61.0...v0.62.0](https://github.com/kernel/kernel-node-sdk/compare/v0.61.0...v0.62.0)

### Features

* api: paginate GET /browser_pools ([694525a](https://github.com/kernel/kernel-node-sdk/commit/694525a66e8c30775e043593e8b81c60d0b6929b))
* api: paginate GET /extensions ([df67fdd](https://github.com/kernel/kernel-node-sdk/commit/df67fddc43df68b01c50eb484a75bd1335a7632d))
* api: paginate GET /org/credential_providers ([2976140](https://github.com/kernel/kernel-node-sdk/commit/2976140c1d35046ab5fff05b1419f74e39b1be5e))
* api: paginate GET /proxies ([1520c55](https://github.com/kernel/kernel-node-sdk/commit/1520c5542688f2621483e8d62701b0fc07de731a))

## 0.61.0 (2026-06-03)

Full Changelog: [v0.60.0...v0.61.0](https://github.com/kernel/kernel-node-sdk/compare/v0.60.0...v0.61.0)

### Features

* Add record_audio option to browser replay recording API ([fe210bc](https://github.com/kernel/kernel-node-sdk/commit/fe210bcc49e0b0d404afa3e63e67c3dbf05f7ae1))

## 0.60.0 (2026-06-03)

Full Changelog: [v0.59.0...v0.60.0](https://github.com/kernel/kernel-node-sdk/compare/v0.59.0...v0.60.0)

### Features

* Add API-backed API key management endpoints ([1e0f035](https://github.com/kernel/kernel-node-sdk/commit/1e0f035be5c62191399afa4843eb5b15f32001e6))
* Fix browser pool update schema ([a0c377d](https://github.com/kernel/kernel-node-sdk/commit/a0c377d9a05c8f3f81c763be868b60d53663f772))
* route browser telemetry directly to the VM by default ([2c4d153](https://github.com/kernel/kernel-node-sdk/commit/2c4d153399f48723d5eb4680379426029356e44c))


### Refactors

* **examples:** rename telemetry example to browser-telemetry ([2030547](https://github.com/kernel/kernel-node-sdk/commit/203054736d39a77e3e55895668130655a680b0c5))

## 0.59.0 (2026-06-03)

Full Changelog: [v0.58.0...v0.59.0](https://github.com/kernel/kernel-node-sdk/compare/v0.58.0...v0.59.0)

### Features

* api: surface category field on browser telemetry events ([131f0e9](https://github.com/kernel/kernel-node-sdk/commit/131f0e923dc19f803330fb0397fd42aa8c738cd1))
* **api:** move browser telemetry SSE stream to /browsers/{id}/telemetry/stream ([a5a2d33](https://github.com/kernel/kernel-node-sdk/commit/a5a2d33608865eae65d1dd94c0a82e7da1626dd9))
* Support Byteful mobile proxies ([c591523](https://github.com/kernel/kernel-node-sdk/commit/c591523059b7032d3081b7c2d996f92ede3eeff7))


### Bug Fixes

* **api:** move batch + get_mouse_position into Browser Computer Controls tag ([2798284](https://github.com/kernel/kernel-node-sdk/commit/27982848c92f285163665421815f46a43cfef129))

## 0.58.0 (2026-05-27)

Full Changelog: [v0.57.0...v0.58.0](https://github.com/kernel/kernel-node-sdk/compare/v0.57.0...v0.58.0)

### Features

* [codex] Expose API keys in SDK config ([342f436](https://github.com/kernel/kernel-node-sdk/commit/342f436fe2c9833ed2c418eff3d018a1538acef5))
* Fix API key request model SDK metadata ([464c2ee](https://github.com/kernel/kernel-node-sdk/commit/464c2eec36533b1346aa215f6050e4a9cedaf87e))
* Support telemetry enabled request config and fix SDK metadata ([14d3265](https://github.com/kernel/kernel-node-sdk/commit/14d3265acdd9911f08fff8ff7fde51561a226845))

## 0.57.0 (2026-05-26)

Full Changelog: [v0.55.0...v0.57.0](https://github.com/kernel/kernel-node-sdk/compare/v0.55.0...v0.57.0)

### Features

* [kernel-1116] browser events api integration ([958614b](https://github.com/kernel/kernel-node-sdk/commit/958614b4a683675d7e00d901fee039515f94df6a))
* api: dual-route /projects under /org/projects, deprecate /projects ([e333d62](https://github.com/kernel/kernel-node-sdk/commit/e333d62b51b1f119f6f0b25798ca62a1d49eaf72))
* **api:** type can_reauth_reason as an enum on ManagedAuth ([be986fa](https://github.com/kernel/kernel-node-sdk/commit/be986fabf5305bfaa447f88225750a1c054a1a8e))
* browsers: accept chrome_policy on POST /browsers (KERNEL-1216) ([e3b32bb](https://github.com/kernel/kernel-node-sdk/commit/e3b32bb8178e98e4ea15fb358a3e370dd96d0315))
* EOL persistent browsers: openapi limits ([4dced80](https://github.com/kernel/kernel-node-sdk/commit/4dced80cd4f8cc1057717e0110ac043575290367))
* Expose POST /projects in public API ([e251459](https://github.com/kernel/kernel-node-sdk/commit/e251459afc038f2e15eef5ab77b91b398a75eae1))
* Support telemetry enabled request config ([2aea49f](https://github.com/kernel/kernel-node-sdk/commit/2aea49f341f7cc1a2f8e99a5112e831bbcfdcd4e))


### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([46e3fb5](https://github.com/kernel/kernel-node-sdk/commit/46e3fb57502dcf44dd4c972fc42fb09c30eab6eb))


### Chores

* **tests:** remove redundant File import ([1677dc1](https://github.com/kernel/kernel-node-sdk/commit/1677dc13811672b22ec12102bda30755fa4d1f6f))

## 0.55.0 (2026-05-15)

Full Changelog: [v0.54.0...v0.55.0](https://github.com/kernel/kernel-node-sdk/compare/v0.54.0...v0.55.0)

### Features

* Add health check and auto-reauth controls for managed auth connections ([259c75b](https://github.com/kernel/kernel-node-sdk/commit/259c75be12f66c2180fb20c83269573bc5c2b00a))
* Polish start URL OpenAPI descriptions ([6f9e3d9](https://github.com/kernel/kernel-node-sdk/commit/6f9e3d97031b8f5dd3536a86b65a1b45f27f6af1))

## 0.54.0 (2026-05-13)

Full Changelog: [v0.53.0...v0.54.0](https://github.com/kernel/kernel-node-sdk/compare/v0.53.0...v0.54.0)

### Features

* Add opt-in record_session flag to managed auth ([0fd9a82](https://github.com/kernel/kernel-node-sdk/commit/0fd9a82f23facc069946bc635da0c3d023d30087))
* managed-auth: surface awaiting_external_action even when fallback actions exist ([4d3eacd](https://github.com/kernel/kernel-node-sdk/commit/4d3eacd52096f9a497a492388af8acb99f4b8802))


### Documentation

* clarify record_session description in OpenAPI spec ([de53ea5](https://github.com/kernel/kernel-node-sdk/commit/de53ea541914c933e3828db73a4104ef8f27c447))

## 0.53.0 (2026-05-12)

Full Changelog: [v0.52.0...v0.53.0](https://github.com/kernel/kernel-node-sdk/compare/v0.52.0...v0.53.0)

### Features

* Add 'switch' MFA option type for generic method-switcher links ([856e76b](https://github.com/kernel/kernel-node-sdk/commit/856e76bd7344762e3ef3041fba14dd325466c558))
* **api:** server-side search on GET /projects ([0f26037](https://github.com/kernel/kernel-node-sdk/commit/0f260373c9266c632c2a2990317a9239caa6f24e))
* browser_pools: add start_url config (KERNEL-1217 PR 2) ([ce4fd29](https://github.com/kernel/kernel-node-sdk/commit/ce4fd29801277fd8d96aa6c56324222f3f8b5d34))
* Scope name uniqueness to project for profiles, session_pools, extensions, credentials ([f552873](https://github.com/kernel/kernel-node-sdk/commit/f552873b94a67ba8d12a71785cb1cf6bcc047033))


### Bug Fixes

* remove incorrect setup-bun input — project uses yarn ([48c75c6](https://github.com/kernel/kernel-node-sdk/commit/48c75c6d157c05d9bd92ca9294efb89f81c65ada))


### Chores

* redact api-key headers in debug logs ([0052fe0](https://github.com/kernel/kernel-node-sdk/commit/0052fe0fbaf8eeca6ac833b2de0a20f0a97a2475))

## 0.52.0 (2026-04-29)

Full Changelog: [v0.51.0...v0.52.0](https://github.com/kernel/kernel-node-sdk/compare/v0.51.0...v0.52.0)

### Features

* profile download: 409 for empty profile + surface API errors in dashboard ([db164ab](https://github.com/kernel/kernel-node-sdk/commit/db164abb21ef046db547e13d1b9cdeab2aa1fcf4))
* support setting headers via env ([1a5897b](https://github.com/kernel/kernel-node-sdk/commit/1a5897b9f941b59622b82f1cc6244109b8c70bc6))


### Chores

* **format:** run eslint and prettier separately ([127af86](https://github.com/kernel/kernel-node-sdk/commit/127af86528c1c942c2b8b2af6c9e367f4acb832f))
* **internal:** codegen related update ([98c6a4b](https://github.com/kernel/kernel-node-sdk/commit/98c6a4b6e8cce127205f690b9f0b1d8f8ae333c9))
* prettier format browser routing example ([d530ee3](https://github.com/kernel/kernel-node-sdk/commit/d530ee341694c72f095fc12c1f417dbd5a5a7a51))


### Documentation

* print response body and clarify fetch() / Response semantics ([125c74d](https://github.com/kernel/kernel-node-sdk/commit/125c74db4b373d14b37ef898718dc2b18cf1d5ad))
* show both raw streaming and buffered curl in routing example ([47e2462](https://github.com/kernel/kernel-node-sdk/commit/47e2462511cbd04605612b4a76e692d635e3ef06))

## 0.51.0 (2026-04-25)

Full Changelog: [v0.50.0...v0.51.0](https://github.com/kernel/kernel-node-sdk/compare/v0.50.0...v0.51.0)

### Features

* add browser-scoped session client ([94228be](https://github.com/kernel/kernel-node-sdk/commit/94228be699cc42b42caccba4b179875fc6bfcab3))
* Expire stuck IN_PROGRESS managed auth sessions via background worker ([8c5e75d](https://github.com/kernel/kernel-node-sdk/commit/8c5e75d924c6a77703afa260cc2f5046e2617303))
* Expose browser_session_id on managed auth connection ([410b647](https://github.com/kernel/kernel-node-sdk/commit/410b647f81d64dc632ccc6f8fb09bbb2a364b49d))
* generate browser-scoped session bindings ([e730af8](https://github.com/kernel/kernel-node-sdk/commit/e730af816f72663041170b4602c009ae5e86ba9c))
* restore node browser fetch helper ([b09434e](https://github.com/kernel/kernel-node-sdk/commit/b09434ec0642ec166a749beccc985510ed3a4723))


### Bug Fixes

* clean up node browser routing lint drift ([7a56ab6](https://github.com/kernel/kernel-node-sdk/commit/7a56ab6c6c08697f1a6c4ddc104a9c6abab5bd98))
* drop node browser routing branch churn ([2f16386](https://github.com/kernel/kernel-node-sdk/commit/2f1638684e9e687f26c24bd7e2d54bb335810ef8))
* enforce browser base_url routing ([d835f69](https://github.com/kernel/kernel-node-sdk/commit/d835f6925b8940bbf58703ddbb03858117f0e070))
* evict deleted browser routes ([2d0056e](https://github.com/kernel/kernel-node-sdk/commit/2d0056e0dabe2e4716d50d053a12e2b8e95048a0))
* handle browser pool route cache updates ([81e47ca](https://github.com/kernel/kernel-node-sdk/commit/81e47caffea08415750b6a3480b59a4f698c4187))
* keep browser routing helpers out of generated code ([a76f7ae](https://github.com/kernel/kernel-node-sdk/commit/a76f7ae7e8d040835cd38eb026fad626dfa718db))
* limit browser route cache sniffing ([0e0e88f](https://github.com/kernel/kernel-node-sdk/commit/0e0e88fd88d3f1c11a9b3dc5f10c3c379a10bf96))
* preserve browser routing fetch options ([9b24280](https://github.com/kernel/kernel-node-sdk/commit/9b242808521a9960ce48174af2e3e2ccb30a7a84))
* require base_url for browser-scoped routing ([ae9a739](https://github.com/kernel/kernel-node-sdk/commit/ae9a739d0b1026b3ebf71d6f7d11ce52070cf42e))
* restore generated types formatting ([a7ff9bc](https://github.com/kernel/kernel-node-sdk/commit/a7ff9bcae419cefbebaccaf4e07545504ec39356))
* simplify node browser routing helpers ([fdd3adf](https://github.com/kernel/kernel-node-sdk/commit/fdd3adf1cd0bbd669a6aa2cd053359256735d9a7))


### Chores

* **internal:** more robust bootstrap script ([4ba0696](https://github.com/kernel/kernel-node-sdk/commit/4ba0696f2b38548f3dcb6763cddd3490b090f658))


### Documentation

* restore raw http example in browser routing demo ([0d9ddce](https://github.com/kernel/kernel-node-sdk/commit/0d9ddced05e9b030efd055ccf9fc75080ec6dcec))


### Refactors

* move node browser routing rollout to env ([00c91ef](https://github.com/kernel/kernel-node-sdk/commit/00c91ef1de5a18604fe6e66a57227a2cc794cdba))
* rename browser routing subresources config ([7030d96](https://github.com/kernel/kernel-node-sdk/commit/7030d969217535fd7e29215ef1e45e8625e6c3e4))
* replace browser-scoped client with browser routing cache ([2f12277](https://github.com/kernel/kernel-node-sdk/commit/2f1227728f83205144169be48de7b4f145f920d7))
* simplify browser routing cache ([2082705](https://github.com/kernel/kernel-node-sdk/commit/20827054115bd07042359acc6a167c72ab8a581f))

## 0.50.0 (2026-04-20)

Full Changelog: [v0.49.0...v0.50.0](https://github.com/kernel/kernel-node-sdk/compare/v0.49.0...v0.50.0)

### Features

* add POST /browsers/{id}/curl and /curl/raw endpoints ([e60b999](https://github.com/kernel/kernel-node-sdk/commit/e60b999ed881b76a29ba949e691af35793b0e694))
* remove paid plan gating from project endpoints ([deee93a](https://github.com/kernel/kernel-node-sdk/commit/deee93a6df11b6c0849a24dd888781678bb8379c))


### Bug Fixes

* include MFA and sign-in options in CUA SSO-only step response ([516f87b](https://github.com/kernel/kernel-node-sdk/commit/516f87b537e0b84fb5559bfea1c40221003694ec))


### Chores

* **internal:** codegen related update ([591019f](https://github.com/kernel/kernel-node-sdk/commit/591019fd1f305d69dd5641fe6c1de39a796e3d94))

## 0.49.0 (2026-04-10)

Full Changelog: [v0.48.0...v0.49.0](https://github.com/kernel/kernel-node-sdk/compare/v0.48.0...v0.49.0)

### Features

* Neil/kernel 1180 fuzzy matching for browser pools ([3ded8c0](https://github.com/kernel/kernel-node-sdk/commit/3ded8c028fbc1ca0aa3084082e48d026409c1a86))
* Raise replay framerate limit from 20 to 60 fps ([63c8751](https://github.com/kernel/kernel-node-sdk/commit/63c8751a245012180b37efb77f689a95dadc806a))

## 0.48.0 (2026-04-10)

Full Changelog: [v0.47.0...v0.48.0](https://github.com/kernel/kernel-node-sdk/compare/v0.47.0...v0.48.0)

### Features

* [kernel-1116] add base_url field to browser session response ([50cc800](https://github.com/kernel/kernel-node-sdk/commit/50cc8004d30cb579d1fb789be0092610b0c67d2a))


### Chores

* **internal:** codegen related update ([87b21a8](https://github.com/kernel/kernel-node-sdk/commit/87b21a8d12f82d8f88b6a4651954c6a42f09d201))
* retrigger Stainless codegen for projects resource ([068027a](https://github.com/kernel/kernel-node-sdk/commit/068027a7b58e3234b99c8b87fe7ef4610f33f941))

## 0.47.0 (2026-04-07)

Full Changelog: [v0.46.0...v0.47.0](https://github.com/kernel/kernel-node-sdk/compare/v0.46.0...v0.47.0)

### Features

* Include login_url in managed auth connection response ([8900a89](https://github.com/kernel/kernel-node-sdk/commit/8900a895eaf957e902b7f26752419548fdde224e))

## 0.46.0 (2026-04-06)

Full Changelog: [v0.45.0...v0.46.0](https://github.com/kernel/kernel-node-sdk/compare/v0.45.0...v0.46.0)

### Features

* Add optional url parameter to proxy check endpoint ([eb53ca2](https://github.com/kernel/kernel-node-sdk/commit/eb53ca23e7ec879ff93ca9c3b76413f98c6dbd87))


### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([2e37932](https://github.com/kernel/kernel-node-sdk/commit/2e3793282c496980415e3fac8cedaaff49d143a5))

## 0.45.0 (2026-03-30)

Full Changelog: [v0.44.0...v0.45.0](https://github.com/kernel/kernel-node-sdk/compare/v0.44.0...v0.45.0)

### Features

* [kernel-1008] browser pools add custom policy ([4425fd1](https://github.com/kernel/kernel-node-sdk/commit/4425fd17c82a65519212e2abc78fc5e0af432f87))
* Add disable_default_proxy for stealth browsers ([d45ae2f](https://github.com/kernel/kernel-node-sdk/commit/d45ae2f215032f925ecf493acf61636ec57ac5b4))


### Chores

* **ci:** skip lint on metadata-only changes ([4417a72](https://github.com/kernel/kernel-node-sdk/commit/4417a7212f71689e8eb7f31e6fbd14a2b3388cc3))
* **internal:** codegen related update ([302cab1](https://github.com/kernel/kernel-node-sdk/commit/302cab1ffd51d805a819313dacff719e6268a738))
* **internal:** update gitignore ([0e536f0](https://github.com/kernel/kernel-node-sdk/commit/0e536f09ab1a8b54da212d3f530602efb5df08cc))

## 0.44.0 (2026-03-20)

Full Changelog: [v0.43.0...v0.44.0](https://github.com/kernel/kernel-node-sdk/compare/v0.43.0...v0.44.0)

### Features

* Add GPU viewport presets and GPU encoder defaults ([693e4f6](https://github.com/kernel/kernel-node-sdk/commit/693e4f6cdd4d2db7524c2ff22ec99c2013cf6279))
* Adds description to OAS spec for docs about delta_x, delta_y ([7aa9d1e](https://github.com/kernel/kernel-node-sdk/commit/7aa9d1eed6890de62f92edac3bbccff8565b1d57))
* Drop headless GPU support and disable pooling ([762670e](https://github.com/kernel/kernel-node-sdk/commit/762670ef4e3c6126a4c541eb67f49b2565504e40))
* Enhance managed authentication with CUA support and new features ([2d89c68](https://github.com/kernel/kernel-node-sdk/commit/2d89c683d2cb4249dfea19407bc5064dd8bb9131))
* expose smooth drag mouse movement via public API ([b9911dd](https://github.com/kernel/kernel-node-sdk/commit/b9911dd1c37610192c9ef70e1344f7b93a191f24))
* Rename hardware acceleration UI/docs wording to GPU acceleration ([1d22910](https://github.com/kernel/kernel-node-sdk/commit/1d22910d61a9baec560384fd0485fc0bb9216371))


### Chores

* **internal:** tweak CI branches ([256d3ff](https://github.com/kernel/kernel-node-sdk/commit/256d3ff87c9744a8017a4fa93e21ec05118dbfca))

## 0.43.0 (2026-03-10)

Full Changelog: [v0.42.1...v0.43.0](https://github.com/kernel/kernel-node-sdk/compare/v0.42.1...v0.43.0)

### Features

* Add webdriver_ws_url and metro webdriver session proxy ([cff6562](https://github.com/kernel/kernel-node-sdk/commit/cff6562f4488fd3dd4131f8bdac10ccb81173f43))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([d7ab66f](https://github.com/kernel/kernel-node-sdk/commit/d7ab66fa9cb44f5b56113ff57f745b86d10e4ba8))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([2e40c24](https://github.com/kernel/kernel-node-sdk/commit/2e40c24ead5d5d2b8a98d0dde705e62d346b63ae))
* **internal:** codegen related update ([1185eae](https://github.com/kernel/kernel-node-sdk/commit/1185eae6d84aadd098de9429a24192187a00a74c))
* **internal:** update dependencies to address dependabot vulnerabilities ([51c1411](https://github.com/kernel/kernel-node-sdk/commit/51c14111248aa4d876e829da2f7ef01216238aa5))
* update placeholder string ([7608d8b](https://github.com/kernel/kernel-node-sdk/commit/7608d8b49713c24693c52d2eee64284f974158af))

## 0.42.1 (2026-03-05)

Full Changelog: [v0.42.0...v0.42.1](https://github.com/kernel/kernel-node-sdk/compare/v0.42.0...v0.42.1)

### Features

* [kernel-1028] add api clipboard support ([1ff017f](https://github.com/kernel/kernel-node-sdk/commit/1ff017f131009649dfc46318e351cb8d8ea07fff))
* add force flag to viewport resize to bypass live view/recording check ([0a65b3a](https://github.com/kernel/kernel-node-sdk/commit/0a65b3a32d1b3c970580c0673b226c0f4cd63721))
* expose smooth mouse movement via public API ([070c915](https://github.com/kernel/kernel-node-sdk/commit/070c9156259bfdb5e33f0809adc6f70f7ce1a37e))


### Bug Fixes

* use indexed bracket notation for multipart array encoding ([e2a7664](https://github.com/kernel/kernel-node-sdk/commit/e2a766470f90573d351c8507344b8e98c1f13cb6))


### Chores

* **internal:** codegen related update ([d55e6f5](https://github.com/kernel/kernel-node-sdk/commit/d55e6f590bf52a54ab1de762eb729fba2ce77c9a))

## 0.42.0 (2026-03-02)

Full Changelog: [v0.41.0...v0.42.0](https://github.com/kernel/kernel-node-sdk/compare/v0.41.0...v0.42.0)

### Features

* Neil/kernel 1052 deployments list endpoint ([ef0293a](https://github.com/kernel/kernel-node-sdk/commit/ef0293a781c384873758b3ac13021e0fadc6c88a))


### Chores

* **internal:** move stringifyQuery implementation to internal function ([6c5754b](https://github.com/kernel/kernel-node-sdk/commit/6c5754b181e0f7abf9bcf8b6c5dfc7d7dbfda8ac))

## 0.41.0 (2026-02-27)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/kernel/kernel-node-sdk/compare/v0.40.0...v0.41.0)

### Features

* Return uptime_ms for deleted browser sessions ([a1569fa](https://github.com/kernel/kernel-node-sdk/commit/a1569fabd84b7b1a16aba3183eb54f73edb5d9e2))

## 0.40.0 (2026-02-26)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/kernel/kernel-node-sdk/compare/v0.39.0...v0.40.0)

### Features

* show pool browsers in dashboard and API ([f8cf26d](https://github.com/kernel/kernel-node-sdk/commit/f8cf26de9e5a46ea071673419267027e389ef5cb))

## 0.39.0 (2026-02-25)

Full Changelog: [v0.38.0...v0.39.0](https://github.com/kernel/kernel-node-sdk/compare/v0.38.0...v0.39.0)

### Features

* Add proxy hostname bypass hosts ([c6878d4](https://github.com/kernel/kernel-node-sdk/commit/c6878d4b555e00680709d0778e142439c8990d74))

## 0.38.0 (2026-02-25)

Full Changelog: [v0.37.0...v0.38.0](https://github.com/kernel/kernel-node-sdk/compare/v0.37.0...v0.38.0)

### Features

* Neil/kernel 1029 past session search ([c417833](https://github.com/kernel/kernel-node-sdk/commit/c417833c9d93b30f03954135921850adfe177616))


### Bug Fixes

* **docs/contributing:** correct pnpm link command ([4b4bb6c](https://github.com/kernel/kernel-node-sdk/commit/4b4bb6ceab1759dce8864539ac0e877b00287211))

## 0.37.0 (2026-02-23)

Full Changelog: [v0.36.1...v0.37.0](https://github.com/kernel/kernel-node-sdk/compare/v0.36.1...v0.37.0)

### Features

* Neil/kernel 1017 profile pagination query parameter ([5f46e36](https://github.com/kernel/kernel-node-sdk/commit/5f46e36d3b1f48fcaeaa346acc8fd080dafb1830))

## 0.36.1 (2026-02-21)

Full Changelog: [v0.36.0...v0.36.1](https://github.com/kernel/kernel-node-sdk/compare/v0.36.0...v0.36.1)

### Features

* Add version filter to GET /deployments endpoint ([b983eeb](https://github.com/kernel/kernel-node-sdk/commit/b983eebd67c079b7e40c53ab5963a960f40f2e1b))

## 0.36.0 (2026-02-21)

Full Changelog: [v0.35.0...v0.36.0](https://github.com/kernel/kernel-node-sdk/compare/v0.35.0...v0.36.0)

### Features

* Add DELETE /deployments/{id} API endpoint ([6df842e](https://github.com/kernel/kernel-node-sdk/commit/6df842e5d90124f64c312dd951027f0708a4e74f))


### Chores

* **internal:** remove mock server code ([5784a3f](https://github.com/kernel/kernel-node-sdk/commit/5784a3f2b6ebf92c53767128da5712514bd46660))
* **test:** update skip reason message ([e5d7f07](https://github.com/kernel/kernel-node-sdk/commit/e5d7f07905e39753b164553b85f5439418297f67))
* update mock server docs ([1c1ae0f](https://github.com/kernel/kernel-node-sdk/commit/1c1ae0f5eaba7b0512dccf2c5e5979e30538d966))

## 0.35.0 (2026-02-18)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/kernel/kernel-node-sdk/compare/v0.34.0...v0.35.0)

### Features

* GPU pools ([64d61d9](https://github.com/kernel/kernel-node-sdk/commit/64d61d9f994493b89061292358f70e3386aa3551))

## 0.34.0 (2026-02-18)

Full Changelog: [v0.33.0...v0.34.0](https://github.com/kernel/kernel-node-sdk/compare/v0.33.0...v0.34.0)

### Features

* Add error_code field to ManagedAuthSession and related components ([1adbca7](https://github.com/kernel/kernel-node-sdk/commit/1adbca7f07a5f2b0af05fa5c4c3a284b68f36455))
* Allow arbitrary viewport dimensions ([7860190](https://github.com/kernel/kernel-node-sdk/commit/7860190991d770a0299b188720e47e5eb2745626))
* Neil/kernel 873 templates v4 ([73b1b98](https://github.com/kernel/kernel-node-sdk/commit/73b1b98c01eca471f7d44b18158e8d8f0c33af19))


### Chores

* **internal/client:** fix form-urlencoded requests ([cc9982c](https://github.com/kernel/kernel-node-sdk/commit/cc9982c53e6be0c151de0eb8a0e9a5d148b7c535))
* **internal:** avoid type checking errors with ts-reset ([8ca1d54](https://github.com/kernel/kernel-node-sdk/commit/8ca1d5422ec00b6042ee742c5d306f1ef81d0503))

## 0.33.0 (2026-02-11)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/kernel/kernel-node-sdk/compare/v0.32.0...v0.33.0)

### Features

* **auth:** add save_credentials support ([dd391f8](https://github.com/kernel/kernel-node-sdk/commit/dd391f87c9b7f8ecc59df1e94e9174ade9013ffd))
* **auth:** plan-based min health check intervals ([6b8cede](https://github.com/kernel/kernel-node-sdk/commit/6b8cede21e2040ad7c7c184369d36f409f53fa00))
* Browser API endpoint grouping ([063a950](https://github.com/kernel/kernel-node-sdk/commit/063a950e3111a3ea560bbd8ae23b1062f9ddc646))


### Refactors

* **api:** remove deprecated agent-auth endpoints from stainless.… ([fd445dd](https://github.com/kernel/kernel-node-sdk/commit/fd445dd9d345fb084758b7217a7d0af2232d3b51))
* **auth:** simplify proxy configuration in OpenAPI schema ([8184e98](https://github.com/kernel/kernel-node-sdk/commit/8184e981e3d36c57e58428eee67fbd96342e74a2))

## 0.32.0 (2026-02-07)

Full Changelog: [v0.31.2...v0.32.0](https://github.com/kernel/kernel-node-sdk/compare/v0.31.2...v0.32.0)

### Features

* **auth:** add reauth circuit breaker logic ([917dc3d](https://github.com/kernel/kernel-node-sdk/commit/917dc3d4ed691b16b969fb4f723d45dc0324d896))


### Chores

* switch npm publish to OIDC auth in stainless config ([403d222](https://github.com/kernel/kernel-node-sdk/commit/403d2223481c5217fa5cd126c41b2182b0a23f4a))

## 0.31.2 (2026-02-06)

Full Changelog: [v0.31.1...v0.31.2](https://github.com/kernel/kernel-node-sdk/compare/v0.31.1...v0.31.2)

### Bug Fixes

* publish to npm registry directly instead of Yarn proxy ([52a9c5d](https://github.com/kernel/kernel-node-sdk/commit/52a9c5db07b1e3ee5adac09ebaa64a2d05301fad))

## 0.31.1 (2026-02-06)

Full Changelog: [v0.31.0...v0.31.1](https://github.com/kernel/kernel-node-sdk/compare/v0.31.0...v0.31.1)

### Chores

* add Managed Auth API planning doc ([a6cb845](https://github.com/kernel/kernel-node-sdk/commit/a6cb845a2bc963459dd5f7d04a11650c20064d6f))

## 0.31.0 (2026-02-06)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/kernel/kernel-node-sdk/compare/v0.30.0...v0.31.0)

### Features

* add batch computer action proxy endpoint ([56f8c33](https://github.com/kernel/kernel-node-sdk/commit/56f8c3303f7c1ac4082bffd756bc4b1ea4836ab1))


### Bug Fixes

* **client:** avoid removing abort listener too early ([4e4c9df](https://github.com/kernel/kernel-node-sdk/commit/4e4c9df0cf07d7f4e457b28c16431389b5cf7fd1))


### Chores

* **client:** restructure abort controller binding ([d12c7fa](https://github.com/kernel/kernel-node-sdk/commit/d12c7fae75a9ed3346dc423d21c8c19aa65c0b3f))
* **internal:** fix pagination internals not accepting option promises ([5c52149](https://github.com/kernel/kernel-node-sdk/commit/5c521491092a3ea0386daa75d3552f9ddf88aad2))

## 0.30.0 (2026-02-03)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/kernel/kernel-node-sdk/compare/v0.29.0...v0.30.0)

### Features

* Neil/kernel 872 templates v3 ([3a73c62](https://github.com/kernel/kernel-node-sdk/commit/3a73c6245590aeb784ab0c840728b486f42e7cd5))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([8523597](https://github.com/kernel/kernel-node-sdk/commit/85235970dd1c13e0b1ce5086d74515439453b929))


### Chores

* **client:** do not parse responses with empty content-length ([ada489d](https://github.com/kernel/kernel-node-sdk/commit/ada489d63f91567c9740623ede272a5f0763484b))

## 0.29.0 (2026-01-29)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/kernel/kernel-node-sdk/compare/v0.28.0...v0.29.0)

### Features

* add support for 1280x800@60 viewport ([87e91f2](https://github.com/kernel/kernel-node-sdk/commit/87e91f2bb76ed63ca56e69a936b479632a452be4))


### Chores

* **ci:** upgrade `actions/github-script` ([e56d4bf](https://github.com/kernel/kernel-node-sdk/commit/e56d4bffb8850fba35517ada61b54cd0fd6c6e3b))

## 0.28.0 (2026-01-22)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/kernel/kernel-node-sdk/compare/v0.27.0...v0.28.0)

### Features

* Allow hot loading profiles into sessions ([3a46405](https://github.com/kernel/kernel-node-sdk/commit/3a464057165045b2fe3c3b7ffb176d6800b4b673))

## 0.27.0 (2026-01-21)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/kernel/kernel-node-sdk/compare/v0.26.0...v0.27.0)

### Features

* **agent-auth:** add 1Password integration for credential providers ([b0fb58d](https://github.com/kernel/kernel-node-sdk/commit/b0fb58ddd6adb4ac70cd981557433a4af9f9675c))
* **dashboard:** add browser replays support for past browsers ([7df0d1b](https://github.com/kernel/kernel-node-sdk/commit/7df0d1b630bd87d6a8fc1999d33214f9434646fb))
* Update browser pool org limits ([9475083](https://github.com/kernel/kernel-node-sdk/commit/94750833811e4842b29b7be918894e1d1458067a))


### Refactors

* **agentauth:** enhance discover and submit modules with improve… ([6554724](https://github.com/kernel/kernel-node-sdk/commit/655472432e7241daf996b406ef842c4d63e0f7a2))

## 0.26.0 (2026-01-17)

Full Changelog: [v0.26.0...v0.26.0](https://github.com/kernel/kernel-node-sdk/compare/v0.26.0...v0.26.0)

### Features

* Auth agents auth check URL ([7c75e74](https://github.com/kernel/kernel-node-sdk/commit/7c75e7439229cb1a699d0eb25fd830ed72053fda))


### Bug Fixes

* **stainless:** use @onkernel/sdk package name for TypeScript SDK ([0cf8ce1](https://github.com/kernel/kernel-node-sdk/commit/0cf8ce1528ace2106d2dd4f80cf7722aa871409a))


### Chores

* **internal:** update `actions/checkout` version ([1ddf4de](https://github.com/kernel/kernel-node-sdk/commit/1ddf4de47a73022e392459109d17d25f80f38db9))

## 0.26.0 (2026-01-16)

Full Changelog: [v0.24.0...v0.26.0](https://github.com/kernel/kernel-node-sdk/compare/v0.24.0...v0.26.0)

### Features

* add MFA options to agent authentication workflow ([3e2dd3f](https://github.com/kernel/kernel-node-sdk/commit/3e2dd3f657592d6a2e224f0c0238d58514a548f6))
* add WebSocket process attach and PTY support ([b18e46d](https://github.com/kernel/kernel-node-sdk/commit/b18e46d414be71e13a43cace1e4b60411908100d))
* **api:** add IP address logging for residential and custom proxies ([24e37bb](https://github.com/kernel/kernel-node-sdk/commit/24e37bb60de11625aa5a5a67ff4f224977cb8955))
* **api:** manual updates ([b9715f8](https://github.com/kernel/kernel-node-sdk/commit/b9715f89fbd10b6cf48e0d68168750c807f77004))
* **api:** update production repos ([d18f7de](https://github.com/kernel/kernel-node-sdk/commit/d18f7decf64aa26e70a1c018f5b434af502bd82b))
* Support hot swap proxy on a session ([ead291b](https://github.com/kernel/kernel-node-sdk/commit/ead291bff1089bfafe05da4d35a2405f3165f7a7))


### Chores

* **ci:** update org name from onkernel to kernel ([8197587](https://github.com/kernel/kernel-node-sdk/commit/81975879cc89feaf95334a5bd90ba752bd828453))
* **internal:** upgrade babel, qs, js-yaml ([b695aee](https://github.com/kernel/kernel-node-sdk/commit/b695aee782f55865f912f24fc67041718597c98a))
* sync repo ([3d1de59](https://github.com/kernel/kernel-node-sdk/commit/3d1de59c268cd3029370b762af25a7032a7e2699))

## 0.24.0 (2025-12-17)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.23.0...v0.24.0)

### Features

* Enhance AuthAgentInvocationCreateResponse to include already_authenti… ([70cd6d6](https://github.com/onkernel/kernel-node-sdk/commit/70cd6d6c44fa9f90a5bfad3e6268bd6264a9f83b))
* Fix browser pool sdk types ([e4b773f](https://github.com/onkernel/kernel-node-sdk/commit/e4b773f9923b1bf4fcda5bd2c9832cbb291981bd))

## 0.23.0 (2025-12-11)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.22.0...v0.23.0)

### Features

* [wip] Browser pools polish pass ([7c8a464](https://github.com/onkernel/kernel-node-sdk/commit/7c8a4641cb87a76a3248e2d1df713df929957262))
* enhance agent authentication API with new endpoints and request… ([0ef28fd](https://github.com/onkernel/kernel-node-sdk/commit/0ef28fddbf7c7d03b24a56d4157d1eb3966c0a7f))
* Enhance agent authentication with optional login page URL and auth ch… ([7ea4b07](https://github.com/onkernel/kernel-node-sdk/commit/7ea4b076cc5255f76945ae370a8f686349a28a30))
* Enhance AuthAgent model with last_auth_check_at field ([29d43d1](https://github.com/onkernel/kernel-node-sdk/commit/29d43d10a026f25cf1a1de2579c06f90ca246054))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([4f60927](https://github.com/onkernel/kernel-node-sdk/commit/4f6092702503c6dafb0d310c8123bf8dccce60e1))
* **mcp:** return correct lines on typescript errors ([8ccaae1](https://github.com/onkernel/kernel-node-sdk/commit/8ccaae1b63ee9ca371c4f32033486e6e9ba1c351))


### Chores

* **internal:** codegen related update ([3ffeaa7](https://github.com/onkernel/kernel-node-sdk/commit/3ffeaa72b3cb5c7cd5baea0ddeaf5fad60979235))
* **internal:** codegen related update ([c9461e7](https://github.com/onkernel/kernel-node-sdk/commit/c9461e7e02592559c3592f8916bf1351d32cce9a))


### Refactors

* **browser:** remove persistence option UI ([f3fdc89](https://github.com/onkernel/kernel-node-sdk/commit/f3fdc89088feeb32983da39700e47e922f767126))

## 0.22.0 (2025-12-05)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.21.0...v0.22.0)

### Features

* Add `async_timeout_seconds` to PostInvocations ([b6ecd9b](https://github.com/onkernel/kernel-node-sdk/commit/b6ecd9be250a191df92238b1ac6610518a69d251))


### Chores

* **internal:** upgrade eslint ([15e301b](https://github.com/onkernel/kernel-node-sdk/commit/15e301b3db576725b69f9dea97e4f46a97404dda))

## 0.21.0 (2025-12-02)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.20.0...v0.21.0)

### Features

* Browser pools sdk release ([0fca0c8](https://github.com/onkernel/kernel-node-sdk/commit/0fca0c8145e7a9938a9ebe20eeac19eb9d3e4e82))
* Mason/agent auth api ([963aaf2](https://github.com/onkernel/kernel-node-sdk/commit/963aaf27f6449d4bcd39f9f3340b5d5a68ae49e8))


### Chores

* **client:** fix logger property type ([426b7b4](https://github.com/onkernel/kernel-node-sdk/commit/426b7b4d79357fcae88807aad49718c26eb02044))

## 0.20.0 (2025-11-19)

Full Changelog: [v0.19.2...v0.20.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.19.2...v0.20.0)

### Features

* Add pagination to list browsers method and allow it to include deleted browsers when `include_deleted = true` ([115aa05](https://github.com/onkernel/kernel-node-sdk/commit/115aa05556536a505610e80152dc40f03f4dfada))

## 0.19.2 (2025-11-17)

Full Changelog: [v0.19.1...v0.19.2](https://github.com/onkernel/kernel-node-sdk/compare/v0.19.1...v0.19.2)

### Features

* Feat increase max timeout to 72h ([a2496da](https://github.com/onkernel/kernel-node-sdk/commit/a2496daa6609a55c75934584cc764344db5a4098))

## 0.19.1 (2025-11-13)

Full Changelog: [v0.19.0...v0.19.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.19.0...v0.19.1)

### Features

* Add support for 1200x800 ([6321644](https://github.com/onkernel/kernel-node-sdk/commit/63216447e56cc6bc3ee706812d8afaf94071308f))

## 0.19.0 (2025-11-12)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.18.0...v0.19.0)

### Features

* feat hide cursor v2 ([b9b6fe9](https://github.com/onkernel/kernel-node-sdk/commit/b9b6fe94de3194fb5a1753f4cab7112b437b8a35))

## 0.18.0 (2025-10-30)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.17.0...v0.18.0)

### Features

* apps: add offset pagination + headers ([7c91210](https://github.com/onkernel/kernel-node-sdk/commit/7c912109b90c18481e45a5c6d5f367afca039d23))

## 0.17.0 (2025-10-27)

Full Changelog: [v0.16.0...v0.17.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.16.0...v0.17.0)

### Features

* Make country flag optional for DC and ISP proxies ([8fb8abb](https://github.com/onkernel/kernel-node-sdk/commit/8fb8abbfb9d399e19db2ec8ca7464f536c808252))

## 0.16.0 (2025-10-27)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.15.0...v0.16.0)

### Features

* ad hoc playwright code exec AP| ([1112215](https://github.com/onkernel/kernel-node-sdk/commit/11122155f3745843cb56d19261e97d1df4eaadea))


### Bug Fixes

* **client:** incorrect offset pagination check ([63aee26](https://github.com/onkernel/kernel-node-sdk/commit/63aee268f4954577bfdf284f2e6af8adc466712d))

## 0.15.0 (2025-10-17)

Full Changelog: [v0.14.2...v0.15.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.14.2...v0.15.0)

### Features

* click mouse, move mouse, screenshot ([68e527c](https://github.com/onkernel/kernel-node-sdk/commit/68e527cefd5659f579119a39ecd4c170193bbed5))
* Phani/deploy with GitHub url ([1e97151](https://github.com/onkernel/kernel-node-sdk/commit/1e971513c25cdfe84624c033ad89c5bfdc7fef20))

## 0.14.2 (2025-10-16)

Full Changelog: [v0.14.1...v0.14.2](https://github.com/onkernel/kernel-node-sdk/compare/v0.14.1...v0.14.2)

### Features

* Kiosk mode ([7b9016e](https://github.com/onkernel/kernel-node-sdk/commit/7b9016ef162c9b28569e48aea971220fbc02c7aa))

## 0.14.1 (2025-10-13)

Full Changelog: [v0.14.0...v0.14.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.14.0...v0.14.1)

### Features

* Hide and deprecate mobile proxy type ([54dae63](https://github.com/onkernel/kernel-node-sdk/commit/54dae631f02ce14c75222677ffa171895f4cb0ca))
* WIP: Configurable Viewport ([2a85d81](https://github.com/onkernel/kernel-node-sdk/commit/2a85d8110a918d62a528401e278758cf5eeb9b82))

## 0.14.0 (2025-10-07)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.13.0...v0.14.0)

### Features

* WIP browser extensions ([77333ab](https://github.com/onkernel/kernel-node-sdk/commit/77333abe7f7ee0c53da495adcec728b2fed7f831))


### Chores

* **internal:** use npm pack for build uploads ([aac1084](https://github.com/onkernel/kernel-node-sdk/commit/aac1084dca1bb547f314144891ed277ff82f2c89))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([fe32267](https://github.com/onkernel/kernel-node-sdk/commit/fe32267f011df4444169d45787bac50b6249eab4))

## 0.13.0 (2025-10-03)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.12.0...v0.13.0)

### Features

* Http proxy ([a178cc3](https://github.com/onkernel/kernel-node-sdk/commit/a178cc39945833b6cf9300c1828df82b726261f9))
* Update oAPI and data model for proxy status ([26063c8](https://github.com/onkernel/kernel-node-sdk/commit/26063c82a096ac63ad9de34597c1a1849ab881f4))


### Chores

* **internal:** remove .eslintcache ([c7a7e8c](https://github.com/onkernel/kernel-node-sdk/commit/c7a7e8cad9e529906a3d351587ec57ae56e864f3))

## 0.12.0 (2025-09-30)

Full Changelog: [v0.11.5...v0.12.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.11.5...v0.12.0)

### Features

* Add App Version to Invocation and add filtering on App Version ([b3e109c](https://github.com/onkernel/kernel-node-sdk/commit/b3e109c8117770f911440eddd463672df2be96c4))
* Return proxy ID in browsers response ([4eaa3ae](https://github.com/onkernel/kernel-node-sdk/commit/4eaa3aea0958f94741be4d4dfbe3e58b96550cd8))


### Chores

* **internal:** ignore .eslintcache ([59d069a](https://github.com/onkernel/kernel-node-sdk/commit/59d069a398718d31eb92c2de189257698bdefd2a))
* **internal:** version bump ([2fd4758](https://github.com/onkernel/kernel-node-sdk/commit/2fd4758c4bd417d8eb5674d1396813674fcaf173))

## 0.11.5 (2025-09-29)

Full Changelog: [v0.11.4...v0.11.5](https://github.com/onkernel/kernel-node-sdk/compare/v0.11.4...v0.11.5)

### Features

* Fix my incorrect grammer ([535963a](https://github.com/onkernel/kernel-node-sdk/commit/535963a0ba0ab69a07af7f9903836e869d7baf8f))


### Performance Improvements

* faster formatting ([d55b4d5](https://github.com/onkernel/kernel-node-sdk/commit/d55b4d53e7c2db501dcfbc344695716e2ebee9be))


### Chores

* **internal:** codegen related update ([dde7c0a](https://github.com/onkernel/kernel-node-sdk/commit/dde7c0a13e1f20bc95f6a6ab5cea66d6907b30f6))
* **internal:** fix incremental formatting in some cases ([cf995a4](https://github.com/onkernel/kernel-node-sdk/commit/cf995a47eadf146da7486f59c60e8c245ec64419))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([00ea517](https://github.com/onkernel/kernel-node-sdk/commit/00ea517c0e23bb0e2fc4459d212d4445ed16c1e2))

## 0.11.4 (2025-09-25)

Full Changelog: [v0.11.3...v0.11.4](https://github.com/onkernel/kernel-node-sdk/compare/v0.11.3...v0.11.4)

### Features

* getInvocations endpoint ([5166b00](https://github.com/onkernel/kernel-node-sdk/commit/5166b00297fa06e003ce1314910d870ac4c7ae1f))

## 0.11.3 (2025-09-24)

Full Changelog: [v0.11.2...v0.11.3](https://github.com/onkernel/kernel-node-sdk/compare/v0.11.2...v0.11.3)

### Features

* Per Invocation Logs ([927cab6](https://github.com/onkernel/kernel-node-sdk/commit/927cab6e8a599d9737246220ceb54b245b3d4fc5))

## 0.11.2 (2025-09-24)

Full Changelog: [v0.11.1...v0.11.2](https://github.com/onkernel/kernel-node-sdk/compare/v0.11.1...v0.11.2)

### Features

* Add stainless CI ([63436fa](https://github.com/onkernel/kernel-node-sdk/commit/63436fac84ae5bc88b8713dd5b8b58b4d4989c62))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([b902d04](https://github.com/onkernel/kernel-node-sdk/commit/b902d04ed09ff6001eb59ca8c2a9e9bccd629ed4))

## 0.11.1 (2025-09-08)

Full Changelog: [v0.11.0...v0.11.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.11.0...v0.11.1)

### Features

* **api:** add pagination to the deployments endpoint ([b8fa501](https://github.com/onkernel/kernel-node-sdk/commit/b8fa5012dd3b5944e128a5ff629aeea19159362a))
* **api:** pagination properties added to response (has_more, next_offset) ([49c574e](https://github.com/onkernel/kernel-node-sdk/commit/49c574eeba8413d01cc4528282a59068dfc2150d))
* **api:** update API spec with pagination headers ([d1169c0](https://github.com/onkernel/kernel-node-sdk/commit/d1169c09fb1222114db878a133ca593479d257fc))


### Bug Fixes

* coerce nullable values to undefined ([41cb0ae](https://github.com/onkernel/kernel-node-sdk/commit/41cb0aeb163e00f1e3e2fe41acd3f0c379b64976))


### Chores

* ci build action ([790397f](https://github.com/onkernel/kernel-node-sdk/commit/790397fdd2f074f49e70a1eebfa129750174bcb3))

## 0.11.0 (2025-09-04)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.10.0...v0.11.0)

### Features

* **api:** adding support for browser profiles ([e614d58](https://github.com/onkernel/kernel-node-sdk/commit/e614d585a515121a2bba520941ee667f60f1e3ce))


### Chores

* **internal:** update global Error reference ([2697844](https://github.com/onkernel/kernel-node-sdk/commit/26978447f89c1fb152ef98ff2cc841ec1b76ad87))

## 0.10.0 (2025-08-27)

Full Changelog: [v0.9.1...v0.10.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.9.1...v0.10.0)

### Features

* **api:** new process, fs, and log endpoints ([0cceb4e](https://github.com/onkernel/kernel-node-sdk/commit/0cceb4e3be5b8e6d267f075f6d9f696f24b1d7f3))
* **mcp:** add code execution tool ([d3a08a9](https://github.com/onkernel/kernel-node-sdk/commit/d3a08a9e8bccbdf15e2404c9131f0969dc95be24))


### Chores

* add package to package.json ([294b1d8](https://github.com/onkernel/kernel-node-sdk/commit/294b1d85cbbe33ce1fd68f4fd879e95922b651c5))
* **client:** qualify global Blob ([7ac9358](https://github.com/onkernel/kernel-node-sdk/commit/7ac9358a1f9d8d2b12ea1f91cd54c1cb169abab9))
* **deps:** update dependency @types/node to v20.17.58 ([797f96b](https://github.com/onkernel/kernel-node-sdk/commit/797f96bd96877114412860f63f47e8ac16a7ab6c))
* **internal:** formatting change ([8a4b4cf](https://github.com/onkernel/kernel-node-sdk/commit/8a4b4cf31f313b0cbe2c8de9eed168519b702dd7))
* update CI script ([b0aabec](https://github.com/onkernel/kernel-node-sdk/commit/b0aabec18bf5b0f50264e42fd460b80a347db4a1))

## 0.9.1 (2025-08-15)

Full Changelog: [v0.9.0...v0.9.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.9.0...v0.9.1)

### Features

* **api:** add browser timeouts ([a7cf6cd](https://github.com/onkernel/kernel-node-sdk/commit/a7cf6cdc4b35728bbdf85469d4212e90e5241b78))

### Chores

* **internal:** codegen related update ([0665717](https://github.com/onkernel/kernel-node-sdk/commit/0665717e9f8831133ccec9cb24e29a0db800c86f))
* **internal:** update comment in script ([c435fb5](https://github.com/onkernel/kernel-node-sdk/commit/c435fb5125da065d4a5d36777506a8924c7fb02e))
* update @stainless-api/prism-cli to v5.15.0 ([391384a](https://github.com/onkernel/kernel-node-sdk/commit/391384a0c5cc64b4bc4f4e8f717e11ae4cf7bce5))

## 0.9.0 (2025-08-08)

Full Changelog: [v0.8.3...v0.9.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.8.3...v0.9.0)

### Features

* **api:** browser instance file i/o ([cc7f07f](https://github.com/onkernel/kernel-node-sdk/commit/cc7f07fedf78492e092dd1e982634a6e142f0dfa))


### Bug Fixes

* **methods:** define methods with parameters and binary body correctly ([6c70c14](https://github.com/onkernel/kernel-node-sdk/commit/6c70c147bfca8429aec6c114e42741d405c552b2))


### Chores

* **internal:** move publish config ([7662fc0](https://github.com/onkernel/kernel-node-sdk/commit/7662fc06f49f4816b9ff6328bae5aa70964a4143))

## 0.8.3 (2025-08-01)

Full Changelog: [v0.8.2...v0.8.3](https://github.com/onkernel/kernel-node-sdk/compare/v0.8.2...v0.8.3)

### Features

* **api:** lower default timeout to 5s ([743b241](https://github.com/onkernel/kernel-node-sdk/commit/743b24161f294e289a6fe17537d02b8fe35f7b06))
* **api:** manual updates ([d341269](https://github.com/onkernel/kernel-node-sdk/commit/d3412699e03073534c66912c0ccd607248655202))


### Chores

* **internal:** remove redundant imports config ([9da9247](https://github.com/onkernel/kernel-node-sdk/commit/9da92475e2a744e9f3714a83887ffba5c24559ee))

## 0.8.2 (2025-07-23)

Full Changelog: [v0.8.0...v0.8.2](https://github.com/onkernel/kernel-node-sdk/compare/v0.8.0...v0.8.2)

### Features

* **api:** add action name to the response to invoke ([02097a8](https://github.com/onkernel/kernel-node-sdk/commit/02097a886f25ce632ac2ba166b510901fc6693ae))


### Chores

* **api:** remove deprecated endpoints ([904ea56](https://github.com/onkernel/kernel-node-sdk/commit/904ea5662e465a5238402427341550c6e7421614))
* **ts:** reorder package.json imports ([e260997](https://github.com/onkernel/kernel-node-sdk/commit/e260997238b81c3183bbd7ba7f178cd2c4e3a1ac))

## 0.8.0 (2025-07-16)

Full Changelog: [v0.7.1...v0.8.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.7.1...v0.8.0)

### Features

* **api:** manual updates ([d073427](https://github.com/onkernel/kernel-node-sdk/commit/d0734275dd0014d8710a08eaa3a732d4530abe4f))


### Chores

* make some internal functions async ([b5d654f](https://github.com/onkernel/kernel-node-sdk/commit/b5d654f72557c9f5949e2067f6e61a5dcd514b03))

## 0.7.1 (2025-07-08)

Full Changelog: [v0.7.0...v0.7.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.7.0...v0.7.1)

### Features

* **api:** manual updates ([a018f17](https://github.com/onkernel/kernel-node-sdk/commit/a018f171c8161b3595fd66c9b2c8ca458e50deec))


### Bug Fixes

* avoid console usage ([f37b356](https://github.com/onkernel/kernel-node-sdk/commit/f37b3560b92abc5a85416b9b69f03a70b3ff71cf))


### Chores

* add docs to RequestOptions type ([fcb82ff](https://github.com/onkernel/kernel-node-sdk/commit/fcb82ff3d5c14af006bba0e441d57baf318a19cf))

## 0.7.0 (2025-07-02)

Full Changelog: [v0.6.5...v0.7.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.6.5...v0.7.0)

### Features

* **api:** headless browsers ([af9ecef](https://github.com/onkernel/kernel-node-sdk/commit/af9ecef97c052d66a78e2c4048998f981ad47695))

## 0.6.5 (2025-07-02)

Full Changelog: [v0.6.4...v0.6.5](https://github.com/onkernel/kernel-node-sdk/compare/v0.6.4...v0.6.5)

### Chores

* **ci:** only run for pushes and fork pull requests ([4b2836c](https://github.com/onkernel/kernel-node-sdk/commit/4b2836ccf9a7e66e43633b9f92b1c24c6fc25ab7))
* **client:** improve path param validation ([0105321](https://github.com/onkernel/kernel-node-sdk/commit/010532116b7a1ad3bf631e6f7760825ed8142996))

## 0.6.4 (2025-06-27)

Full Changelog: [v0.6.3...v0.6.4](https://github.com/onkernel/kernel-node-sdk/compare/v0.6.3...v0.6.4)

### Features

* **api:** add GET deployments endpoint ([89b755a](https://github.com/onkernel/kernel-node-sdk/commit/89b755ab2e178f4b0dc5c62931a1fd45ff1021b7))
* **api:** deployments ([94db12e](https://github.com/onkernel/kernel-node-sdk/commit/94db12ed7156c1c1288f37d27d3e29318317ca77))
* **api:** manual updates ([042d683](https://github.com/onkernel/kernel-node-sdk/commit/042d6833991c6252b104d2a590ecc7d6c98dcf99))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([c9e22fd](https://github.com/onkernel/kernel-node-sdk/commit/c9e22fdadb192a655859db322fd174321001040d))
* **client:** get fetchOptions type more reliably ([5f60c0f](https://github.com/onkernel/kernel-node-sdk/commit/5f60c0f4c555ae86fc5e6c43c09a465adca163f0))

## 0.6.3 (2025-06-25)

Full Changelog: [v0.6.2...v0.6.3](https://github.com/onkernel/kernel-node-sdk/compare/v0.6.2...v0.6.3)

### Features

* **api:** /browsers no longer requires invocation id ([8875d65](https://github.com/onkernel/kernel-node-sdk/commit/8875d65b89f6a1d8d79bf8b1463b0900247e89b3))

## 0.6.2 (2025-06-24)

Full Changelog: [v0.6.1...v0.6.2](https://github.com/onkernel/kernel-node-sdk/compare/v0.6.1...v0.6.2)

### Features

* **api:** add `since` parameter to deployment logs endpoint ([178712c](https://github.com/onkernel/kernel-node-sdk/commit/178712ccb7c7f326df11c6c63e3ca02697a793b4))


### Bug Fixes

* **client:** explicitly copy fetch in withOptions ([9859602](https://github.com/onkernel/kernel-node-sdk/commit/98596028a28e39d7b5bf7253f0a950aba5144e57))


### Chores

* **readme:** use better example snippet for undocumented params ([e8633e0](https://github.com/onkernel/kernel-node-sdk/commit/e8633e0ef4dbeb73d964ce86e74bc75288c04594))


### Refactors

* **types:** replace Record with mapped types ([73ff4fa](https://github.com/onkernel/kernel-node-sdk/commit/73ff4fa307465ad81a01070d9eb4e1ff1f7e5bd8))

## 0.6.1 (2025-06-18)

Full Changelog: [v0.6.0...v0.6.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.6.0...v0.6.1)

### Features

* **api:** add delete_browsers endpoint ([1f1c4d8](https://github.com/onkernel/kernel-node-sdk/commit/1f1c4d8e8dbe85048bfe91081603538ccc716417))

## 0.6.0 (2025-06-18)

Full Changelog: [v0.5.0...v0.6.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.5.0...v0.6.0)

### Features

* **api:** update via SDK Studio ([ce675af](https://github.com/onkernel/kernel-node-sdk/commit/ce675afa43f72708fd26bd0ab9d37b43f2e4b645))
* **api:** update via SDK Studio ([b4fbd8c](https://github.com/onkernel/kernel-node-sdk/commit/b4fbd8cd5287894a1e31c3369e6268676b5cfb93))
* **api:** update via SDK Studio ([c6890ba](https://github.com/onkernel/kernel-node-sdk/commit/c6890ba4c2ccebc4be3388107de407ef833555d6))
* **api:** update via SDK Studio ([842ec55](https://github.com/onkernel/kernel-node-sdk/commit/842ec5503a95b8a7bd43405cb0af36411610d14a))
* **api:** update via SDK Studio ([b0652c7](https://github.com/onkernel/kernel-node-sdk/commit/b0652c76a0d9b8ff39c8d97d0087a305ed1bb0b7))
* **api:** update via SDK Studio ([76a1ea8](https://github.com/onkernel/kernel-node-sdk/commit/76a1ea8d2d978b7872ff122f6b4457f361695e22))
* **api:** update via SDK Studio ([371e317](https://github.com/onkernel/kernel-node-sdk/commit/371e3178a73439915a459dc0b7e968aeaf9f7e8f))
* **api:** update via SDK Studio ([6e4f782](https://github.com/onkernel/kernel-node-sdk/commit/6e4f782824e8ec1956d31ddaff7073a0015a3014))
* **api:** update via SDK Studio ([121219a](https://github.com/onkernel/kernel-node-sdk/commit/121219a8e7dab92398d7373afb84be06a9d15217))
* **api:** update via SDK Studio ([567602f](https://github.com/onkernel/kernel-node-sdk/commit/567602fb83e9135938abd7cd080f864fc787f288))
* **api:** update via SDK Studio ([ef99764](https://github.com/onkernel/kernel-node-sdk/commit/ef99764a42bc6243b028162eb1fcc88ae36eed41))
* **api:** update via SDK Studio ([e4ad78d](https://github.com/onkernel/kernel-node-sdk/commit/e4ad78d21af5a7d009f55cea09da358780ca8d2d))
* **api:** update via SDK Studio ([171423f](https://github.com/onkernel/kernel-node-sdk/commit/171423fb6af8fde206a1e32a1e8611f4b1d325be))
* **client:** add support for endpoint-specific base URLs ([7b4d7a2](https://github.com/onkernel/kernel-node-sdk/commit/7b4d7a2da7ba44fa0e0648545eccb5e175cf8255))


### Bug Fixes

* publish script — handle NPM errors correctly ([16c70f4](https://github.com/onkernel/kernel-node-sdk/commit/16c70f444b06763b186c7138e16476d03b9638fe))


### Chores

* avoid type error in certain environments ([ec7be8d](https://github.com/onkernel/kernel-node-sdk/commit/ec7be8d0c90029c4fb5911afee057dcd73f6caa1))
* **ci:** enable for pull requests ([0dc0e13](https://github.com/onkernel/kernel-node-sdk/commit/0dc0e130a319209e0debcb41df6a7e4e473a013b))
* **client:** refactor imports ([801fb38](https://github.com/onkernel/kernel-node-sdk/commit/801fb38b66af7598d9bbc12d6964031f44f7a6ea))
* **internal:** add pure annotations, make base APIResource abstract ([71cd518](https://github.com/onkernel/kernel-node-sdk/commit/71cd5185af173938e8bf933045de56dec7c04802))
* **readme:** update badges ([48f24e9](https://github.com/onkernel/kernel-node-sdk/commit/48f24e9591eeb869dfeb38b6f52f28d6edfcd10e))

## 0.5.0 (2025-06-04)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.4.0...v0.5.0)

### Features

* **api:** update via SDK Studio ([8622a14](https://github.com/onkernel/kernel-node-sdk/commit/8622a147a7919f2edd3aa41dfa3ab0a89a7146c8))
* **api:** update via SDK Studio ([285e2b1](https://github.com/onkernel/kernel-node-sdk/commit/285e2b18ef1458eee08daa75e26ac65884cbac92))


### Bug Fixes

* compat with more runtimes ([9862639](https://github.com/onkernel/kernel-node-sdk/commit/98626394921ac1b3ec0b91d4800d0070e90373aa))


### Chores

* adjust eslint.config.mjs ignore pattern ([8e7e28a](https://github.com/onkernel/kernel-node-sdk/commit/8e7e28aac90753040d3eb24320c6a758266d4391))
* **deps:** bump eslint-plugin-prettier ([d3c4417](https://github.com/onkernel/kernel-node-sdk/commit/d3c4417538150b91be13854d837938113ce6a09f))
* **docs:** use top-level-await in example snippets ([ac334e0](https://github.com/onkernel/kernel-node-sdk/commit/ac334e0fb49f98a15e1318c6754838ae17b036d9))
* **internal:** codegen related update ([1d16505](https://github.com/onkernel/kernel-node-sdk/commit/1d16505b24c6ee4236cf982ac710bb351006b955))
* **internal:** fix readablestream types in node 20 ([77cdbc2](https://github.com/onkernel/kernel-node-sdk/commit/77cdbc227d624567aa460e3659bdb30678548a26))
* **internal:** update jest config ([3248860](https://github.com/onkernel/kernel-node-sdk/commit/3248860f264c1a24c3721eeb5a79c59f6f53dd7f))
* **internal:** version bump ([870e534](https://github.com/onkernel/kernel-node-sdk/commit/870e534210b2ccdebdbeee4f1346d32bb321c756))

## 0.4.0 (2025-05-28)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.3.0...v0.4.0)

### Features

* **api:** update via SDK Studio ([4c5b6b6](https://github.com/onkernel/kernel-node-sdk/commit/4c5b6b6ecf8e34ced647b42dca75c5a2b5deaf87))


### Chores

* improve publish-npm script --latest tag logic ([ac1ab4f](https://github.com/onkernel/kernel-node-sdk/commit/ac1ab4f2c79dc4df0b405007e9d64999ce8ed362))

## 0.3.0 (2025-05-22)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.2.0...v0.3.0)

### Features

* **api:** update via SDK Studio ([4203ce6](https://github.com/onkernel/kernel-node-sdk/commit/4203ce6729274b73b8cfec048b149405098a0295))
* **api:** update via SDK Studio ([17ea405](https://github.com/onkernel/kernel-node-sdk/commit/17ea40587b26c15bf6d2fb8ac7521d6a635bad9c))
* **api:** update via SDK Studio ([f8bf6c3](https://github.com/onkernel/kernel-node-sdk/commit/f8bf6c3b395a702ecdfe6f1517416bdeadf0b726))
* **api:** update via SDK Studio ([4164908](https://github.com/onkernel/kernel-node-sdk/commit/416490808559874428ef93270296235a8eaeb046))


### Chores

* **docs:** grammar improvements ([b07afdd](https://github.com/onkernel/kernel-node-sdk/commit/b07afdd965c35a2eafc2c3604cec0c0bd76d8abd))

## 0.2.0 (2025-05-21)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0...v0.2.0)

### Features

* **api:** update via SDK Studio ([333c981](https://github.com/onkernel/kernel-node-sdk/commit/333c98181ca025488b333cc3608c32937e521e74))

## 0.1.0 (2025-05-21)

Full Changelog: [v0.1.0-alpha.16...v0.1.0](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.16...v0.1.0)

### Features

* **api:** update via SDK Studio ([bccf7be](https://github.com/onkernel/kernel-node-sdk/commit/bccf7befab57f52fe30e00724c5c32b28d63ec03))

## 0.1.0-alpha.16 (2025-05-20)

Full Changelog: [v0.1.0-alpha.15...v0.1.0-alpha.16](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.15...v0.1.0-alpha.16)

### Features

* **api:** update via SDK Studio ([34ec9b0](https://github.com/onkernel/kernel-node-sdk/commit/34ec9b0a5bb7ed3dad7d69e37f9002c47b9e583a))
* **api:** update via SDK Studio ([f0cda49](https://github.com/onkernel/kernel-node-sdk/commit/f0cda4930160e18c2615936f62cd5e7434f1cc9c))

## 0.1.0-alpha.15 (2025-05-20)

Full Changelog: [v0.1.0-alpha.14...v0.1.0-alpha.15](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.14...v0.1.0-alpha.15)

### Features

* **api:** update via SDK Studio ([5a8e147](https://github.com/onkernel/kernel-node-sdk/commit/5a8e1474d3a630ae770ebd541375aec4bf183086))

## 0.1.0-alpha.14 (2025-05-20)

Full Changelog: [v0.1.0-alpha.13...v0.1.0-alpha.14](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.13...v0.1.0-alpha.14)

### Features

* **api:** update via SDK Studio ([1a48ef2](https://github.com/onkernel/kernel-node-sdk/commit/1a48ef24166848971e3f2f6403cad99c1771f0e9))

## 0.1.0-alpha.13 (2025-05-19)

Full Changelog: [v0.1.0-alpha.12...v0.1.0-alpha.13](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.12...v0.1.0-alpha.13)

### Features

* **api:** update via SDK Studio ([bba7f08](https://github.com/onkernel/kernel-node-sdk/commit/bba7f08386eb92c2fcc5087a414e6d29f2ece821))
* **api:** update via SDK Studio ([4c42d7c](https://github.com/onkernel/kernel-node-sdk/commit/4c42d7cdd5c0d25d48b2c5ea4bb1db9af009b279))

## 0.1.0-alpha.12 (2025-05-19)

Full Changelog: [v0.1.0-alpha.11...v0.1.0-alpha.12](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.11...v0.1.0-alpha.12)

### Features

* **api:** update via SDK Studio ([d3f5db2](https://github.com/onkernel/kernel-node-sdk/commit/d3f5db20dc45f80ea024807f26c257011aaa3203))
* **api:** update via SDK Studio ([112bfcb](https://github.com/onkernel/kernel-node-sdk/commit/112bfcbd42273aef9dcf8cb3f29083ac4c1d1b59))

## 0.1.0-alpha.11 (2025-05-19)

Full Changelog: [v0.1.0-alpha.10...v0.1.0-alpha.11](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.10...v0.1.0-alpha.11)

### Features

* **api:** update via SDK Studio ([ca8d138](https://github.com/onkernel/kernel-node-sdk/commit/ca8d138bd9242266ddd5a5180cefb4baf85f583d))

## 0.1.0-alpha.10 (2025-05-14)

Full Changelog: [v0.1.0-alpha.9...v0.1.0-alpha.10](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.9...v0.1.0-alpha.10)

### Features

* **api:** update via SDK Studio ([3b78bc2](https://github.com/onkernel/kernel-node-sdk/commit/3b78bc20c94d4e6cfca144da4096b32fe6c5d5dc))


### Chores

* **package:** remove engines ([d4d2eb2](https://github.com/onkernel/kernel-node-sdk/commit/d4d2eb2ab59cc5e4d237fddd143388a4348d51ba))

## 0.1.0-alpha.9 (2025-05-12)

Full Changelog: [v0.1.0-alpha.8...v0.1.0-alpha.9](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.8...v0.1.0-alpha.9)

### Features

* **api:** update via SDK Studio ([553e10c](https://github.com/onkernel/kernel-node-sdk/commit/553e10cfd6516146d2d81fb3cce9f3f88b21aa62))

## 0.1.0-alpha.8 (2025-05-11)

Full Changelog: [v0.1.0-alpha.7...v0.1.0-alpha.8](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.7...v0.1.0-alpha.8)

### Features

* **api:** update via SDK Studio ([78d450e](https://github.com/onkernel/kernel-node-sdk/commit/78d450e7f02ea519794247bf6ae1fe341779151f))

## 0.1.0-alpha.7 (2025-05-11)

Full Changelog: [v0.1.0-alpha.6...v0.1.0-alpha.7](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.6...v0.1.0-alpha.7)

### Features

* **api:** update via SDK Studio ([aef2da7](https://github.com/onkernel/kernel-node-sdk/commit/aef2da7440950671557470da84955d0293fbbace))

## 0.1.0-alpha.6 (2025-05-10)

Full Changelog: [v0.1.0-alpha.5...v0.1.0-alpha.6](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.5...v0.1.0-alpha.6)

### Features

* **api:** update via SDK Studio ([4f6bb37](https://github.com/onkernel/kernel-node-sdk/commit/4f6bb3761722ad4ff471a5b60837cba6b4533c8e))

## 0.1.0-alpha.5 (2025-05-10)

Full Changelog: [v0.1.0-alpha.4...v0.1.0-alpha.5](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.4...v0.1.0-alpha.5)

### Features

* **api:** update via SDK Studio ([f5be580](https://github.com/onkernel/kernel-node-sdk/commit/f5be580d5f0023b57c9b1a63bb7b6dedc57deca9))
* **api:** update via SDK Studio ([7d31661](https://github.com/onkernel/kernel-node-sdk/commit/7d316613cf880a22e2a17946089c78eb878bcbc6))
* **api:** update via SDK Studio ([68f457e](https://github.com/onkernel/kernel-node-sdk/commit/68f457eb0f66b5b243e682677b0fa34eee685853))


### Bug Fixes

* **client:** always overwrite when merging headers ([69f15d8](https://github.com/onkernel/kernel-node-sdk/commit/69f15d855463e7dfecc009eb67273371bdd5efff))


### Chores

* configure new SDK language ([bc19eee](https://github.com/onkernel/kernel-node-sdk/commit/bc19eeeb0eea066f8ad69fd1f03038f839108a31))
* **internal:** codegen related update ([82bfbe8](https://github.com/onkernel/kernel-node-sdk/commit/82bfbe8710fec8dd7a834e1cd4a0495195ae4840))
* update SDK settings ([c9c482c](https://github.com/onkernel/kernel-node-sdk/commit/c9c482c8ae564005abe75f46300cebea44c26f8f))
* update SDK settings ([25c177f](https://github.com/onkernel/kernel-node-sdk/commit/25c177ff56b479a6389c79a72d696b4b0bef8f69))

## 0.1.0-alpha.2 (2025-05-09)

Full Changelog: [v0.1.0-alpha.1...v0.1.0-alpha.2](https://github.com/onkernel/kernel-node-sdk/compare/v0.1.0-alpha.1...v0.1.0-alpha.2)

### Features

* **api:** update via SDK Studio ([7d31661](https://github.com/onkernel/kernel-node-sdk/commit/7d316613cf880a22e2a17946089c78eb878bcbc6))

## 0.1.0-alpha.1 (2025-05-08)

Full Changelog: [v0.0.1-alpha.0...v0.1.0-alpha.1](https://github.com/onkernel/kernel-node-sdk/compare/v0.0.1-alpha.0...v0.1.0-alpha.1)

### Features

* **api:** update via SDK Studio ([68f457e](https://github.com/onkernel/kernel-node-sdk/commit/68f457eb0f66b5b243e682677b0fa34eee685853))


### Chores

* configure new SDK language ([bc19eee](https://github.com/onkernel/kernel-node-sdk/commit/bc19eeeb0eea066f8ad69fd1f03038f839108a31))
* update SDK settings ([c9c482c](https://github.com/onkernel/kernel-node-sdk/commit/c9c482c8ae564005abe75f46300cebea44c26f8f))
* update SDK settings ([25c177f](https://github.com/onkernel/kernel-node-sdk/commit/25c177ff56b479a6389c79a72d696b4b0bef8f69))
