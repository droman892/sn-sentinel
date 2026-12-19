/* ATF: response playbooks - steps are attached to new incidents, operators work them, the audit trail is kept. */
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
    var api = mod('api/playbook-api.ts');
    var uid = gs.generateGUID().substring(0, 8);

    function call(incidentId, stepId, body) {
        var res = { status: 0, body: null, setStatus: function (s) { this.status = s; }, setBody: function (b) { this.body = b; } };
        var left = JSON.stringify(body); // read-once body, like the platform
        api.postStep({ body: { get dataString() { var v = left; left = ''; return v; } }, pathParams: { incident: incidentId, step: stepId } }, res);
        return res;
    }
    function stepIds(incidentId) {
        var ids = [];
        var s = new GlideRecord('x_2362746_sentinel_rstep');
        s.addQuery('security_incident', incidentId);
        s.orderBy('order');
        s.query();
        while (s.next()) ids.push(s.getUniqueValue());
        return ids;
    }
    function incident(id) { var g = new GlideRecord('x_2362746_sentinel_incident'); g.get(id); return g; }
    function lastNote(id) { return String(incident(id).work_notes.getJournalEntry(1) || ''); }

    // Our own playbook wins over the baseline one (order -1000).
    var pb = new GlideRecord('x_2362746_sentinel_playbook');
    pb.initialize();
    pb.setValue('name', 'ATF tamper playbook ' + uid);
    pb.setValue('alarm_type', 'tamper');
    pb.setValue('order', -1000);
    pb.setValue('active', true);
    pb.setValue('steps', '1. Check camera\n\n- Call site\n3) Send guard');
    var pbId = pb.insert();

    var inc = new GlideRecord('x_2362746_sentinel_incident');
    inc.initialize();
    inc.setValue('short_description', 'ATF playbook incident ' + uid);
    inc.setValue('alarm_type', 'tamper');
    var incId = inc.insert();
    var ids = [];

    describe('SN Sentinel response playbooks', function () {
        it('a new incident gets the playbook steps (numbering and blank lines removed)', function () {
            ids = stepIds(incId);
            expect(ids.length).toBe(3);
            var s = new GlideRecord('x_2362746_sentinel_rstep');
            s.get(ids[1]);
            expect(s.getValue('step')).toBe('Call site');
            expect(s.getValue('state')).toBe('pending');
            var i = incident(incId);
            expect(i.getValue('playbook')).toBe(pbId);
            expect(i.getValue('steps_total')).toBe('3');
            expect(i.getValue('acknowledged_at') || '').toBe('');
        });

        it('completing the first step stamps who/when, acknowledges the incident and writes a work note', function () {
            var r = call(incId, ids[0], { action: 'done', note: 'Camera shows a contractor' });
            expect(r.status).toBe(200);
            expect(r.body.steps_done).toBe(1);
            expect(r.body.acknowledged_at).not.toBe('');
            var s = new GlideRecord('x_2362746_sentinel_rstep');
            s.get(ids[0]);
            expect(s.getValue('completed_by')).toBe(gs.getUserID());
            expect(s.getValue('completed_at')).not.toBe(null);
            expect(lastNote(incId)).toContain('Playbook step 1/3 completed');
            expect(lastNote(incId)).toContain('Camera shows a contractor');
        });

        it('skipping a step without a note is refused (400)', function () {
            expect(call(incId, ids[1], { action: 'skipped' }).status).toBe(400);
        });

        it('the same rule applies in the form/list: a skip without a note is not saved', function () {
            var s = new GlideRecord('x_2362746_sentinel_rstep');
            s.get(ids[1]);
            s.setValue('state', 'skipped');
            s.setValue('note', '');
            s.update();
            var again = new GlideRecord('x_2362746_sentinel_rstep');
            again.get(ids[1]);
            expect(again.getValue('state')).toBe('pending');
        });

        it('an unknown action is refused (400)', function () {
            expect(call(incId, ids[1], { action: 'finished' }).status).toBe(400);
        });

        it('a step from another incident is refused (404)', function () {
            var other = new GlideRecord('x_2362746_sentinel_incident');
            other.initialize();
            other.setValue('short_description', 'ATF other ' + uid);
            var otherId = other.insert();
            expect(call(otherId, ids[1], { action: 'done' }).status).toBe(404);
        });

        it('skip with a reason, then complete the last step: the playbook is complete', function () {
            expect(call(incId, ids[1], { action: 'skipped', note: 'Site closed for the holiday' }).body.steps_done).toBe(2);
            var r = call(incId, ids[2], { action: 'done' });
            expect(r.body.steps_done).toBe(3);
            expect(lastNote(incId)).toContain('ready to close');
        });

        it('reopening a step clears the stamp and lowers the progress', function () {
            var r = call(incId, ids[2], { action: 'pending' });
            expect(r.body.steps_done).toBe(2);
            var s = new GlideRecord('x_2362746_sentinel_rstep');
            s.get(ids[2]);
            expect(s.getValue('completed_by') || '').toBe('');
            expect(incident(incId).getValue('acknowledged_at')).not.toBe(null);
        });

        it('steps on a closed incident cannot be completed (409)', function () {
            var i = incident(incId);
            i.setValue('state', '3');
            i.update();
            expect(call(incId, ids[2], { action: 'done' }).status).toBe(409);
        });

        it('an incident type with no active playbook gets no steps', function () {
            var p = new GlideRecord('x_2362746_sentinel_incident');
            p.initialize();
            p.setValue('short_description', 'ATF no playbook ' + uid);
            var pid = p.insert();
            expect(stepIds(pid).length).toBe(0);
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other, so run them in the written order (ATF's Jasmine 3.1 randomizes by default).
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
