import { useNavigate } from 'react-router-dom'
import { useResource } from '@/lib/useResource'
import { useMfesStore } from '@/stores'
import {
  PageHeader, Stat, StatGrid, Card, Badge, Bar, Sparkline, Alert,
  Button, LinkBtn, Table, Spinner, ErrorBox, G2,
} from '@/ui/kit'
import { useToast, useModal } from '@/ui/feedback'
import { PodCard, PodGrid } from './_shared'

const ME = 'Ganesh R'

/* ── Create Jira bug modal ──────────────────────────────────────────────── */
function useCreateJira() {
  const modal = useModal()
  const toast = useToast()
  return (prefill = 'Bug: ') => {
    modal.open(
      'Create Jira bug',
      <div className="space-y-3.5">
        <Field label="Summary"><input defaultValue={prefill} className={INPUT} /></Field>
        <Field label="Component">
          <select className={INPUT}><option>sc-meal-application</option><option>sc-admin</option><option>pe-reports</option><option>sc-eligibility</option><option>pe-attendance</option></select>
        </Field>
        <Field label="Severity"><select className={INPUT}><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></Field>
        <Field label="Description"><textarea rows={3} placeholder="Steps to reproduce and observed behavior…" className={INPUT} /></Field>
      </div>,
      <>
        <Button variant="ghost" onClick={modal.close}>Cancel</Button>
        <Button onClick={() => { modal.close(); toast(`Jira bug created: MFE-${2350 + Math.floor(Math.random() * 50)} — assigned to dev team`, 'success') }}>Create bug →</Button>
      </>
    )
  }
}
const INPUT = 'w-full rounded-[7px] border border-info px-2.5 py-2 text-[13px] outline-none focus:border-primary'
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-text-secondary">{label}</label>{children}</div>
}

