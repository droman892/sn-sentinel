/* ATF: device health end to end (runs as a test user with x_2362746_sentinel.admin). */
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
    var P = '';
    var health = mod(P + 'health/health.ts');
    var uid = gs.generateGUID().substring(0, 8);

    function ins(table, values) {
        var g = new GlideRecord(table);
        g.initialize();
        for (var k in values) g.setValue(k, values[k]);
        return g.insert();
    }
    function rec(table, id) { var g = new GlideRecord(table); g.get(id); return g; }
    function ago(minutes) { var d = new GlideDateTime(); d.addSeconds(-60 * minutes); return d.getValue(); }
    function openTasks(deviceSysId) {
        var t = new GlideRecord('x_2362746_sentinel_maint');
        t.addActiveQuery();
        t.addQuery('device', deviceSysId);
        t.query();
        return t.getRowCount();
    }

    var critical = ins('x_2362746_sentinel_site', { name: 'ATF Critical Site ' + uid, code: 'ATF-C-' + uid, security_level: 'critical' });
    var medium = ins('x_2362746_sentinel_site', { name: 'ATF Medium Site ' + uid, code: 'ATF-M-' + uid, security_level: 'medium' });
    var silentId = 'TEST-ATF-SILENT-' + uid;
    // demo_silenced = this device really went quiet (in demo mode the keep-alive revives every other device).
    var silent = ins('x_2362746_sentinel_device', { name: 'ATF Silent Sensor', device_id: silentId, site: critical, device_type: 'intrusion_sensor', status: 'online', heartbeat_interval: 300, last_heartbeat: ago(30), demo_silenced: true });
    // Overdue only because the scheduled job ran late (sleeping PDI): it must NOT go offline in demo mode.
    var lateJobId = 'TEST-ATF-LATE-' + uid;
    var lateJob = ins('x_2362746_sentinel_device', { name: 'ATF Late-Job Camera', device_id: lateJobId, site: medium, device_type: 'camera', status: 'online', heartbeat_interval: 300, last_heartbeat: ago(30) });
    var originalDemoMode = gs.getProperty('x_2362746_sentinel.demo_mode', 'true');
    gs.setProperty('x_2362746_sentinel.demo_mode', 'true');
    var healthy = ins('x_2362746_sentinel_device', { name: 'ATF Healthy Camera', device_id: 'TEST-ATF-OK-' + uid, site: medium, device_type: 'camera', status: 'online', heartbeat_interval: 300, last_heartbeat: ago(1) });
    var parked = ins('x_2362746_sentinel_device', { name: 'ATF Parked Reader', device_id: 'TEST-ATF-MNT-' + uid, site: medium, device_type: 'card_reader', status: 'maintenance', heartbeat_interval: 300, last_heartbeat: ago(120) });

    describe('SN Sentinel device health', function () {
        var first;
        afterAll(function () { gs.setProperty('x_2362746_sentinel.demo_mode', originalDemoMode); });

        it('marks a device offline after 2 missed heartbeats', function () {
            first = health.runHealthCheck();
            expect(first.newly_offline).toContain(silentId);
            expect(rec('x_2362746_sentinel_device', silent).getValue('status')).toBe('offline');
        });

        it('demo mode: a late scheduled job does not take a healthy device offline (no mass outage)', function () {
            expect(first.newly_offline).not.toContain(lateJobId);
            expect(rec('x_2362746_sentinel_device', lateJob).getValue('status')).toBe('online');
        });

        it('opens one maintenance task with High priority at a critical site', function () {
            var t = new GlideRecord('x_2362746_sentinel_maint');
            t.addQuery('device', silent);
            t.addActiveQuery();
            t.query();
            expect(t.next()).toBe(true);
            expect(t.getValue('priority')).toBe('2');
            expect(t.getValue('reason')).toBe('offline');
            expect(t.getValue('short_description')).toContain('Device Offline');
        });

        it('a second health check does not create a duplicate task', function () {
            health.runHealthCheck();
            expect(openTasks(silent)).toBe(1);
        });

        it('keeps a healthy device online', function () {
            expect(rec('x_2362746_sentinel_device', healthy).getValue('status')).toBe('online');
        });

        it('ignores devices in maintenance', function () {
            expect(rec('x_2362746_sentinel_device', parked).getValue('status')).toBe('maintenance');
            expect(openTasks(parked)).toBe(0);
        });

        it('a heartbeat recovers the device, clears the silenced flag and closes its task', function () {
            var r = health.recordHeartbeat({ device_id: silentId });
            expect(r.status).toBe('recovered');
            expect(rec('x_2362746_sentinel_device', silent).getValue('status')).toBe('online');
            expect(['0', 'false']).toContain(String(rec('x_2362746_sentinel_device', silent).getValue('demo_silenced')));
            expect(openTasks(silent)).toBe(0);
        });

        it('rejects a heartbeat from an unknown device', function () {
            expect(health.recordHeartbeat({ device_id: 'TEST-ATF-NOPE-' + uid }).status).toBe('rejected');
            expect(health.recordHeartbeat({}).status).toBe('rejected');
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other (1st alarm, 2nd alarm, ...), so run them in the written order.
// ATF's Jasmine 3.1 randomizes the order by default.
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
else if (env.randomizeTests) env.randomizeTests(false);
env.execute();
