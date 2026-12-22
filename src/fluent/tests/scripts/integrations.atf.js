/* ATF: vendor adapters, ingest log, heartbeat rules, outage simulation and CMDB sync. */
(function (outputs, steps, params, stepResult, assertEqual) {
    // Find the module path in sys_module (it contains the app version), so tests survive version changes.
    function mod(rel) {
        var path = '';
        try {
            var m = new GlideRecord('sys_module');
            m.addQuery('path', 'ENDSWITH', '/src/server/' + rel);
            m.orderByDesc('sys_updated_on'); // newest app version first
            m.setLimit(1);
            m.query();
            if (m.next()) path = m.getValue('path');
        } catch (e) { /* fall back below */ }
        return require(path || ('x_2362746_sentinel/sn-sentinel/1.2.0/src/server/' + rel));
    }
    var uid = gs.generateGUID().substring(0, 8);
    function ins(table, values) { var g = new GlideRecord(table); g.initialize(); for (var k in values) g.setValue(k, values[k]); return g.insert(); }
    function rec(table, id) { var g = new GlideRecord(table); g.get(id); return g; }
    function one(table, query) { var g = new GlideRecord(table); g.addEncodedQuery(query); g.orderByDesc('sys_created_on'); g.setLimit(1); g.query(); return g.next() ? g : null; }
    function ago(minutes) { var d = new GlideDateTime(); d.addSeconds(-Math.round(60 * minutes)); return d.getValue(); }
    function later(minutes) { var d = new GlideDateTime(); d.addSeconds(60 * minutes); return d.getValue(); }
    var alarmApi = mod('api/alarm-api.ts');
    var health = mod('health/health.ts');
    var site = ins('x_2362746_sentinel_site', { name: 'ATF Int Site ' + uid, code: 'ATF-INT-' + uid, security_level: 'medium', risk_score: 50 });
    var doorId = 'TEST-ATF-ACDOOR-' + uid;
    var door = ins('x_2362746_sentinel_device', { name: 'ATF Adapter Door', device_id: doorId, site: site, device_type: 'door_contact', ip_address: '10.250.0.7' });
    ins('x_2362746_sentinel_rule', { name: 'ATF forced x1', alarm_type: 'door_forced', group_by: 'device', threshold: 1, window_minutes: 5, incident_priority: '2', order: -1000, active: true, time_condition: 'any' });
    function call(format, body) {
        var res = { status: 0, body: null, setStatus: function (s) { this.status = s; }, setBody: function (b) { this.body = b; } };
        alarmApi.postNativeEvents({ body: { dataString: JSON.stringify(body) }, pathParams: { format: format }, queryParams: {} }, res);
        return res;
    }

    // Signatures are tested in webhook.atf.js. These adapter tests call the route unsigned, so they run in optional mode.
    var MODE = 'x_2362746_sentinel.webhook.signature_mode';
    var originalMode = gs.getProperty(MODE, 'required');

    describe('Vendor adapters (POST /ingest/{format})', function () {
        beforeAll(function () { gs.setProperty(MODE, 'optional'); });
        // Restore explicitly as well as through ATF rollback, so the property cache never keeps the test value.
        afterAll(function () { gs.setProperty(MODE, originalMode); });
        it('an access-control DOOR_FORCED_OPEN event becomes an incident', function () {
            var r = call('access-control', { event_id: 'AC-' + uid, door_id: doorId, event_type: 'DOOR_FORCED_OPEN' });
            expect(r.status).toBe(200);
            expect(r.body.summary.incidents_created).toBe(1);
            expect(r.body.results[0].message).toBe('success');
        });
        it('unsupported events are rejected with a message, not an error', function () {
            var r = call('access-control', [{ event_id: 'X1-' + uid, door_id: doorId, event_type: 'DOOR_OPENED' }]);
            expect(r.status).toBe(400);
            expect(r.body.results[0].message).toContain('Unsupported');
        });
        it('an unknown format returns 404', function () {
            expect(call('syslog', {}).status).toBe(404);
        });
        it('every call is written to the ingest log', function () {
            var log = one('x_2362746_sentinel_ingest', 'endpoint=/ingest/access-control^caller=' + gs.getUserName());
            expect(log).not.toBeNull();
            expect(parseInt(log.getValue('received'), 10)).toBeGreaterThan(0);
        });
    });

    describe('Heartbeat rules', function () {
        it('a heartbeat older than the last one is ignored as stale', function () {
            expect(health.recordHeartbeat({ device_id: doorId }).status).not.toBe('rejected');
            var r = health.recordHeartbeat({ device_id: doorId, timestamp: ago(30) });
            expect(r.status).toBe('stale');
        });
        it('simulated silence takes the device offline at the next health check', function () {
            expect(health.simulateSilence([doorId], 25)).toContain(doorId);
            expect(health.runHealthCheck().newly_offline).toContain(doorId);
            expect(rec('x_2362746_sentinel_device', door).getValue('status')).toBe('offline');
        });
    });

    describe('CMDB sync', function () {
        it('a new device gets a CMDB hardware CI with its name, ID and IP address', function () {
            var d = rec('x_2362746_sentinel_device', door);
            var ciId = d.getValue('configuration_item');
            expect(ciId).toBeTruthy();
            var ci = new GlideRecord('cmdb_ci_hardware');
            expect(ci.get(ciId)).toBe(true);
            expect(ci.getValue('name')).toContain(doorId);
            expect(ci.getValue('ip_address')).toBe('10.250.0.7');
        });
        it('the CI follows the device status (offline → Non-Operational)', function () {
            var ci = new GlideRecord('cmdb_ci_hardware');
            ci.get(rec('x_2362746_sentinel_device', door).getValue('configuration_item'));
            expect(ci.getValue('operational_status')).toBe('2');
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other, so run them in the written order (ATF's Jasmine 3.1 randomizes by default).
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
else if (env.randomizeTests) env.randomizeTests(false);
env.execute();
