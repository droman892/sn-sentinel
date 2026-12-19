/* ATF: HMAC-SHA256 webhook signatures on POST /ingest/{format}. Properties are restored by ATF rollback. */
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
    var alarmApi = mod('api/alarm-api.ts');
    var hmac = mod('security/hmac.ts');
    var MODE = 'x_2362746_sentinel.webhook.signature_mode';
    var SECRET_PROP = 'x_2362746_sentinel.webhook.secret';
    var KEY = 'atf-only-signing-key-' + gs.generateGUID(); // random per run, never a real secret
    // An unsupported event: if the signature check passes, the adapter rejects it with 400 (not 401).
    var body = JSON.stringify([{ event_id: 'ATF-SIG-' + gs.generateGUID(), door_id: 'TEST-ATF-SIG', event_type: 'DOOR_OPENED' }]);
    function now() { return String(Math.floor(new Date().getTime() / 1000)); }

    // Like the platform: request.body.dataString can be read only once (a second read returns '').
    function onceBody(text) { var left = text; return { get dataString() { var v = left; left = ''; return v; } }; }
    function call(headers, dataString) {
        var res = { status: 0, body: null, setStatus: function (s) { this.status = s; }, setBody: function (b) { this.body = b; } };
        alarmApi.postNativeEvents({ body: onceBody(dataString || body), headers: headers || {}, pathParams: { format: 'access-control' } }, res);
        return res;
    }
    // 400 from the adapter (summary.rejected) proves the request passed the signature check AND the body was parsed.
    function passed(r) { return r.status === 400 && !!r.body && !!r.body.summary && r.body.summary.rejected === 1; }
    function signed(ts, b, key) {
        return { 'X-Sentinel-Timestamp': ts, 'X-Sentinel-Signature': hmac.sign(key || KEY, ts, b || body) };
    }

    var originalMode = gs.getProperty(MODE, 'optional');
    var originalSecret = gs.getProperty(SECRET_PROP, '');
    gs.setProperty(SECRET_PROP, KEY);

    describe('SN Sentinel webhook signatures', function () {
        // Restore explicitly as well as through ATF rollback, so the property cache never keeps a test value.
        afterAll(function () {
            gs.setProperty(MODE, originalMode);
            if (originalSecret) gs.setProperty(SECRET_PROP, originalSecret);
        });

        it('required: a valid, fresh signature passes the check', function () {
            gs.setProperty(MODE, 'required');
            expect(passed(call(signed(now())))).toBe(true);
        });

        it('required: a request without a signature is refused (401)', function () {
            var r = call({});
            expect(r.status).toBe(401);
            expect(r.body.error).toContain('missing');
        });

        it('required: a signature made with another key is refused (401)', function () {
            var r = call(signed(now(), body, 'wrong-key'));
            expect(r.status).toBe(401);
            expect(r.body.error).toContain('does not match');
        });

        it('required: a changed body with the original signature is refused (401)', function () {
            var h = signed(now());
            expect(call(h, body.replace('DOOR_OPENED', 'DOOR_FORCED_OPEN')).status).toBe(401);
        });

        it('required: an old timestamp is refused even when correctly signed (replay window)', function () {
            var old = String(Math.floor(new Date().getTime() / 1000) - 1000);
            var r = call(signed(old));
            expect(r.status).toBe(401);
            expect(r.body.error).toContain('replay window');
        });

        it('the refusal is written to the ingest log with status 401', function () {
            var log = new GlideRecord('x_2362746_sentinel_ingest');
            log.addQuery('endpoint', '/ingest/access-control');
            log.addQuery('status_code', 401);
            log.addQuery('caller', gs.getUserName());
            log.query();
            expect(log.getRowCount()).toBeGreaterThan(0);
        });

        it('optional: an unsigned request passes, a bad signature is still refused', function () {
            gs.setProperty(MODE, 'optional');
            expect(passed(call({}))).toBe(true);
            expect(call(signed(now(), body, 'wrong-key')).status).toBe(401);
        });

        it('off: signatures are not checked', function () {
            gs.setProperty(MODE, 'off');
            expect(passed(call(signed(now(), body, 'wrong-key')))).toBe(true);
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
