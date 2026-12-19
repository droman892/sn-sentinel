# SN Sentinel - Open Items

## Must fix before the demo (Mon 12/21/26)

- [x] **Integration user login fails (HTTP 401).** FIXED 12/18.
  - Cause 1: the PDI has a Basic auth restriction (`glide.authenticate.basic_auth.restriction.*`, enforcement date 2026-12-19). Only users with role `snc_basic_auth_api_access` keep Basic auth. Role added to `sentinel.integration` and to `admin` (the SDK CLI also logs in with Basic auth).
  - Cause 2: typing/pasting the password into the Node.js prompt was not reliable on Windows. New launcher `scripts/run-sim.ps1` uses the Windows credential dialog. `npm run sim:test-login` checks the login.
  - Proof: 3:43 PM, `sentinel.integration` called `/heartbeats` with no auth failure.
- [ ] Before the demo: click **Reset Demo**, then **Load Sample History** (see DEMO.md).
- [x] README badges point to droman892/sn-sentinel.
- [ ] Add the repository secrets SN_INSTANCE_URL, SN_USER, SN_PASSWORD (docs/CI-CD.md), so "Deploy and ATF" can run.

## Nice to have

- [x] ~~Each deploy re-applied demo data and reset all devices to "online".~~ Fixed: demo devices no longer set `status` (the column default is already "online"). Verify after the next deploy.
- [ ] Old incidents show "Unassigned" -> covered by **Reset demo**.

- [ ] Delete smoke-test data before the demo -> covered by **Reset demo**.
- [ ] Older incidents (`SSI0001001`-`SSI0001004`) were created before the SOC group existed, so they have no assignment group.
- [ ] Known limit: a heartbeat with an old timestamp is accepted as-is (the outage demo depends on this). Production version: reject heartbeats older than `last_heartbeat`.

## 12/18 evening update
- [x] 12 sites in NC, TX, IN, CA; 59 devices.
- [x] All improvements implemented (see README "Implemented vs. documented"); 141 unit tests, 7 ATF tests (54 checks) green.
- [ ] Rate limit rule, OAuth/mTLS, Configurable Workspace: documented, not built.
- [ ] Note: ServiceNow pages load Prototype.js, which breaks `Array.from(x, mapFn)` in browser scripts. Do not use the mapFn form in client code.
