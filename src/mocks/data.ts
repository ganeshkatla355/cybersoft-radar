import type { MFE, Pipe, Monitor, Issue, Ticket, Epic, Incident } from '@/types'

/**
 * Core cross-role domain data — served through MSW (the BFF stand-in) and
 * consumed via Zustand stores. Page-specific presentational fixtures live with
 * their pages; these are the shared, role-filtered domains.
 */

export const MFEs: MFE[] = [
  { id: 'pe-menu-planning', name: 'Menu Planning', owner: 'Rahul K', cpu: 34, mem: 52, rr: 0, st: 'ok', err: 0.12 },
  { id: 'pe-reports', name: 'Reports', owner: 'Ganesh R', cpu: 61, mem: 74, rr: 0, st: 'warn', err: 0.8 },
  { id: 'pe-district-config', name: 'District Config', owner: 'Ganesh R', cpu: 28, mem: 41, rr: 0, st: 'ok', err: 0.05 },
  { id: 'pe-attendance', name: 'Attendance', owner: 'Ganesh R', cpu: 45, mem: 58, rr: 1, st: 'warn', err: 0.45 },
  { id: 'pe-nutrition-calc', name: 'Nutrition Calc', owner: 'Priya M', cpu: 22, mem: 38, rr: 0, st: 'ok', err: 0.03 },
  { id: 'sc-enrollment', name: 'Enrollment', owner: 'Arjun S', cpu: 55, mem: 68, rr: 0, st: 'ok', err: 0.22 },
  { id: 'sc-payment', name: 'Payment', owner: 'Arjun S', cpu: 48, mem: 62, rr: 0, st: 'ok', err: 0.1 },
  { id: 'sc-admin', name: 'Admin', owner: 'Ganesh R', cpu: 38, mem: 55, rr: 2, st: 'err', err: 1.4 },
  { id: 'sc-student-mgmt', name: 'Student Mgmt', owner: 'Priya M', cpu: 31, mem: 47, rr: 0, st: 'ok', err: 0.08 },
  { id: 'sc-meal-application', name: 'Meal Application', owner: 'Rahul K', cpu: 72, mem: 84, rr: 3, st: 'err', err: 2.1 },
  { id: 'sc-inventory', name: 'Inventory', owner: 'Arjun S', cpu: 26, mem: 39, rr: 0, st: 'ok', err: 0.06 },
  { id: 'sc-cafeteria-pos', name: 'Cafeteria POS', owner: 'Priya M', cpu: 43, mem: 61, rr: 1, st: 'warn', err: 0.38 },
  { id: 'sc-eligibility', name: 'Eligibility', owner: 'Ganesh R', cpu: 67, mem: 79, rr: 0, st: 'warn', err: 0.65 },
]

export const PIPES: Pipe[] = [
  { n: 'sc-meal-application / develop', ok: 0, c: 'OOM', by: 'CI trigger', ago: '14m', dur: '4m 22s' },
  { n: 'sc-admin / feature/shared-comp-v2', ok: 0, c: 'ROLLUP', by: 'Ganesh R', ago: '38m', dur: '2m 11s' },
  { n: 'pe-reports / develop', ok: 1, c: null, by: 'CI trigger', ago: '52m', dur: '6m 05s' },
  { n: 'sc-eligibility / develop', ok: 0, c: 'KENDO', by: 'CI trigger', ago: '1h 12m', dur: '3m 44s' },
  { n: 'pe-menu-planning / develop', ok: 1, c: null, by: 'Rahul K', ago: '2h 04m', dur: '5m 58s' },
  { n: 'sc-enrollment / fix/ts-export', ok: 0, c: 'TS', by: 'Arjun S', ago: '2h 31m', dur: '1m 58s' },
  { n: 'pe-district-config / develop', ok: 1, c: null, by: 'CI trigger', ago: '3h 10m', dur: '4m 22s' },
  { n: 'pe-attendance / develop', ok: 1, c: null, by: 'CI trigger', ago: '4h 05m', dur: '5m 12s' },
]

export const MONS: Monitor[] = [
  { n: 'sc-meal-application error rate', svc: 'sc-meal-application', st: 'ALERT', burn: '4.2x' },
  { n: 'pe-reports latency p95', svc: 'pe-reports', st: 'ALERT', burn: '2.1x' },
  { n: 'sc-admin 5xx rate', svc: 'sc-admin', st: 'ALERT', burn: '8.4x' },
  { n: 'sc-eligibility latency p99', svc: 'sc-eligibility', st: 'WARN', burn: '1.3x' },
  { n: 'pe-attendance restart loop', svc: 'pe-attendance', st: 'WARN', burn: '0.9x' },
  { n: 'sc-cafeteria-pos latency p95', svc: 'sc-cafeteria-pos', st: 'WARN', burn: '1.1x' },
  { n: 'pe-menu-planning error rate', svc: 'pe-menu-planning', st: 'OK', burn: '0.1x' },
  { n: 'sc-payment 5xx rate', svc: 'sc-payment', st: 'OK', burn: '0.05x' },
  { n: 'sc-student-mgmt latency p99', svc: 'sc-student-mgmt', st: 'OK', burn: '0.2x' },
  { n: 'APIM gateway 429 rate', svc: 'gateway', st: 'OK', burn: '--' },
  { n: 'AKS node memory pressure', svc: 'infra', st: 'WARN', burn: '--' },
  { n: 'Redis cache availability', svc: 'infra', st: 'OK', burn: '--' },
]

