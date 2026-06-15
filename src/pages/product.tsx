import { useResource } from '@/lib/useResource'
import { useEpicsStore } from '@/stores'
import {
  PageHeader, Stat, StatGrid, Card, Badge, Bar, Button, LinkBtn, Table, Spinner, ErrorBox, G2,
  type BadgeTone,
} from '@/ui/kit'
import { useToast } from '@/ui/feedback'
import { tagTone } from './_shared'

/* ── Roadmap & sprints ──────────────────────────────────────────────────── */
export function ProductRoadmap() {
  const { data, loading, error, load } = useResource(useEpicsStore)
  const toast = useToast()
  if (loading && !data) return <Spinner label="Loading roadmap…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const epics = data ?? []
  return (
    <>
      <PageHeader title="Roadmap & sprints" sub="Jira epics · Sprint 44 · 4-sprint velocity avg" />
      <StatGrid>
        <Stat label="Sprint velocity" value={42} sub="4-sprint rolling avg" />
        <Stat label="Bug/feature ratio" value="0.48" color="amber" sub="↑ from 0.31" />
        <Stat label="Active epics" value={epics.filter((e) => e.st === 'Active').length} />
        <Stat label="Compliance deadline" value="Aug 15" small color="amber" sub="USDA Provision 3" />
      </StatGrid>
      <div className="mb-3 rounded-lg border-l-[3px] border-warning bg-[#FFF4ED] px-3.5 py-2.5 text-xs text-[#B85A30]">
        <strong>Risk:</strong> USDA Provision 3 (Aug 15) is at 40% complete. At current velocity, Sprint 45 must start no later than Jun 24. <LinkBtn onClick={() => toast('Velocity forecast updated...')}>View forecast →</LinkBtn>
      </div>
      <Card title="Epics & initiatives" action={<Button variant="ghost" sm onClick={() => toast('Opening roadmap in Jira...')}>Open in Jira →</Button>}>
        {epics.map((e) => (
          <div key={e.k} className="flex items-start gap-3 border-b border-light-grey py-3 last:border-0">
            <div className="shrink-0 pt-0.5"><Badge tone={e.st === 'Active' ? 'navy' : 'grey'}>{e.st}</Badge></div>
            <div className="flex-1">
              <div className="mb-0.5 text-xs font-semibold text-secondary">
                {e.tag === 'compliance' && <span className="mr-1.5 inline-block h-1 w-1 rounded-[1px] bg-warning align-middle" />}{e.n}
                <Badge tone={tagTone[e.tag]}>{e.tag}</Badge>
              </div>
              <div className="mb-1.5 text-[10px] text-text-secondary">{e.k} · {e.sp}{e.tag === 'compliance' && <> · <strong className="text-warning">Aug 15 deadline</strong></>}</div>
              <div className="flex items-center gap-2"><span className="min-w-[26px] text-[10px] font-semibold text-text-secondary">{e.p}%</span><Bar pct={e.p} color={e.p < 50 ? '#B30000' : e.p < 75 ? '#FFAA84' : '#5DE6B2'} /></div>
            </div>
            <Button variant="ghost" sm onClick={() => toast(`Opening ${e.k} in Jira...`)}>View →</Button>
          </div>
        ))}
      </Card>
    </>
  )
}

