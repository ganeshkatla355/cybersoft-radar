import { useNavigate } from 'react-router-dom'
import { useResource } from '@/lib/useResource'
import { useIssuesStore, useTicketsStore } from '@/stores'
import {
  PageHeader, Stat, StatGrid, Card, Badge, Bar, Alert, Button, LinkBtn,
  Table, SearchBox, Spinner, ErrorBox, G2,
} from '@/ui/kit'
import { useToast, useModal } from '@/ui/feedback'
import { slaBadge, useFilter } from './_shared'

const INPUT = 'w-full rounded-[7px] border border-info px-2.5 py-2 text-[13px] outline-none focus:border-primary'

/* ── Active issues (PCS known issues) ───────────────────────────────────── */
export function CareKnown() {
  const { data, loading, error, load } = useResource(useIssuesStore)
  const navigate = useNavigate()
  const toast = useToast()
  const { match, setQ } = useFilter()
  if (loading && !data) return <Spinner label="Loading known issues…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const issues = data ?? []
  return (
    <>
      <PageHeader title="Active issues" sub="PCS bugs mapped to customer symptoms · search before escalating" />
      <Alert tone="info"><strong>High-volume match:</strong> FD-8821, FD-8810, FD-8808 all match PCS-1042. Share workaround with all 3 districts now. <LinkBtn onClick={() => navigate('/care/queue')}>Go to queue →</LinkBtn></Alert>
      <SearchBox placeholder="Search by symptom e.g. 'save fails', 'PDF blank', 'POS disconnects'..." onInput={setQ} />
      <Card title={`Active known issues — ${issues.length} entries`}>
        {issues.filter((i) => match(`${i.title} ${i.sym}`)).map((i) => (
          <div key={i.id} className="border-b border-light-grey py-3 last:border-0">
            <div className="mb-1 text-xs font-bold text-secondary">
              {i.id} · {i.title} <Badge tone={i.st === 'Active' ? 'red' : i.st === 'In fix' ? 'amber' : 'green'}>{i.st}</Badge>
            </div>
            <div className="mb-1.5 text-[11px] leading-relaxed text-text-secondary">{i.sym}</div>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => { navigator.clipboard?.writeText(i.wk); toast('Workaround copied to clipboard', 'success') }} className="inline-flex items-center gap-1 rounded-[5px] border-0 bg-[#F0FDF4] px-2.5 py-1.5 text-[11px] text-secondary transition hover:bg-[#DCFCE7]">📋 Copy workaround</button>
              <Badge tone="navy" onClick={() => toast(`Opening ${i.jira} in Jira...`)}>{i.jira}</Badge>
              <span className="text-[10px] text-grey">ETA: {i.eta}</span>
            </div>
          </div>
        ))}
      </Card>
    </>
  )
}