export const ISSUES: Issue[] = [
  { id: 'PCS-1042', title: 'Meal application save fails on large districts (>2000 students)', sym: 'Agent receives "Unable to save application" after filling all fields. Affects large student populations.', st: 'Active', eta: '14 Jun', jira: 'MFE-2341', wk: 'Advise district to submit in batches of 500. Navigate to /meal-app?batch=1.' },
  { id: 'PCS-1038', title: 'Eligibility status not updating after approval', sym: '"Pending" shown for up to 6 hours after approval is entered in admin.', st: 'Active', eta: '12 Jun', jira: 'MFE-2298', wk: 'Hard refresh (Ctrl+Shift+R) or clear browser cache. Syncs within 6h.' },
  { id: 'PCS-1031', title: 'Reports PDF blank for districts with custom branding', sym: 'PDF downloads but all pages blank. Affects districts with custom logo/header configured.', st: 'In fix', eta: '11 Jun', jira: 'MFE-2265', wk: 'Use CSV export as interim. PDF fix deploying this week.' },
  { id: 'PCS-1027', title: 'Cafeteria POS card reader disconnects after 2h idle', sym: 'POS shows "No reader" after lunch break. Requires full browser refresh.', st: 'Active', eta: 'TBD', jira: 'MFE-2240', wk: 'Set browser keep-alive alert. Refresh before breakfast service (7:30am).' },
  { id: 'PCS-1019', title: 'Attendance sync delay on Monday mornings', sym: 'Weekend manual entries take 4-8h to sync Monday morning.', st: 'Monitoring', eta: 'Resolved Jun 08', jira: 'MFE-2198', wk: 'Manually trigger via District Config > Sync > Force attendance sync.' },
]

export const TICKETS: Ticket[] = [
  { id: 'FD-8821', subj: 'Cannot submit meal application - save button disabled', dist: 'Austin ISD', sla: 'BREACH', age: '2h 14m', pri: 'urgent' },
  { id: 'FD-8819', subj: 'Free/reduced status still Pending after 8 hours', dist: 'Dallas ISD', sla: 'AT RISK', age: '4h 05m', pri: 'high' },
  { id: 'FD-8817', subj: 'PDF export blank - district branding enabled', dist: 'Houston ISD', sla: 'OK', age: '5h 30m', pri: 'normal' },
  { id: 'FD-8814', subj: 'POS card reader goes offline after lunch break', dist: 'San Antonio ISD', sla: 'OK', age: '6h 48m', pri: 'normal' },
  { id: 'FD-8810', subj: 'Cannot submit meal application - save button disabled', dist: 'Fort Worth ISD', sla: 'AT RISK', age: '1h 55m', pri: 'high' },
  { id: 'FD-8808', subj: 'Cannot submit meal application - save button disabled', dist: 'Arlington ISD', sla: 'OK', age: '3h 12m', pri: 'normal' },
  { id: 'FD-8804', subj: 'Eligibility report missing 3 student records', dist: 'Plano ISD', sla: 'OK', age: '8h 20m', pri: 'low' },
]

export const EPICS: Epic[] = [
  { k: 'MFE-EP-021', n: '@primeroedge/shared-components migration', p: 62, sp: 'Sprint 44', st: 'Active', tag: 'initiative' },
  { k: 'MFE-EP-019', n: 'Meal application performance fix (>2000 students)', p: 85, sp: 'Sprint 44', st: 'Active', tag: 'bug-fix' },
  { k: 'MFE-EP-018', n: 'USDA Provision 3 reporting compliance (Aug 15 deadline)', p: 40, sp: 'Sprint 45', st: 'Planned', tag: 'compliance' },
  { k: 'MFE-EP-017', n: 'Cafeteria POS session stability', p: 70, sp: 'Sprint 44', st: 'Active', tag: 'bug-fix' },
  { k: 'MFE-EP-015', n: 'Eligibility sync latency reduction', p: 30, sp: 'Sprint 45', st: 'Planned', tag: 'perf' },
  { k: 'MFE-EP-012', n: 'Back-to-school capacity scaling (Aug-Sep)', p: 15, sp: 'Sprint 46', st: 'Planned', tag: 'infra' },
]

export const INCIDENTS: Incident[] = [
  { date: 'Jun 10', title: 'sc-meal-application elevated 5xx during breakfast service', dur: '23 min', res: 'Reverted v3.12.1 deploy. Memory limit increased.' },
  { date: 'Jun 05', title: 'APIM gateway 429 spike - Texas districts BTS prep', dur: '41 min', res: 'Burst limit raised for /api/enrollment/* routes.' },
  { date: 'May 28', title: 'pe-reports PDF export service OOM restart', dur: '9 min', res: 'Pod memory limit doubled; source maps disabled in prod.' },
  { date: 'May 19', title: 'sc-eligibility database connection pool exhausted', dur: '18 min', res: 'Pool size increased 10 to 25. Connection timeout added.' },
]