/* ── Adoption & friction ────────────────────────────────────────────────── */
export function ProductUx() {
  const tri = [
    { f: 'Meal Application', cl: 1, fd: 1, jira: 1, sig: 'Drop-off at Save + 3 FD tickets + MFE-2341' },
    { f: 'Eligibility form', cl: 1, fd: 1, jira: 0, sig: 'Dead click on Approve + FD-8819' },
    { f: 'PDF export (Reports)', cl: 0, fd: 1, jira: 1, sig: 'FD volume spike + MFE-2265' },
    { f: 'Enrollment flow', cl: 0, fd: 0, jira: 0, sig: 'No signals -- healthy' },
  ]
  const curves = [
    { n: 'Eligibility v2 (May 15)', d7: 62, d14: 78, d30: 84 },
    { n: 'Meal App v3.12.0 (Jun 01)', d7: 71, d14: 68, d30: 61 },
    { n: 'POS idle fix (Jun 08)', d7: 88, d14: null, d30: null },
  ]
  const pt = (v: number | null) => (v === null ? <span className="text-grey">pending</span> : <strong style={{ color: v > 75 ? '#5DE6B2' : '#FFAA84' }}>{v}%</strong>)
  return (
    <>
      <PageHeader title="Adoption & friction" sub="Clarity + Freshdesk + Jira triangulation" />
      <div className="mb-3 rounded-lg border-l-[3px] border-primary bg-info px-3.5 py-2.5 text-xs text-secondary"><strong>Triangulation signal:</strong> Meal Application has Clarity drop-off (39% abandonment) + 3 Freshdesk tickets this week + Jira MFE-2341 open. High-confidence investment area.</div>
      <StatGrid>
        <Stat label="Meal App funnel completion" value="61%" color="amber" sub="Was 78% pre-v3.12.1" />
        <Stat label="Eligibility adoption (30d)" value="84%" color="green" sub="+12pp vs prior version" />
        <Stat label="Payment completion" value="93%" color="green" sub="Stable" />
      </StatGrid>
      <G2>
        <Card title="Triangulation panel">
          {tri.map((r) => (
            <div key={r.f} className="flex items-start gap-2.5 border-b border-light-grey py-2.5 last:border-0">
              <div className="flex-1"><div className="text-xs font-bold">{r.f}</div><div className="mt-0.5 text-[10px] text-text-secondary">{r.sig}</div></div>
              <div className="flex shrink-0 gap-1"><Badge tone={r.cl ? 'amber' : 'grey'}>Clarity</Badge><Badge tone={r.fd ? 'red' : 'grey'}>FD</Badge><Badge tone={r.jira ? 'navy' : 'grey'}>Jira</Badge></div>
            </div>
          ))}
        </Card>
        <Card title="Adoption curves — recent releases">
          {curves.map((r) => (
            <div key={r.n} className="mb-3">
              <div className="mb-1 text-xs font-bold">{r.n}</div>
              <div className="flex gap-2.5 text-[11px]"><span>D+7: {pt(r.d7)}</span><span>D+14: {pt(r.d14)}</span><span>D+30: {pt(r.d30)}</span></div>
            </div>
          ))}
        </Card>
      </G2>
    </>
  )
}

/* ── Ticket trends ──────────────────────────────────────────────────────── */
export function ProductThemes() {
  const toast = useToast()
  const themes = [
    { t: 'Meal application save failures', n: 284, tr: '+62%', r: 1 },
    { t: 'Eligibility status sync lag', n: 201, tr: '+28%', r: 1 },
    { t: 'PDF / report export issues', n: 188, tr: '+5%', r: 0 },
    { t: 'POS terminal connectivity', n: 142, tr: '-12%', r: 0 },
    { t: 'Attendance sync Monday delays', n: 98, tr: '-41%', r: 0 },
    { t: 'Payment processing failures', n: 84, tr: '-8%', r: 0 },
    { t: 'Login / SSO issues', n: 71, tr: '+2%', r: 0 },
  ]
  const exportCsv = () => {
    const csv = 'Theme,Count (90d),Trend\n' + themes.map((t) => `${t.t},${t.n},${t.tr}`).join('\n') + '\n'
    const a = document.createElement('a')
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
    a.download = 'freshdesk-themes-90d.csv'
    a.click()
    toast('CSV downloaded: freshdesk-themes-90d.csv', 'success')
  }
  return (
    <>
      <PageHeader title="Ticket trends" sub="Freshdesk · 90d aggregated counts · no district names" />
      <StatGrid>
        <Stat label="Total tickets (90d)" value="1,842" />
        <Stat label="Rising themes" value={2} color="red" />
        <Stat label="Avg resolution time" value="2.4d" color="green" sub="↓ 0.3d vs last quarter" />
      </StatGrid>
      <Card title="Theme volume (90d)" action={<Button sm onClick={exportCsv}>↓ Export CSV</Button>}>
        {themes.map((t) => (
          <div key={t.t} className="flex items-center gap-2.5 border-b border-light-grey py-2.5 last:border-0">
            <span className={`h-[7px] w-[7px] shrink-0 rounded-full ${t.r ? 'bg-error' : 'bg-[#D1D5DB]'}`} />
            <div className="flex-1 text-xs font-semibold">{t.t}{t.r ? <Badge tone="red">Rising</Badge> : null}</div>
            <div className="shrink-0 text-right"><div className="text-[13px] font-bold">{t.n}</div><div className="text-[11px]" style={{ color: t.tr.startsWith('+') ? '#B30000' : '#5DE6B2' }}>{t.tr}</div></div>
            <div className="min-w-[80px]"><Bar pct={Math.round((t.n / 284) * 100)} /></div>
          </div>
        ))}
      </Card>
    </>
  )
}

