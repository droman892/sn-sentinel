/* ATF: a user without SN Sentinel roles is refused by every API handler (403). */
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
        return require(path || ('x_2362746_sentinel/sn-sentinel/1.0.0/src/server/' + rel));
    }
    var P = 'api/';
    var handlers = {
        'POST /alarms': mod(P + 'alarm-api.ts').postAlarms,
        'POST /ingest/{format}': mod(P + 'alarm-api.ts').postNativeEvents,
        'POST /demo/outage': mod(P + 'demo-api.ts').postDemoOutage,
        'POST /heartbeats': mod(P + 'health-api.ts').postHeartbeats,
        'POST /health-check': mod(P + 'health-api.ts').postHealthCheck,
        'GET /dashboard': mod(P + 'dashboard-api.ts').getDashboard,
        'POST /demo/reset': mod(P + 'demo-api.ts').postDemoReset,
        'POST /demo/history': mod(P + 'demo-api.ts').postDemoHistory,
        'POST /incidents/{incident}/steps/{step}': mod(P + 'playbook-api.ts').postStep,
    };
    describe('SN Sentinel API authorization', function () {
        Object.keys(handlers).forEach(function (name) {
            it(name + ' returns 403 without a role', function () {
                var res = { status: 0, setStatus: function (s) { this.status = s; }, setBody: function () {} };
                handlers[name]({ body: { dataString: '[]' }, pathParams: { format: 'vms' } }, res);
                expect(res.status).toBe(403);
            });
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other (1st alarm, 2nd alarm, ...), so run them in the written order.
// ATF's Jasmine 3.1 randomizes the order by default.
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
else if (env.randomizeTests) env.randomizeTests(false);
env.execute();