/* ── My services ────────────────────────────────────────────────────────── */
export function DevServices() {
  const { data, loading, error, load } = useResource(useMfesStore)
  const navigate = useNavigate()
  if (loading && !data) return <Spinner label="Loading your services…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const own = (data ?? []).filter((m) => m.owner === ME)
  const ok = own.filter((m) => m.st === 'ok').length
  const tr = own.reduce((a, m) => a + m.rr, 0)
  return (
    <>
      <PageHeader title="My services" sub={`Filtered to your ${own.length} owned MFEs · updated 30s ago`} />
      <StatGrid>
        <Stat label="Owned MFEs" value={own.length} sub="of 13 platform MFEs" />
        <Stat label="Healthy" value={ok} color="green" sub={`${own.length - ok} degraded`} />
        <Stat label="Restarts (24h)" value={tr} color="amber" />
        <Stat label="Peak error/min" value="0.80" color="red" sub="pe-reports" />
      </StatGrid>
      <Alert tone="danger">
        <strong>⚠ Cross-MFE error pattern:</strong> <code>shared-components/DataTable: Cannot read 'sort' of undefined</code> in <strong>sc-admin</strong> AND <strong>sc-meal-application</strong> — shared-components v2.4.1 regression suspected. <LinkBtn onClick={() => navigate('/dev/bugs')}>View in bug drill-down →</LinkBtn>
      </Alert>
      <PodGrid>{own.map((m) => <PodCard key={m.id} m={m} />)}</PodGrid>
      <Card title="Error rate trend — 24h" action={<Button variant="ghost" sm>Open in Datadog →</Button>} bodyClass="">
        <Table
          rows={own}
          cols={[
            { h: 'Service', c: (m) => <strong>{m.name}</strong> },
            { h: 'Trend', c: (m) => <Sparkline values={[0.1, 0.2, 0.15, 0.3, 0.8, 1.2, 0.9, 0.7, 0.6, 0.5, 0.4, 0.8].map((x) => x * m.err * 4)} color={m.err > 0.5 ? '#B30000' : m.err > 0.2 ? '#FFAA84' : '#5DE6B2'} /> },
            { h: 'Avg/min', c: (m) => m.err.toFixed(2) },
            { h: 'Peak/min', c: (m) => (m.err * 2.1).toFixed(2) },
            { h: 'Pattern', c: (m) => (m.id === 'sc-admin' || m.id === 'sc-meal-application' ? <Badge tone="amber">shared-comp</Badge> : <span className="text-grey">--</span>) },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Error investigation ────────────────────────────────────────────────── */
export function DevBugs() {
  const createJira = useCreateJira()
  const toast = useToast()
  const errs: [string, string, string, string | null, boolean][] = [
    ["DataTable: Cannot read 'sort' of undefined", 'sc-admin', '847', 'MFE-2341', true],
    ["DataTable: Cannot read 'sort' of undefined", 'sc-meal-application', '2,104', 'MFE-2341', true],
    ['TypeError: Cannot set properties of null', 'pe-reports', '312', 'MFE-2298', false],
    ['NetworkError: Failed to fetch /api/eligibility', 'sc-eligibility', '89', null, false],
  ]
  return (
    <>
      <PageHeader title="Error investigation" sub="Datadog error → Jira bug → log context" />
      <Alert tone="info">3 errors match cross-MFE pattern <strong>shared-components/DataTable sort</strong> — v2.4.1 regression suspected.</Alert>
      <Card title="Active errors" action={<Button sm onClick={() => createJira('Bug: ')}>+ Create Jira bug</Button>} bodyClass="">
        <Table
          rows={errs}
          cols={[
            { h: 'Error', c: (e) => <code className="text-[10px]">{e[0]}</code> },
            { h: 'Service', c: (e) => <Badge tone="grey">{e[1]}</Badge> },
            { h: 'Count/h', c: (e) => <strong>{e[2]}</strong> },
            { h: 'Jira', c: (e) => (e[3] ? <Badge tone="navy" onClick={() => toast(`Opening ${e[3]} in Jira...`)}>{e[3]}</Badge> : <Badge tone="grey">None</Badge>) },
            { h: 'Pattern', c: (e) => (e[4] ? <Badge tone="amber">shared-comp</Badge> : <span className="text-grey">--</span>) },
            { h: '', r: true, c: (e) => (e[3] ? <LinkBtn onClick={() => toast(`Opening logs for ${e[1]}...`)}>View logs →</LinkBtn> : <LinkBtn onClick={() => createJira(e[0])}>Create bug →</LinkBtn>) },
          ]}
        />
      </Card>
      <G2>
        <Card title="Open bugs — your components">
          {[['MFE-2341', 'Meal application save fails >2000 students', 'Critical'], ['MFE-2298', 'Eligibility status stale after approval', 'High'], ['MFE-2265', 'Reports PDF blank (custom branding)', 'High']].map((b) => (
            <div key={b[0]} className="flex items-start gap-2 border-b border-light-grey py-2 last:border-0">
              <Badge tone="navy" onClick={() => toast(`Opening ${b[0]} in Jira...`)}>{b[0]}</Badge>
              <span className="flex-1 text-xs">{b[1]}</span>
              <Badge tone={b[2] === 'Critical' ? 'red' : 'amber'}>{b[2]}</Badge>
            </div>
          ))}
        </Card>
        <Card title="Recently resolved (7d)">
          {[['MFE-2240', 'Cafeteria POS idle disconnect'], ['MFE-2198', 'Attendance sync Monday delay'], ['MFE-2180', 'District Config save timeout']].map((b) => (
            <div key={b[0]} className="flex items-start gap-2 border-b border-light-grey py-2 last:border-0">
              <Badge tone="green" onClick={() => toast(`Opening ${b[0]} in Jira...`)}>{b[0]}</Badge>
              <span className="flex-1 text-xs">{b[1]}</span>
            </div>
          ))}
        </Card>
      </G2>
    </>
  )
}

/* ── Performance & slow APIs ────────────────────────────────────────────── */
export function DevPerf() {
  const rows: [string, string, number, number, number, string][] = [
    ['/api/meal-app/save', 'sc-meal-application', 812, 2140, 4821, 'Meal App > Submit'],
    ['/api/reports/pdf', 'pe-reports', 640, 1820, 3200, 'Reports > Export > PDF'],
    ['/api/eligibility/list', 'sc-eligibility', 210, 680, 1100, 'Eligibility > Dashboard'],
    ['/api/district-config/save', 'pe-district-config', 180, 520, 840, 'District Config > Settings'],
    ['/api/attendance/sync', 'pe-attendance', 140, 310, 580, 'Attendance > Sync'],
    ['/api/enrollment/list', 'sc-enrollment', 95, 220, 380, 'Enrollment > List'],
  ]
  return (
    <>
      <PageHeader title="Performance & slow APIs" sub="p50 / p95 / p99 latency per route · your MFEs only" />
      <StatGrid>
        <Stat label="Slowest route" value="/api/meal-app/save" small sub="p99: 4,821ms" />
        <Stat label="Routes >500ms p95" value={4} color="red" sub="vs 1 last week" />
        <Stat label="Last deploy" value="2h 14m ago" small sub="sc-admin v3.12.2" />
      </StatGrid>
      <Card title="Route latency breakdown" bodyClass="">
        <Table
          rows={rows}
          cols={[
            { h: 'Route', c: (r) => <code className="text-[10px]">{r[0]}</code> },
            { h: 'MFE', c: (r) => <Badge tone="grey">{r[1].replace(/^(sc|pe)-/, '')}</Badge> },
            { h: 'p50', c: (r) => `${r[2]}ms` },
            { h: 'p95', c: (r) => <span className="font-bold" style={{ color: r[3] > 1000 ? '#B30000' : r[3] > 500 ? '#FFAA84' : '#5DE6B2' }}>{r[3]}ms</span> },
            { h: 'p99', c: (r) => `${r[4]}ms` },
            { h: 'Visual', c: (r) => <div className="min-w-[100px]"><Bar pct={Math.min((r[3] / 3000) * 100, 100)} /></div> },
            { h: 'Screen', c: (r) => <span className="text-text-secondary">{r[5]}</span> },
          ]}
        />
      </Card>
    </>
  )
}

/* ── My bug fixes (PCS) ─────────────────────────────────────────────────── */
export function DevPcs() {
  const toast = useToast()
  const rows: [string, string, string, string, string, number][] = [
    ['PCS-1019', 'Attendance sync Monday race condition', 'Jun 08', '12.4/min', '0.1/min', 1],
    ['PCS-1012', 'District Config save timeout refactor', 'Jun 02', '8.1/min', '0.0/min', 1],
    ['PCS-1031', 'Reports PDF blank - partial fix', 'Jun 08', '4.2/min', '2.8/min', 0],
    ['PCS-1038', 'Eligibility status stale - cache TTL', 'Jun 10', '3.9/min', '3.4/min', 0],
    ['PCS-1009', 'Admin page infinite spinner on slow network', 'May 28', '6.0/min', '0.2/min', 1],
    ['PCS-998', 'District Config pagination reset on filter', 'May 22', '2.1/min', '0.0/min', 1],
  ]
  return (
    <>
      <PageHeader title="My bug fixes" sub="Your fixes · confirmed via Datadog error-rate inflection" />
      <StatGrid>
        <Stat label="Fixes shipped (30d)" value={6} />
        <Stat label="Confirmed resolved" value={4} color="green" />
        <Stat label="Still elevated" value={2} color="red" />
      </StatGrid>
      <Card title="Your PCS fixes" bodyClass="">
        <Table
          rows={rows}
          cols={[
            { h: 'PCS', c: (f) => <Badge tone="navy" onClick={() => toast(`Opening ${f[0]} in PCS tracking...`)}>{f[0]}</Badge> },
            { h: 'Fix', c: (f) => <span className="text-xs">{f[1]}</span> },
            { h: 'Deploy', c: (f) => f[2] },
            { h: 'Pre-deploy', c: (f) => <span className="text-error">{f[3]}</span> },
            { h: 'Post-deploy', c: (f) => <span style={{ color: f[5] ? '#5DE6B2' : '#FFAA84' }}>{f[4]}</span> },
            { h: 'Status', c: (f) => (f[5] ? <Badge tone="green">Confirmed</Badge> : <Badge tone="amber">Still elevated</Badge>) },
            { h: '', r: true, c: (f) => <LinkBtn onClick={() => toast(`Opening ${f[0]}...`)}>View →</LinkBtn> },
          ]}
        />
      </Card>
    </>
  )
}