/* ── Release calendar ───────────────────────────────────────────────────── */
export function ProductRelcal() {
  const toast = useToast()
  const ms = [
    { d: 'Jun 20', l: 'sc-meal-application v3.12.3 (save fix)', t: 'Release', ok: 'Planned' },
    { d: 'Jun 24', l: 'Sprint 45 planning', t: 'Sprint', ok: 'Upcoming' },
    { d: 'Jul 04', l: 'Independence Day — no deploys', t: 'Freeze', ok: 'Locked' },
    { d: 'Jul 18', l: 'pe-reports PDF fix GA', t: 'Release', ok: 'Planned' },
    { d: 'Aug 01', l: 'shared-components v2.5 migration complete', t: 'Milestone', ok: 'At risk' },
    { d: 'Aug 15', l: 'USDA Provision 3 reporting — NON-MOVABLE', t: 'Compliance', ok: 'At risk' },
    { d: 'Aug 12', l: 'Back-to-school freeze begins', t: 'Freeze', ok: 'Locked' },
    { d: 'Sep 05', l: 'Back-to-school freeze ends', t: 'Freeze', ok: 'Locked' },
  ]
  const tone = (t: string): BadgeTone => (t === 'Compliance' ? 'amber' : t === 'Freeze' ? 'grey' : t === 'Release' ? 'navy' : 'purple')
  return (
    <>
      <PageHeader title="Release calendar" sub="Planned releases vs school calendar · compliance deadlines non-movable" />
      <StatGrid>
        <Stat label="Next release" value="Jun 20" small sub="sc-meal-application v3.12.3" />
        <Stat label="USDA deadline" value="Aug 15" small color="amber" sub="Provision 3 reporting" />
        <Stat label="Back-to-school starts" value="Aug 19" small sub="Freeze: Aug 12 – Sep 5" />
        <Stat label="Sprints to BTS" value={4} color="amber" />
      </StatGrid>
      <Card title="Upcoming milestones" action={<Button variant="ghost" sm onClick={() => toast('Opening release calendar in Jira...')}>Open in Jira →</Button>} bodyClass="">
        <Table
          rows={ms}
          cols={[
            { h: 'Date', c: (m) => <strong className="whitespace-nowrap">{m.d}</strong> },
            { h: 'Event', c: (m) => <span className="text-xs">{m.l}</span> },
            { h: 'Type', c: (m) => <Badge tone={tone(m.t)}>{m.t}</Badge> },
            { h: 'Status', c: (m) => <Badge tone={m.ok === 'At risk' ? 'red' : m.ok === 'Planned' || m.ok === 'Upcoming' ? 'green' : 'grey'}>{m.ok}</Badge> },
            { h: '', r: true, c: (m) => (m.ok !== 'Locked' ? <LinkBtn onClick={() => toast('Opening milestone in Jira...')}>View →</LinkBtn> : null) },
          ]}
        />
      </Card>
    </>
  )
}
