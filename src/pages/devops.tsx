import { useResource } from '@/lib/useResource'
import { useMfesStore, useMonitorsStore, usePipelinesStore } from '@/stores'
import {
  PageHeader, Stat, StatGrid, Card, Badge, Bar, Dot, CauseChip, Alert, Button,
  LinkBtn, Table, SearchBox, Spinner, ErrorBox, G2,
} from '@/ui/kit'
import { useToast, useModal } from '@/ui/feedback'
import { PodCard, PodGrid, useFilter } from './_shared'
import type { MonitorState } from '@/types'

/* ── Production servers ─────────────────────────────────────────────────── */
export function DevopsCluster() {
  const { data, loading, error, load } = useResource(useMfesStore)
  if (loading && !data) return <Spinner label="Loading production servers…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const mfes = data ?? []
  return (
    <>
      <PageHeader title="Production servers" sub="All 13 MFEs · AKS East US · 30s auto-refresh" />
      <StatGrid>
        <Stat label="Healthy" value={mfes.filter((m) => m.st === 'ok').length} color="green" sub={`of ${mfes.length} MFEs`} />
        <Stat label="Degraded" value={mfes.filter((m) => m.st === 'warn').length} color="amber" />
        <Stat label="Error state" value={mfes.filter((m) => m.st === 'err').length} color="red" />
        <Stat label="Total restarts (24h)" value={mfes.reduce((a, m) => a + m.rr, 0)} color="amber" />
      </StatGrid>
      <Alert tone="warn">
        Node memory pressure on <strong>aks-nodepool-east-3</strong> — 87% utilized. HPA cannot scale sc-meal-application further without node autoscaler. <LinkBtn>View in Datadog →</LinkBtn>
      </Alert>
      <PodGrid>{mfes.map((m) => <PodCard key={m.id} m={m} showErr={false} />)}</PodGrid>
    </>
  )
}

/* ── Monitoring & alerts ────────────────────────────────────────────────── */
const MON_BORDER: Record<MonitorState, string> = { ALERT: '#B30000', WARN: '#FFAA84', OK: '#5DE6B2' }
const MON_DOT: Record<MonitorState, 'red' | 'amber' | 'green'> = { ALERT: 'red', WARN: 'amber', OK: 'green' }
export function DevopsDatadog() {
  const { data, loading, error, load } = useResource(useMonitorsStore)
  const toast = useToast()
  if (loading && !data) return <Spinner label="Loading monitors…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const mons = data ?? []
  return (
    <>
      <PageHeader title="Monitoring & alerts" sub="All monitors · SLO burn rates · 60s cache" />
      <StatGrid>
        <Stat label="Firing" value={mons.filter((m) => m.st === 'ALERT').length} color="red" />
        <Stat label="Warning" value={mons.filter((m) => m.st === 'WARN').length} color="amber" />
        <Stat label="OK" value={mons.filter((m) => m.st === 'OK').length} color="green" />
        <Stat label="Silenced" value={0} sub="No active silences" />
      </StatGrid>
      <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(195px,1fr))' }}>
        {mons.map((m) => (
          <button
            key={m.n}
            onClick={() => toast(`Opening Datadog for ${m.svc} — redirecting...`)}
            className="rounded-lg border border-info bg-white p-3 text-left transition hover:shadow-md"
            style={{ borderLeft: `3px solid ${MON_BORDER[m.st]}` }}
          >
            <div className="mb-1 text-[11px] font-semibold text-secondary">{m.n}</div>
            <div className="mb-1.5 text-[10px] text-text-secondary">{m.svc}</div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold"><Dot color={MON_DOT[m.st]} />{m.st}<span className="ml-1 text-[10px] font-normal text-text-secondary">burn {m.burn}</span></div>
          </button>
        ))}
      </div>
    </>
  )
}

