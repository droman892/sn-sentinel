#!/usr/bin/env node
/**
 * Runs the SN Sentinel ATF suite on an instance through the ServiceNow CI/CD API and reports the result.
 *
 * Env: SN_INSTANCE_URL, SN_USER, SN_PASSWORD   (a user that can run ATF, for example admin)
 *      ATF_SUITE (optional, default "SN Sentinel - Full regression")
 *
 * Output: console table, atf-results.xml (JUnit), and a Markdown summary in $GITHUB_STEP_SUMMARY when set.
 * Exit code: 0 = all tests passed, 1 = a test failed, 2 = could not run.
 */
import { writeFileSync, appendFileSync } from 'node:fs'

const INSTANCE = (process.env.SN_INSTANCE_URL || '').replace(/\/$/, '')
const SUITE = process.env.ATF_SUITE || 'SN Sentinel - Full regression'
const TIMEOUT_MS = Number(process.env.ATF_TIMEOUT_MS || 15 * 60 * 1000)

if (!INSTANCE || !process.env.SN_USER || !process.env.SN_PASSWORD) {
    console.error('Set SN_INSTANCE_URL, SN_USER and SN_PASSWORD.')
    process.exit(2)
}
const AUTH = 'Basic ' + Buffer.from(`${process.env.SN_USER}:${process.env.SN_PASSWORD}`).toString('base64')

async function api(method, path) {
    const res = await fetch(INSTANCE + path, { method, headers: { Accept: 'application/json', Authorization: AUTH } })
    const text = await res.text()
    if (res.status === 401) throw new Error('401 Unauthorized. Check SN_USER / SN_PASSWORD (the user needs snc_basic_auth_api_access if Basic auth is restricted).')
    if (!res.ok) throw new Error(`${method} ${path} → HTTP ${res.status}: ${text.slice(0, 300)}`)
    return JSON.parse(text).result
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const esc = (s) => String(s ?? '').replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]))
const q = encodeURIComponent

async function main() {
    // 1. Find the suite
    const suites = await api('GET', `/api/now/table/sys_atf_test_suite?sysparm_query=name=${q(SUITE)}&sysparm_fields=sys_id,name&sysparm_limit=1`)
    if (!suites.length) throw new Error(`ATF suite "${SUITE}" not found on ${INSTANCE}. Deploy the app first.`)
    const suiteId = suites[0].sys_id
    console.log(`▶ Running ATF suite "${SUITE}" on ${INSTANCE}`)

    // 2. Start the run (CI/CD API, plugin com.sn_cicd_spoke)
    const start = await api('POST', `/api/sn_cicd/testsuite/run?test_suite_sys_id=${suiteId}`)
    const progressId = start.links.progress.id

    // 3. Wait for it
    const started = Date.now()
    let progress
    for (;;) {
        await sleep(5000)
        progress = await api('GET', `/api/sn_cicd/progress/${progressId}`)
        process.stdout.write(`  ${progress.status_label} ${progress.percent_complete}%\r`)
        if (Number(progress.percent_complete) >= 100 || ['2', '3', '4'].includes(String(progress.status))) break
        if (Date.now() - started > TIMEOUT_MS) throw new Error('Timed out waiting for the ATF suite.')
    }
    console.log('')
    if (!progress.links?.results?.id) {
        throw new Error(`ATF did not produce results: ${progress.status_label} ${progress.status_message || progress.error || ''}. ` +
            'Is the property sn_atf.runner.enabled set to true?')
    }

    // 4. Collect results per test, with the Jasmine output of failed steps
    const resultId = progress.links.results.id
    const tests = await api('GET', `/api/now/table/sys_atf_test_result?sysparm_query=parent=${resultId}&sysparm_fields=sys_id,test.name,status,run_time&sysparm_display_value=false`)
    const rows = []
    for (const t of tests) {
        let detail = ''
        if (t.status !== 'success') {
            const steps = await api('GET', `/api/now/table/sys_atf_test_result_step?sysparm_query=test_result=${t.sys_id}^status!=success&sysparm_fields=output,summary`)
            const out = (steps[0]?.output || steps[0]?.summary || '').replace(/<[^>]+>/g, '')
            const i = out.indexOf('Tests Complete')
            detail = (i >= 0 ? out.slice(i) : out.slice(-1500)).trim()
        }
        rows.push({ name: t['test.name'], status: t.status, seconds: parseDuration(t.run_time), detail })
    }
    rows.sort((a, b) => a.name.localeCompare(b.name))
    const failed = rows.filter((r) => r.status !== 'success')

    // 5. Report
    console.log('')
    for (const r of rows) console.log(`  ${r.status === 'success' ? '✔' : '✖'} ${r.name} (${r.seconds}s)`)
    for (const r of failed) console.log(`\n✖ ${r.name}\n${r.detail}`)
    console.log(`\nATF: ${rows.length - failed.length} passed, ${failed.length} failed`)
    console.log(`Results: ${INSTANCE}/sys_atf_test_suite_result.do?sys_id=${resultId}`)

    const junit = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        `<testsuites name="ATF" tests="${rows.length}" failures="${failed.length}">`,
        `  <testsuite name="${esc(SUITE)}" tests="${rows.length}" failures="${failed.length}">`,
        ...rows.map((r) => r.status === 'success'
            ? `    <testcase classname="ATF" name="${esc(r.name)}" time="${r.seconds}"/>`
            : `    <testcase classname="ATF" name="${esc(r.name)}" time="${r.seconds}"><failure message="${esc(r.status)}">${esc(r.detail)}</failure></testcase>`),
        '  </testsuite>',
        '</testsuites>',
    ].join('\n')
    writeFileSync('atf-results.xml', junit)

    if (process.env.GITHUB_STEP_SUMMARY) {
        appendFileSync(process.env.GITHUB_STEP_SUMMARY, [
            `### ATF on the instance: ${failed.length ? '❌ failed' : '✅ passed'}`,
            '',
            '| Test | Result | Time |',
            '|------|--------|------|',
            ...rows.map((r) => `| ${r.name} | ${r.status === 'success' ? '✅' : '❌ ' + r.status} | ${r.seconds}s |`),
            '',
            `[Open the results on the instance](${INSTANCE}/sys_atf_test_suite_result.do?sys_id=${resultId})`,
            '',
        ].join('\n'))
    }
    process.exit(failed.length ? 1 : 0)
}

function parseDuration(v) {
    if (!v) return 0
    const m = String(v).match(/(\d+):(\d+):(\d+)/) // "1970-01-01 00:00:12" or "00:00:12"
    return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0
}

main().catch((e) => { console.error('\n✖ ' + e.message); process.exit(2) })
