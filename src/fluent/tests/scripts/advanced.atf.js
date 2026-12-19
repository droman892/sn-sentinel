/* ATF: advanced correlation (coordinated intrusion, escalation, site risk, schedules, maintenance windows, flapping, merge, async). */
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
    var uid = gs.generateGUID().substring(0, 8);
    function ins(table, values) { var g = new GlideRecord(table); g.initialize(); for (var k in values) g.setValue(k, values[k]); return g.insert(); }
    function rec(table, id) { var g = new GlideRecord(table); g.get(id); return g; }
    function one(table, query) { var g = new GlideRecord(table); g.addEncodedQuery(query); g.orderByDesc('sys_created_on'); g.setLimit(1); g.query(); return g.next() ? g : null; }
    function ago(minutes) { var d = new GlideDateTime(); d.addSeconds(-Math.round(60 * minutes)); return d.getValue(); }
    function later(minutes) { var d = new GlideDateTime(); d.addSeconds(60 * minutes); return d.getValue(); }
    var engine = mod('correlation/engine.ts');
    var rules = mod('correlation/rules.ts');
    var actions = mod('correlation/actions.ts');
    var site = ins('x_2362746_sentinel_site', { name: 'ATF Adv Site ' + uid, code: 'ATF-ADV-' + uid, security_level: 'high', risk_score: 50, utc_offset: -5 });
    var riskySite = ins('x_2362746_sentinel_site', { name: 'ATF Risky Site ' + uid, code: 'ATF-RSK-' + uid, security_level: 'critical', risk_score: 90, utc_offset: -5 });
    function device(name, type, s) { var id = 'TEST-ATF-' + name + '-' + uid; ins('x_2362746_sentinel_device', { name: 'ATF ' + name, device_id: id, site: s || site, device_type: type }); return id; }
    var reader = device('RDR', 'card_reader'), door = device('DOOR', 'door_contact'), sensor = device('SNS', 'intrusion_sensor');
    var cam = device('CAM', 'camera'), flapper = device('FLAP', 'door_contact'), riskyDoor = device('RDOOR', 'door_contact', riskySite);
    var asyncDoor = device('ASYNC', 'door_contact');
    // Own rules with order -1000, so demo rules never decide these tests (all rolled back after the test).
    ins('x_2362746_sentinel_rule', { name: 'ATF badge x2', alarm_type: 'invalid_badge', group_by: 'device', threshold: 2, window_minutes: 10, incident_priority: '2', order: -1000, active: true, time_condition: 'any', escalate_at: 0 });
    ins('x_2362746_sentinel_rule', { name: 'ATF forced x1', alarm_type: 'door_forced', group_by: 'device', threshold: 1, window_minutes: 5, incident_priority: '2', order: -1000, active: true, time_condition: 'any', escalate_at: 0 });
    ins('x_2362746_sentinel_rule', { name: 'ATF held escalate', alarm_type: 'door_held', group_by: 'device', threshold: 1, window_minutes: 30, incident_priority: '3', order: -1000, active: true, time_condition: 'any', escalate_at: 3, escalate_priority: '1' });
    ins('x_2362746_sentinel_combo', { name: 'ATF badge then forced', first_type: 'invalid_badge', second_type: 'door_forced', window_minutes: 15, priority: '1', active: true });
    function send(dev, type, minutesAgo, id, extra) {
        var p = { external_event_id: 'ATF-ADV-' + uid + '-' + id, device_id: dev, alarm_type: type, severity: 2, event_time: ago(minutesAgo) };
        if (extra) for (var k in extra) p[k] = extra[k];
        return engine.ingestAlarm(p);
    }

    describe('Coordinated intrusion', function () {
        var badgeInc, doorRes, parent;
        it('a badge attack creates an incident', function () {
            send(reader, 'invalid_badge', 6, 'b1', { badge_id: 'B-1' });
            var r = send(reader, 'invalid_badge', 5, 'b2', { badge_id: 'B-2' });
            expect(r.incident_action).toBe('created');
            badgeInc = r.security_incident;
        });
        it('a forced door 3 minutes later at the same site creates a coordinated parent incident', function () {
            doorRes = send(door, 'door_forced', 2, 'f1');
            expect(doorRes.incident_action).toBe('created');
            expect(doorRes.coordinated_incident).toMatch(/^SSI/);
            parent = one('x_2362746_sentinel_incident', 'number=' + doorRes.coordinated_incident);
            expect(parent.getValue('coordinated')).toBe('1');
            expect(parent.getValue('alarm_type')).toBe('coordinated');
            expect(parent.getValue('priority')).toBe('1');
            expect(parent.getValue('short_description')).toContain('Coordinated Intrusion: Invalid Badge Attempts');
        });
        it('both incidents are children of the parent, and the parent counts all alarms', function () {
            expect(one('x_2362746_sentinel_incident', 'number=' + badgeInc).getValue('parent')).toBe(parent.getUniqueValue());
            expect(one('x_2362746_sentinel_incident', 'number=' + doorRes.security_incident).getValue('parent')).toBe(parent.getUniqueValue());
            expect(rec('x_2362746_sentinel_incident', parent.getUniqueValue()).getValue('alarm_count')).toBe('3');
        });
        it('the parent summary describes the sequence and an intrusion response', function () {
            var s = rec('x_2362746_sentinel_incident', parent.getUniqueValue()).getValue('summary');
            expect(s).toContain('then Door Forced Open');
            expect(s).toContain('active intrusion');
        });
    });

    describe('Incident summary', function () {
        it('every new incident gets a 3-line summary with badges counted', function () {
            var s = one('x_2362746_sentinel_incident', 'alarm_type=invalid_badge^site=' + site).getValue('summary');
            expect(s.indexOf('What happened:')).toBe(0);
            expect(s).toContain('using 2 different badges');
            expect(s).toContain('Next step:');
        });
    });

    describe('Escalation by alarm count', function () {
        it('starts at the rule priority and escalates to P1 at the 3rd alarm', function () {
            var a = send(sensor, 'door_held', 9, 'h1');
            expect(one('x_2362746_sentinel_incident', 'number=' + a.security_incident).getValue('priority')).toBe('3');
            send(sensor, 'door_held', 8, 'h2');
            var c = send(sensor, 'door_held', 7, 'h3');
            expect(c.escalated).toBe(true);
            var inc = one('x_2362746_sentinel_incident', 'number=' + a.security_incident);
            expect(inc.getValue('priority')).toBe('1');
            expect(inc.getValue('priority_reason')).toContain('Escalated');
        });
    });

    describe('Site risk changes priority', function () {
        it('a high-risk site (90) raises a P2 rule to P1 and says why', function () {
            var r = send(riskyDoor, 'door_forced', 1, 'risk');
            var inc = one('x_2362746_sentinel_incident', 'number=' + r.security_incident);
            expect(inc.getValue('priority')).toBe('1');
            expect(inc.getValue('priority_reason')).toContain('Raised from P2: site risk score 90');
        });
    });

    describe('Rule schedules', function () {
        it('an alarm outside every rule schedule is suppressed with reason outside_schedule', function () {
            var business = rules.isBusinessHours(new GlideDateTime().getNumericValue(), -5);
            var r = ins('x_2362746_sentinel_rule', { name: 'ATF offline schedule', alarm_type: 'device_offline', group_by: 'device', threshold: 1, window_minutes: 5, incident_priority: '3', order: -1000, active: true, time_condition: business ? 'after_hours' : 'business_hours' });
            var res = send(cam, 'device_offline', 0, 'sch1');
            expect(res.state).toBe('suppressed');
            expect(res.suppression_reason).toBe('outside_schedule');
            var g = rec('x_2362746_sentinel_rule', r); g.setValue('time_condition', 'any'); g.update();
            expect(send(cam, 'device_offline', 0, 'sch2').incident_action).toBe('created');
        });
    });

    describe('Maintenance window', function () {
        it('alarms from a device in an active window are suppressed, never an incident', function () {
            var dev = new GlideRecord('x_2362746_sentinel_device'); dev.get('device_id', door);
            ins('x_2362746_sentinel_mwindow', { name: 'ATF window', site: site, device: dev.getUniqueValue(), start: ago(60), end: later(60), active: true });
            var r = send(door, 'door_forced', 0, 'mw1');
            expect(r.state).toBe('suppressed');
            expect(r.suppression_reason).toBe('maintenance_window');
            expect(r.incident_action).toBe('none');
        });
    });

    describe('Flapping device', function () {
        it('after 20 alarms in 10 minutes the device is flapping: suppressed + one maintenance task', function () {
            var last;
            for (var i = 0; i < 21; i++) last = send(flapper, 'motion', 9 - i * 0.4, 'flap' + i);
            expect(last.state).toBe('suppressed');
            expect(last.suppression_reason).toBe('flapping');
            var dev = new GlideRecord('x_2362746_sentinel_device'); dev.get('device_id', flapper);
            var t = new GlideRecord('x_2362746_sentinel_maint'); t.addQuery('device', dev.getUniqueValue()); t.addQuery('reason', 'flapping'); t.query();
            expect(t.getRowCount()).toBe(1);
        });
    });

    describe('Concurrency guard', function () {
        it('two open incidents for the same key and episode are merged into the oldest', function () {
            var key = 'atf|merge|' + uid;
            var first = ins('x_2362746_sentinel_incident', { short_description: 'ATF merge A', correlation_key: key, alarm_count: 2, site: site, first_alarm_time: ago(4), last_alarm_time: ago(3) });
            var second = ins('x_2362746_sentinel_incident', { short_description: 'ATF merge B', correlation_key: key, alarm_count: 1, site: site, first_alarm_time: ago(2), last_alarm_time: ago(2) });
            ins('x_2362746_sentinel_alarm', { alarm_type: 'motion', security_incident: second, state: 'correlated', external_event_id: 'ATF-MERGE-' + uid });
            expect(engine.mergeDuplicateIncidents(key, ago(12), later(10))).toBe(first);
            expect(rec('x_2362746_sentinel_incident', second).getValue('state')).toBe('7');
            expect(one('x_2362746_sentinel_alarm', 'external_event_id=ATF-MERGE-' + uid).getValue('security_incident')).toBe(first);
            expect(rec('x_2362746_sentinel_incident', first).getValue('alarm_count')).toBe('3');
        });
        it('an older open incident from a different episode is NOT merged (regression)', function () {
            var key = 'atf|episode|' + uid;
            var old = ins('x_2362746_sentinel_incident', { short_description: 'ATF old episode', correlation_key: key, alarm_count: 1, site: site, first_alarm_time: ago(300), last_alarm_time: ago(300) });
            var fresh = ins('x_2362746_sentinel_incident', { short_description: 'ATF new episode', correlation_key: key, alarm_count: 1, site: site, first_alarm_time: ago(1), last_alarm_time: ago(1) });
            expect(engine.mergeDuplicateIncidents(key, ago(11), later(10))).toBe(fresh);
            expect(rec('x_2362746_sentinel_incident', old).getValue('active')).toBe('1');
            expect(rec('x_2362746_sentinel_incident', fresh).getValue('active')).toBe('1');
        });
    });

    describe('Async ingestion', function () {
        it('mode=async stores the alarm as new; the Script Action correlates it', function () {
            var q = engine.ingestAlarm({ external_event_id: 'ATF-ASYNC-' + uid, device_id: asyncDoor, alarm_type: 'door_forced', severity: 1 }, { async: true });
            expect(q.status).toBe('queued');
            var a = rec('x_2362746_sentinel_alarm', q.alarm_sys_id);
            expect(a.getValue('state')).toBe('new');
            actions.onCorrelateEvent(a);
            expect(rec('x_2362746_sentinel_alarm', q.alarm_sys_id).getValue('state')).toBe('correlated');
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other, so run them in the written order (ATF's Jasmine 3.1 randomizes by default).
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
else if (env.randomizeTests) env.randomizeTests(false);
env.execute();