/* ── Build & deploy ─────────────────────────────────────────────────────── */
export function DevopsPipe() {
  const { data, loading, error, load } = useResource(usePipelinesStore)
  const toast = useToast()
  const modal = useModal()
  const { match, setQ } = useFilter()
  if (loading && !data) return <Spinner label="Loading pipelines…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const pipes = data ?? []
  const viewLog = (n: string) =>
    modal.open(
      `Build log: ${n}`,
      <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-lg bg-light-grey p-3 text-[11px] leading-relaxed">
{`$ npm run build
> pe-reports@3.12.2 build
> webpack --env production

`}<span className="text-error">{`FATAL ERROR: Reached heap limit Allocation failed
- JavaScript heap out of memory

[ERR_WORKER_OUT_OF_MEMORY]

Hint: increase --max-old-space-size`}</span>
      </pre>,
      <Button variant="ghost" onClick={modal.close}>Close</Button>
    )
  return (
    <>
      <PageHeader title="Build & deploy" sub="Azure DevOps · all repos · failure cause auto-classification" />
      <StatGrid>
        <Stat label="Passed (24h)" value={pipes.filter((p) => p.ok).length} color="green" />
        <Stat label="Failed (24h)" value={pipes.filter((p) => !p.ok).length} color="red" />
        <Stat label="OOM failures" value={pipes.filter((p) => p.c === 'OOM').length} color="red" sub="ERR_WORKER_OUT_OF_MEMORY" />
        <Stat label="Success rate" value="50%" color="amber" sub="vs 82% last week" />
      </StatGrid>
      <Alert tone="warn">
        <strong>Rollup native module failures:</strong> <code>--no-optional</code> set in 2 pipelines. Remove this flag — Rollup platform binaries are not optional. <LinkBtn onClick={() => toast('Opening runbook: ERR_ROLLUP_NATIVE_MODULE fix...')}>View runbook →</LinkBtn>
      </Alert>
      <SearchBox placeholder="Filter pipelines by name, branch, cause..." onInput={setQ} />
      <Card title="Recent pipeline runs">
        {pipes.filter((p) => match(`${p.n} ${p.by} ${p.c ?? ''}`)).map((p) => (
          <div key={p.n} className="flex items-start gap-2.5 border-b border-light-grey py-2.5 last:border-0">
            <span className="mt-1 shrink-0"><Dot color={p.ok ? 'green' : 'red'} /></span>
            <div className="flex-1">
              <div className="text-xs font-semibold text-secondary">{p.n}</div>
              <div className="mt-0.5 text-[10px] text-text-secondary">triggered by {p.by} · {p.ago}{p.c && <span className="ml-2"><CauseChip cause={p.c} /></span>}</div>
            </div>
            <div className="shrink-0 text-right"><div className="text-[11px] text-text-secondary">{p.dur}</div><LinkBtn onClick={() => viewLog(p.n)}>View log →</LinkBtn></div>
          </div>
        ))}
      </Card>
      <G2>
        <Card title="Failure causes (30d)">
          {([['OOM', 14, 38], ['ROLLUP', 9, 24], ['KENDO', 7, 19], ['TS', 7, 19]] as const).map((c) => (
            <div key={c[0]} className="mb-2.5">
              <CauseChip cause={c[0]} /><span className="ml-1.5 text-[10px] text-text-secondary">{c[1]} failures</span>
              <div className="mt-1"><Bar pct={c[2]} color="#B30000" /></div>
            </div>
          ))}
        </Card>
        <Card title="Fix actions">
          {[['OOM', 'Increase --max-old-space-size. Disable source maps in prod build.'], ['ROLLUP', 'Remove --no-optional from npm install. Rollup native binaries are required.'], ['KENDO', 'Hoist @progress/kendo-theme-default to root hoisting config.'], ['TS', 'Add explicit type re-exports in shared-components. Avoid wildcard re-exports.']].map((f) => (
            <div key={f[0]} className="mb-2.5 rounded-md bg-light-grey p-2">
              <CauseChip cause={f[0] as 'OOM'} />
              <div className="mt-1.5 text-[11px] leading-relaxed text-text-secondary">{f[1]}<br /><LinkBtn onClick={() => toast(`Opening runbook for ${f[0]}...`)}>View full runbook →</LinkBtn></div>
            </div>
          ))}
        </Card>
      </G2>
    </>
  )
}