/* ── Support tickets ────────────────────────────────────────────────────── */
export function CareQueue() {
  const { data, loading, error, load } = useResource(useTicketsStore)
  const navigate = useNavigate()
  const toast = useToast()
  const modal = useModal()
  if (loading && !data) return <Spinner label="Loading queue…" />
  if (error) return <ErrorBox message={error} onRetry={() => load({ force: true })} />
  const tickets = data ?? []
  const escalate = (id: string, dist: string) =>
    modal.open(
      'Escalate to Jira',
      <div className="space-y-3.5">
        <Alert tone="info"><strong>{id} · {dist}</strong><br />This creates a Jira bug linked to this Freshdesk ticket with pre-filled context.</Alert>
        <Field label="Jira summary"><input defaultValue={`[${id}] ${dist} - reported issue`} className={INPUT} /></Field>
        <Field label="Severity"><select className={INPUT}><option>High</option><option>Critical</option><option>Medium</option></select></Field>
        <Field label="Clarity evidence"><input placeholder="Paste Clarity session URL or rage-click evidence…" className={INPUT} /></Field>
      </div>,
      <>
        <Button variant="ghost" onClick={modal.close}>Cancel</Button>
        <Button variant="danger" onClick={() => { modal.close(); toast(`${id} escalated — Jira bug MFE-${2350 + Math.floor(Math.random() * 50)} created & linked`, 'success') }}>Escalate to Jira →</Button>
      </>
    )
  return (
    <>
      <PageHeader title="Support tickets" sub="Assigned districts · SLA-at-risk first" />
      <StatGrid>
        <Stat label="Open tickets" value={tickets.length} />
        <Stat label="SLA breach" value={tickets.filter((t) => t.sla === 'BREACH').length} color="red" />
        <Stat label="At risk" value={tickets.filter((t) => t.sla === 'AT RISK').length} color="amber" />
        <Stat label="Spike detected" value={1} color="red" sub="3 tickets · same topic · 47min" />
      </StatGrid>
      <Alert tone="danger"><strong>⚠ Ticket spike:</strong> FD-8821, FD-8810, FD-8808 all "meal application save fails" within 47 minutes — matches PCS-1042. <LinkBtn onClick={() => navigate('/care/known')}>View known issue →</LinkBtn></Alert>
      <Card title="Open tickets — sorted by SLA risk" action={<Button sm onClick={() => toast('Select tickets using checkboxes first', 'warning')}>Escalate selected</Button>}>
        {tickets.map((t) => (
          <div key={t.id} className="flex items-start gap-2.5 border-b border-light-grey py-2.5 last:border-0">
            <input type="checkbox" className="mt-1 shrink-0 cursor-pointer accent-[var(--ac)]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-secondary">{t.subj}</div>
              <div className="text-[10px] text-text-secondary">{t.id} · {t.dist} · {t.age}</div>
            </div>
            {slaBadge(t.sla)}
            <Button variant="ghost" sm onClick={() => escalate(t.id, t.dist)}>Escalate</Button>
          </div>
        ))}
      </Card>
    </>
  )
}

/* ── User experience signals (Clarity) ──────────────────────────────────── */
export function CareClarity() {
  const toast = useToast()
  const funnel: [string, string, number][] = [
    ['Page load', '10,241', 100], ['Student info completed', '9,812', 96], ['Income section', '8,440', 82],
    ['Document upload', '7,100', 69], ['Review & submit', '6,247', 61], ['Confirmation received', '6,101', 60],
  ]
  const flows: [string, string, string, string][] = [
    ['Meal Application > Save', '8.4%', '5.1%', 'High'], ['Eligibility > Approve', '3.2%', '12.1%', 'High'],
    ['Reports > PDF export', '6.1%', '2.2%', 'Med'], ['Enrollment > Next step', '1.8%', '4.4%', 'Low'], ['Payment > Submit', '0.9%', '1.2%', 'Low'],
  ]
  return (
    <>
      <PageHeader title="User experience signals" sub="Aggregated UX metrics · no PII · session replay requires Portal.CareClarity role" />
      <StatGrid>
        <Stat label="Rage click rate" value="8.4%" color="red" sub="Meal App › Submit" />
        <Stat label="Dead click rate" value="12.1%" color="amber" sub="Eligibility › Approve" />
        <Stat label="Funnel completion" value="61%" color="amber" sub="Meal App (was 78%)" />
        <Stat label="Avg time on task" value="4m 12s" sub="Eligibility form" />
      </StatGrid>
      <Alert tone="warn">Session replay shows rage-click concentration on Save button. Replay requires <strong>Portal.CareClarity</strong> elevated role. <LinkBtn onClick={() => toast('Request sent to IT admin for Portal.CareClarity role...')}>Request access →</LinkBtn></Alert>
      <G2>
        <Card title="Meal application funnel" action={<Button variant="ghost" sm onClick={() => toast('Opening Clarity for clarity-meal-app...')}>Open in Clarity →</Button>}>
          {funnel.map((s) => (
            <div key={s[0]} className="mb-2 flex items-center gap-2.5">
              <span className="w-[165px] shrink-0 text-[11px] text-text-secondary">{s[0]}</span>
              <Bar pct={s[2]} color={s[2] < 70 ? '#B30000' : s[2] < 80 ? '#FFAA84' : '#5DE6B2'} />
              <span className="min-w-[60px] text-right text-[11px] font-semibold">{s[1]} ({s[2]}%)</span>
            </div>
          ))}
        </Card>
        <Card title="Rage & dead clicks by flow" bodyClass="">
          <Table
            rows={flows}
            cols={[
              { h: 'Flow', c: (r) => r[0] },
              { h: 'Rage', c: (r) => <span style={{ color: parseFloat(r[1]) > 5 ? '#B30000' : parseFloat(r[1]) > 2 ? '#FFAA84' : '#5DE6B2' }}>{r[1]}</span> },
              { h: 'Dead', c: (r) => <span style={{ color: parseFloat(r[2]) > 8 ? '#B30000' : parseFloat(r[2]) > 3 ? '#FFAA84' : '#5DE6B2' }}>{r[2]}</span> },
              { h: 'Severity', c: (r) => <Badge tone={r[3] === 'High' ? 'red' : r[3] === 'Med' ? 'amber' : 'green'}>{r[3]}</Badge> },
            ]}
          />
        </Card>
      </G2>
    </>
  )
}

