/* ATF: correlation engine end to end (runs as a test user with x_2362746_sentinel.admin). */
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
    var engine = mod(P + 'correlation/engine.ts');
    var uid = gs.generateGUID().substring(0, 8);

    function ins(table, values) {
        var g = new GlideRecord(table);
        g.initialize();
        for (var k in values) g.setValue(k, values[k]);
        return g.insert();
    }
    function get(table, query) {
        var g = new GlideRecord(table);
        g.addEncodedQuery(query);
        g.query();
        return g.next() ? g : null;
    }
    function ago(minutes) {
        var d = new GlideDateTime();
        d.addSeconds(-60 * minutes);
        return d.getValue();
    }

    var anyGroup = get('sys_user_group', 'active=true');
    var site = ins('x_2362746_sentinel_site', { name: 'ATF Site ' + uid, code: 'ATF-' + uid, security_level: 'high', support_group: anyGroup ? anyGroup.getUniqueValue() : '' });
    var doorA = 'TEST-ATF-A-' + uid, doorB = 'TEST-ATF-B-' + uid;
    ins('x_2362746_sentinel_device', { name: 'ATF Door A', device_id: doorA, site: site, device_type: 'door_contact' });
    ins('x_2362746_sentinel_device', { name: 'ATF Door B', device_id: doorB, site: site, device_type: 'door_contact' });
    // Lowest order wins, so this rule overrides the demo rule during the test (rolled back after).
    var rule = ins('x_2362746_sentinel_rule', { name: 'ATF door held x2', alarm_type: 'door_held', group_by: 'device', threshold: 2, window_minutes: 10, incident_priority: '2', order: -1000, active: true });

    function alarm(device, minutesAgo, id, type) {
        return engine.ingestAlarm({ external_event_id: 'ATF-' + uid + '-' + id, device_id: device, alarm_type: type || 'door_held', severity: 3, event_time: ago(minutesAgo) });
    }

    describe('SN Sentinel correlation engine', function () {
        var r1, r2, r3, incident;

        it('1st alarm below the threshold is suppressed', function () {
            r1 = alarm(doorA, 6, '1');
            expect(r1.status).toBe('created');
            expect(r1.state).toBe('suppressed');
            expect(r1.incident_action).toBe('none');
            expect(r1.message).toContain('Below threshold');
        });

        it('2nd alarm in the window reaches the threshold and creates one incident', function () {
            r2 = alarm(doorA, 4, '2');
            expect(r2.incident_action).toBe('created');
            expect(r2.message).toBe('success');
            expect(r2.security_incident).toMatch(/^SSI/);
            incident = get('x_2362746_sentinel_incident', 'number=' + r2.security_incident);
            expect(incident).not.toBeNull();
            expect(incident.getValue('alarm_count')).toBe('2');
            expect(incident.getValue('priority')).toBe('2');
            expect(incident.getValue('correlation_rule')).toBe(rule);
            expect(incident.getValue('site')).toBe(site);
            expect(incident.getValue('short_description')).toContain('Door Held Open x2 in 10 min');
            if (anyGroup) expect(incident.getValue('assignment_group')).toBe(anyGroup.getUniqueValue());
        });

        it('links the earlier suppressed alarm to the new incident', function () {
            var a1 = get('x_2362746_sentinel_alarm', 'external_event_id=ATF-' + uid + '-1');
            expect(a1.getValue('state')).toBe('correlated');
            expect(a1.getValue('security_incident')).toBe(incident.getUniqueValue());
        });

        it('3rd alarm attaches to the open incident instead of creating a new one', function () {
            r3 = alarm(doorA, 2, '3');
            expect(r3.incident_action).toBe('attached');
            expect(r3.message).toBe('success');
            expect(r3.security_incident).toBe(r2.security_incident);
            expect(get('x_2362746_sentinel_incident', 'number=' + r2.security_incident).getValue('alarm_count')).toBe('3');
        });

        it('the same external_event_id is processed only once', function () {
            var dup = alarm(doorA, 2, '3');
            expect(dup.status).toBe('duplicate');
            expect(dup.message).toContain('already received');
            expect(dup.alarm).toBe(r3.alarm);
        });

        it('an alarm on another device does not join the incident', function () {
            var other = alarm(doorB, 2, 'b1');
            expect(other.state).toBe('suppressed');
            expect(other.incident_action).toBe('none');
        });

        it('a late alarm from hours before the incident does not attach to it (regression)', function () {
            var late = alarm(doorA, 180, 'late');
            expect(late.incident_action).not.toBe('attached');
        });

        it('rejects an unknown alarm type', function () {
            var bad = alarm(doorA, 1, 'bad', 'bogus');
            expect(bad.status).toBe('rejected');
            expect(bad.message).toContain('alarm_type must be one of');
        });

        it('saves an alarm from an unknown device but does not correlate it', function () {
            var unknown = alarm('TEST-ATF-NOPE-' + uid, 1, 'unknown');
            expect(unknown.status).toBe('created');
            expect(unknown.incident_action).toBe('none');
            expect(unknown.message).toContain('Unknown device_id');
        });

        it('business rule: closing the incident closes its alarms', function () {
            var inc = get('x_2362746_sentinel_incident', 'number=' + r2.security_incident);
            inc.setValue('state', '3');
            inc.update();
            var open = new GlideRecord('x_2362746_sentinel_alarm');
            open.addQuery('security_incident', inc.getUniqueValue());
            open.addQuery('state', '!=', 'closed');
            open.query();
            expect(open.getRowCount()).toBe(0);
        });
    });
})(outputs, steps, params, stepResult, assertEqual);
// Specs build on each other (1st alarm, 2nd alarm, ...), so run them in the written order.
// ATF's Jasmine 3.1 randomizes the order by default.
var env = jasmine.getEnv();
if (env.configure) env.configure({ random: false });
else if (env.randomizeTests) env.randomizeTests(false);
env.execute();