/* ── Live service windows ───────────────────────────────────────────────── */
export function DevopsMeal() {
  const rows: [string, number, string, string, string, number][] = [
    ['EST (UTC-5)', 342, '7:00–9:00 AM', '11 AM–1 PM', 'Active', 2],
    ['CST (UTC-6)', 488, '7:00–9:00 AM', '11 AM–1 PM', 'Active', 1],
    ['MST (UTC-7)', 112, '7:00–9:00 AM', '11 AM–1 PM', 'Done', 0],
    ['PST (UTC-8)', 201, '7:00–9:00 AM', '11 AM–1 PM', 'Done', 0],
  ]
  return (
    <>
      <PageHeader title="Live service windows" sub="Latency overlaid against breakfast/lunch windows across US timezones" />
      <Alert tone="info"><strong>Active service window:</strong> Breakfast running in EST &amp; CST. sc-meal-application incidents during this window carry elevated severity. <LinkBtn>View alert rules →</LinkBtn></Alert>
      <StatGrid>
        <Stat label="Current window" value="Breakfast" small color="amber" sub="EST · CST active" />
        <Stat label="Meal-hour uptime (30d)" value="99.4%" color="green" />
        <Stat label="Back-to-school" value="Aug 19" small sub="78 days" />
        <Stat label="Safe deploy window" value="9:30–11 PM" small sub="After last school closes" />
      </StatGrid>
      <Card title="Service windows by timezone" bodyClass="">
        <Table
          rows={rows}
          cols={[
            { h: 'Timezone', c: (r) => r[0] }, { h: 'Districts', c: (r) => r[1] },
            { h: 'Breakfast', c: (r) => r[2] }, { h: 'Lunch', c: (r) => r[3] },
            { h: 'Status', c: (r) => <Badge tone={r[4] === 'Active' ? 'amber' : 'green'}>{r[4]}</Badge> },
            { h: 'Incidents during svc (30d)', c: (r) => r[5] },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Infra & cost ───────────────────────────────────────────────────────── */
export function DevopsInfra() {
  const toast = useToast()
  const nodes: [string, number, number, number][] = [
    ['aks-nodepool-east-1', 58, 72, 18], ['aks-nodepool-east-2', 64, 76, 21],
    ['aks-nodepool-east-3', 71, 87, 24], ['aks-nodepool-east-4', 44, 61, 14],
  ]
  const routes: [string, number, string, number][] = [
    ['/api/meal-app', 2840, '2140ms', 0], ['/api/enrollment', 1920, '220ms', 0],
    ['/api/eligibility', 1640, '680ms', 0], ['/api/reports', 1210, '1820ms', 0], ['/api/payment', 980, '180ms', 0],
  ]
  return (
    <>
      <PageHeader title="Infra & cost" sub="APIM gateway · AKS nodes · Azure cost" />
      <StatGrid>
        <Stat label="APIM throughput" value="12.4k" sub="req/min last hour" />
        <Stat label="429 rate" value="0.02%" color="green" />
        <Stat label="TLS cert expiry" value="44d" color="amber" sub="api.primeroedge.com" />
        <Stat label="Azure cost (Jun MTD)" value="$4,821" sub="+12% vs last month" />
      </StatGrid>
      <G2>
        <Card title="AKS node utilization" action={<Button variant="ghost" sm onClick={() => toast('Opening Datadog for aks-nodes...')}>Open in Datadog →</Button>}>
          {nodes.map((n) => (
            <div key={n[0]} className="mb-3">
              <div className="mb-1 flex justify-between"><span className="text-[11px] font-bold">{n[0]}</span><span className="text-[10px] text-text-secondary">{n[3]} pods</span></div>
              <div className="flex items-center gap-2"><span className="w-9 text-[10px] text-text-secondary">CPU</span><Bar pct={n[1]} /><span className="w-8 text-right text-[10px] text-text-secondary">{n[1]}%</span></div>
              <div className="mt-1 flex items-center gap-2"><span className="w-9 text-[10px] text-text-secondary">Mem</span><Bar pct={n[2]} /><span className="w-8 text-right text-[10px] text-text-secondary">{n[2]}%</span></div>
            </div>
          ))}
        </Card>
        <Card title="APIM top routes" bodyClass="">
          <Table
            rows={routes}
            cols={[
              { h: 'Route', c: (r) => <code className="text-[10px]">{r[0]}</code> },
              { h: 'Req/min', c: (r) => <strong>{r[1].toLocaleString()}</strong> },
              { h: 'p95', c: (r) => <span style={{ color: parseInt(r[2]) > 1000 ? '#B30000' : parseInt(r[2]) > 500 ? '#FFAA84' : '#5DE6B2' }}>{r[2]}</span> },
              { h: '429s', c: (r) => r[3] },
            ]}
          />
        </Card>
      </G2>
    </>
  )
}