/* ── My escalations ─────────────────────────────────────────────────────── */
export function CareEscal() {
  const toast = useToast()
  const rows = [
    { fd: 'FD-8821', dist: 'Austin ISD', subj: 'Meal application save fails', jira: 'MFE-2341', js: 'In Progress', d: 2, done: 0 },
    { fd: 'FD-8819', dist: 'Dallas ISD', subj: 'Eligibility status stale', jira: 'MFE-2298', js: 'In Review', d: 4, done: 0 },
    { fd: 'FD-8817', dist: 'Houston ISD', subj: 'PDF blank - custom branding', jira: 'MFE-2265', js: 'In Progress', d: 5, done: 0 },
    { fd: 'FD-8814', dist: 'San Antonio ISD', subj: 'POS idle disconnect', jira: 'MFE-2240', js: 'Done', d: 0, done: 1 },
    { fd: 'FD-8780', dist: 'Plano ISD', subj: 'Reports CSV date format', jira: 'MFE-2210', js: 'Done', d: 0, done: 1 },
  ]
  return (
    <>
      <PageHeader title="My escalations" sub="Tickets escalated to dev · loop closure on resolution" />
      <StatGrid>
        <Stat label="Escalated" value={8} />
        <Stat label="In progress" value={5} color="amber" />
        <Stat label="Resolved (7d)" value={3} color="green" />
        <Stat label="Avg resolution" value="3.2d" />
      </StatGrid>
      <Card title="Escalated tickets" bodyClass="">
        <Table
          rows={rows}
          cols={[
            { h: 'FD Ticket', c: (r) => <Badge tone="navy" onClick={() => toast(`Opening ${r.fd} in Freshdesk...`)}>{r.fd}</Badge> },
            { h: 'District', c: (r) => r.dist },
            { h: 'Subject', c: (r) => <span className="text-xs">{r.subj}</span> },
            { h: 'Jira', c: (r) => <Badge tone={r.done ? 'green' : 'navy'} onClick={() => toast(`Opening ${r.jira} in Jira...`)}>{r.jira}</Badge> },
            { h: 'Jira status', c: (r) => <Badge tone={r.js === 'Done' ? 'green' : r.js === 'In Review' ? 'amber' : 'navy'}>{r.js}</Badge> },
            { h: 'Days open', c: (r) => (r.done ? <Badge tone="green">Resolved</Badge> : <span className={r.d > 3 ? 'text-error' : ''}>{r.d}d</span>) },
            { h: '', r: true, c: (r) => (r.done ? null : <LinkBtn onClick={() => toast('Sending resolution nudge to dev team...')}>Nudge dev →</LinkBtn>) },
          ]}
        />
      </Card>
    </>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-text-secondary">{label}</label>{children}</div>
}
