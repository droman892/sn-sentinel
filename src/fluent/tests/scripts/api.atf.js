/* ATF: REST handlers with mock request/response objects (runs as a test user with x_2362746_sentinel.admin). */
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
        return require(path || ('x_2362746_sentinel/sn-sentinel/1.1.0/src/server/' + rel));
    }
    var P = 'api/';
    var alarmApi = mod(P + 'alarm-api.ts');
    var healthApi = mod(P + 'health-api.ts');
    var dashboardApi = mod(P + 'dashboard-api.ts');

    function call(handler, body) {
        var res = { status: 0, body: null, setStatus: function (s) { this.status = s; }, setBody: function (b) { this.body = b; } };
        handler({ body: { dataString: body } }, res);
        return res;
    }

    describe('SN Sentinel REST handlers', function () {
        it('POST /alarms: invalid JSON returns 400', function () {
            expect(call(alarmApi.postAlarms, '{not json').status).toBe(400);
        });

        it('POST /alarms: an empty batch returns 400', function () {
            expect(call(alarmApi.postAlarms, '[]').status).toBe(400);
        });

        it('POST /alarms: more than 200 alarms returns 400', function () {
            var big = [];
            for (var i = 0; i < 201; i++) big.push({ device_id: 'X', alarm_type: 'motion' });
            expect(call(alarmApi.postAlarms, JSON.stringify(big)).status).toBe(400);
        });

        it('POST /alarms: a batch of only invalid alarms returns 400 with a summary', function () {
            var r = call(alarmApi.postAlarms, JSON.stringify([{ alarm_type: 'bogus' }]));
            expect(r.status).toBe(400);
            expect(r.body.summary.rejected).toBe(1);
        });

        it('POST /heartbeats: an empty batch returns 400', function () {
            expect(call(healthApi.postHeartbeats, '[]').status).toBe(400);
        });

        it('GET /dashboard: returns KPIs, sites and the alarm feed', function () {
            var r = call(dashboardApi.getDashboard, '');
            expect(r.status).toBe(200);
            expect(typeof r.body.kpis.noise_reduction_pct).toBe('number');
            expect(typeof r.body.kpis.devices_total).toBe('number');
            expect(Array.isArray(r.body.sites)).toBe(true);
            expect(Array.isArray(r.body.recent_alarms)).toBe(true);
            expect(r.body.is_admin).toBe(true);
            expect(typeof r.body.api_health.calls_1h).toBe('number');
            expect(typeof r.body.totals.open_incidents).toBe('number');
            expect(typeof r.body.kpis.open_coordinated).toBe('number');
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other (1st alarm, 2nd alarm, ...), so run them in the written order.
// ATF's Jasmine 3.1 randomizes the order by default.
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
else if (env.randomizeTests) env.randomizeTests(false);
env.execute();
