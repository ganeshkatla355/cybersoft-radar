import { PageHeader, Stat, StatGrid, Card, Badge, Bar, Button, LinkBtn, Table, G2, type BadgeTone } from '@/ui/kit'
import { useToast } from '@/ui/feedback'

/* ── Sales pipeline ─────────────────────────────────────────────────────── */
export function SalesPipeline() {
  const toast = useToast()
  const opps = [
    { id: 'OPP-2041', name: 'Cleveland Metro Schools', stage: 'Negotiation', value: '$285k', age: '42d', close: 'Jul 15' },
    { id: 'OPP-2038', name: 'Memphis-Shelby County', stage: 'Proposal', value: '$412k', age: '28d', close: 'Aug 02' },
    { id: 'OPP-2034', name: 'Tucson Unified District', stage: 'Qualified', value: '$178k', age: '18d', close: 'Sep 10' },
    { id: 'OPP-2031', name: 'Albuquerque Public Schools', stage: 'Negotiation', value: '$320k', age: '52d', close: 'Jul 22' },
    { id: 'OPP-2029', name: 'Knoxville County Schools', stage: 'Lead', value: '$95k', age: '8d', close: 'Oct 15' },
    { id: 'OPP-2026', name: 'Sacramento City USD', stage: 'Proposal', value: '$245k', age: '34d', close: 'Aug 18' },
    { id: 'OPP-2024', name: 'Newark Public Schools', stage: 'Qualified', value: '$198k', age: '21d', close: 'Sep 25' },
    { id: 'OPP-2021', name: 'Birmingham City Schools', stage: 'Lead', value: '$132k', age: '12d', close: 'Nov 01' },
  ]
  const stageTone = (s: string): BadgeTone => (s === 'Negotiation' ? 'purple' : s === 'Proposal' ? 'navy' : s === 'Qualified' ? 'amber' : 'grey')
  const funnel: [string, number, number, string][] = [['Lead', 2, 227, '#E3E0F8'], ['Qualified', 2, 376, '#B9B2F5'], ['Proposal', 2, 657, '#665AD8'], ['Negotiation', 2, 605, '#04004D']]
  return (
    <>
      <PageHeader title="Sales pipeline" sub={`Active opportunities by stage · ${opps.length} open deals · updated from CRM 5min ago`} />
      <StatGrid>
        <Stat label="Total pipeline" value="$1.87M" sub="8 active deals" />
        <Stat label="Weighted forecast" value="$842k" color="green" sub="By probability" />
        <Stat label="Close this quarter" value="3 deals" sub="$1.02M target" />
        <Stat label="Win rate (Q2)" value="73%" color="green" sub="+8pp vs Q1" />
      </StatGrid>
      <Card title="Funnel by stage">
        {funnel.map((s) => (
          <div key={s[0]} className="mb-2.5 flex items-center gap-2.5">
            <span className="w-[90px] text-[11px] font-semibold">{s[0]}</span>
            <span className="w-[50px] text-[11px] text-text-secondary">{s[1]} deals</span>
            <Bar pct={(s[2] / 657) * 100} color={s[3]} height={14} />
            <span className="min-w-[70px] text-right text-[11px] font-bold">${s[2]}k</span>
          </div>
        ))}
      </Card>
      <Card title="Top opportunities" action={<Button variant="ghost" sm onClick={() => toast('Opening CRM pipeline view...')}>Open in CRM →</Button>} bodyClass="">
        <Table
          rows={opps}
          cols={[
            { h: 'Opportunity', c: (o) => <Badge tone="navy" onClick={() => toast(`Opening ${o.id} in CRM...`)}>{o.id}</Badge> },
            { h: 'District', c: (o) => <span className="font-semibold">{o.name}</span> },
            { h: 'Stage', c: (o) => <Badge tone={stageTone(o.stage)}>{o.stage}</Badge> },
            { h: 'Value', c: (o) => <strong>{o.value}</strong> },
            { h: 'Age', c: (o) => <span style={{ color: parseInt(o.age) > 30 ? '#FFAA84' : undefined }}>{o.age}</span> },
            { h: 'Close date', c: (o) => o.close },
            { h: '', r: true, c: (o) => <LinkBtn onClick={() => toast(`Logging activity for ${o.id}...`)}>Log activity →</LinkBtn> },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Implementation tracker ─────────────────────────────────────────────── */
export function SalesImpl() {
  const toast = useToast()
  const impls = [
    { id: 'IMP-401', name: 'Cincinnati Public Schools', state: 'OH', stage: 'Go-live', pct: 95, golive: 'Jun 22', pm: 'Lakshmi P.', blocker: null },
    { id: 'IMP-398', name: 'Salt Lake City District', state: 'UT', stage: 'UAT', pct: 78, golive: 'Jul 08', pm: 'Raj K.', blocker: null },
    { id: 'IMP-394', name: 'Fresno Unified', state: 'CA', stage: 'Training', pct: 62, golive: 'Jul 18', pm: 'Lakshmi P.', blocker: 'Custom report template approval pending' },
    { id: 'IMP-391', name: 'Wichita Public Schools', state: 'KS', stage: 'Configuration', pct: 48, golive: 'Jul 25', pm: 'Mei Z.', blocker: null },
    { id: 'IMP-388', name: 'Rochester City School Dist.', state: 'NY', stage: 'Configuration', pct: 42, golive: 'Aug 05', pm: 'Raj K.', blocker: 'SIS integration credentials missing' },
    { id: 'IMP-385', name: 'Toledo Public Schools', state: 'OH', stage: 'Kickoff', pct: 18, golive: 'Aug 19', pm: 'Mei Z.', blocker: null },
    { id: 'IMP-382', name: 'Anchorage School District', state: 'AK', stage: 'Kickoff', pct: 12, golive: 'Aug 26', pm: 'Lakshmi P.', blocker: 'Awaiting district nutrition director sign-off' },
    { id: 'IMP-379', name: 'Boise School District', state: 'ID', stage: 'Kickoff', pct: 8, golive: 'Sep 02', pm: 'Raj K.', blocker: null },
  ]
  const stageTone = (s: string): BadgeTone => (s === 'Go-live' ? 'green' : s === 'UAT' ? 'purple' : s === 'Training' ? 'navy' : s === 'Configuration' ? 'amber' : 'grey')
  return (
    <>
      <PageHeader title="Implementation tracker" sub={`${impls.length} districts onboarding · ${impls.filter((i) => i.blocker).length} have active blockers`} />
      <StatGrid>
        <Stat label="In implementation" value={impls.length} sub="districts onboarding" />
        <Stat label="Go-live this month" value={2} color="green" sub="Cincinnati · Salt Lake" />
        <Stat label="Active blockers" value={impls.filter((i) => i.blocker).length} color="amber" sub="Need attention" />
        <Stat label="Avg implementation" value="68 days" sub="From kickoff to go-live" />
      </StatGrid>
      <div className="mb-3 rounded-lg border-l-[3px] border-warning bg-[#FFF4ED] px-3.5 py-2.5 text-xs text-[#B85A30]"><strong>3 blockers need resolution</strong> — Fresno waiting on report template, Rochester missing SIS credentials, Anchorage needs director sign-off.</div>
      <Card title="Active implementations" action={<Button variant="ghost" sm onClick={() => toast('Opening project management board...')}>Open PM board →</Button>} bodyClass="">
        <Table
          rows={impls}
          cols={[
            { h: 'ID', c: (i) => <Badge tone="navy" onClick={() => toast(`Opening ${i.id}...`)}>{i.id}</Badge> },
            { h: 'District', c: (i) => <span className="font-semibold">{i.name}</span> },
            { h: 'State', c: (i) => <Badge tone="grey">{i.state}</Badge> },
            { h: 'Stage', c: (i) => <Badge tone={stageTone(i.stage)}>{i.stage}</Badge> },
            { h: 'Progress', c: (i) => <div className="flex min-w-[120px] items-center gap-2"><Bar pct={i.pct} /><span className="w-8 text-right text-[10px] text-text-secondary">{i.pct}%</span></div> },
            { h: 'Go-live', c: (i) => i.golive },
            { h: 'PM', c: (i) => <span className="text-[11px]">{i.pm}</span> },
            { h: 'Blocker', c: (i) => (i.blocker ? <Badge tone="red" title={i.blocker}>⚠ Blocked</Badge> : <span className="text-[11px] text-success">✓ On track</span>) },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Customer footprint ─────────────────────────────────────────────────── */
export function SalesFootprint() {
  const toast = useToast()
  const growth: [string, string, string, boolean][] = [
    ['Districts added (last 12 months)', '47', '+15.9%', true], ['Schools added (last 12 months)', '312', '+12.3%', true],
    ['Students added (last 12 months)', '187k', '+11.3%', true], ['States added (last 12 months)', '3', '+8.6%', true],
    ['Avg district size growth', '+4.2%', 'schools per district', false],
  ]
  const refs: [string, string, string, string][] = [
    ['Houston ISD', 'TX', '215 schools · 196k students', 'Opted in for references'],
    ['Chicago Public Schools', 'IL', '647 schools · 322k students', 'Opted in for references'],
    ['Miami-Dade County', 'FL', '391 schools · 334k students', 'Opted in for references'],
    ['Clark County School Dist.', 'NV', '362 schools · 297k students', 'Case study published'],
    ['Philadelphia School Dist.', 'PA', '217 schools · 118k students', 'Opted in for references'],
  ]
  const top: [string, string, number, number, string, string, string][] = [
    ['Chicago Public Schools', 'IL', 647, 322000, '242k', 'Aug 2019', 'Aug 2027'],
    ['Miami-Dade County', 'FL', 391, 334000, '251k', 'Sep 2020', 'Sep 2026'],
    ['Clark County School Dist.', 'NV', 362, 297000, '223k', 'Aug 2018', 'Aug 2026'],
    ['Houston ISD', 'TX', 272, 196000, '147k', 'Sep 2017', 'Sep 2027'],
    ['Philadelphia School Dist.', 'PA', 217, 118000, '89k', 'Aug 2020', 'Aug 2026'],
    ['Hawaii Department of Ed.', 'HI', 258, 165000, '124k', 'Sep 2019', 'Sep 2026'],
    ['Hillsborough County', 'FL', 253, 221000, '166k', 'Aug 2021', 'Aug 2027'],
    ['Orange County', 'FL', 196, 213000, '160k', 'Sep 2020', 'Sep 2026'],
    ['Palm Beach County', 'FL', 180, 194000, '146k', 'Aug 2019', 'Aug 2026'],
    ['Fairfax County Public', 'VA', 196, 178000, '134k', 'Sep 2021', 'Sep 2027'],
  ]
  return (
    <>
      <PageHeader title="Customer footprint" sub="Total reach · proof-of-scale numbers for prospect conversations" />
      <StatGrid>
        <Stat label="Districts served" value={343} sub="+12 MoM" color="green" />
        <Stat label="Schools" value="2,847" sub="Across 38 states" />
        <Stat label="Students served" value="1.84M" sub="As of Jun 2026" />
        <Stat label="Meals served YTD" value="218M" sub="USDA reportable" />
      </StatGrid>
      <G2>
        <Card title="Growth metrics">
          {growth.map((m) => (
            <div key={m[0]} className="flex items-center justify-between border-b border-light-grey py-2 last:border-0">
              <span className="text-xs text-text-secondary">{m[0]}</span>
              <div className="text-right"><div className="text-sm font-bold">{m[1]}</div><div className="text-[11px]" style={{ color: m[3] ? '#5DE6B2' : undefined }}>{m[2]}</div></div>
            </div>
          ))}
        </Card>
        <Card title="Anchor references" action={<Button variant="ghost" sm onClick={() => toast('Opening reference library...')}>View all →</Button>}>
          {refs.map((r) => (
            <div key={r[0]} className="border-b border-light-grey py-2.5 last:border-0">
              <div className="flex justify-between"><div className="text-xs font-bold">{r[0]} <Badge tone="grey">{r[1]}</Badge></div><Badge tone="green">✓</Badge></div>
              <div className="mt-0.5 text-[11px] text-text-secondary">{r[2]} · {r[3]}</div>
            </div>
          ))}
        </Card>
      </G2>
      <Card title="Largest customers (top 10 by student count)" action={<Button sm onClick={() => toast('Exporting proof-points deck...', 'success')}>Export proof deck</Button>} bodyClass="">
        <Table
          rows={top}
          cols={[
            { h: 'District', c: (d) => <span className="font-semibold">{d[0]}</span> },
            { h: 'State', c: (d) => <Badge tone="grey">{d[1]}</Badge> },
            { h: 'Schools', c: (d) => d[2] },
            { h: 'Students', c: (d) => <strong>{d[3].toLocaleString()}</strong> },
            { h: 'Meals/day', c: (d) => d[4] },
            { h: 'Live since', c: (d) => <span className="text-[11px] text-text-secondary">{d[5]}</span> },
            { h: 'Renewal', c: (d) => <span className="text-[11px]">{d[6]}</span> },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Geographic coverage ────────────────────────────────────────────────── */
export function SalesGeo() {
  const toast = useToast()
  const states = [
    { s: 'TX', n: 'Texas', d: 42, sch: 328, st: 296000, pros: 6, status: 'mature' },
    { s: 'CA', n: 'California', d: 38, sch: 295, st: 268000, pros: 8, status: 'growing' },
    { s: 'FL', n: 'Florida', d: 31, sch: 248, st: 241000, pros: 3, status: 'mature' },
    { s: 'NY', n: 'New York', d: 24, sch: 192, st: 178000, pros: 5, status: 'growing' },
    { s: 'IL', n: 'Illinois', d: 22, sch: 178, st: 165000, pros: 2, status: 'mature' },
    { s: 'PA', n: 'Pennsylvania', d: 18, sch: 142, st: 128000, pros: 3, status: 'mature' },
    { s: 'OH', n: 'Ohio', d: 17, sch: 138, st: 121000, pros: 4, status: 'growing' },
    { s: 'NC', n: 'North Carolina', d: 14, sch: 115, st: 104000, pros: 5, status: 'growing' },
    { s: 'GA', n: 'Georgia', d: 13, sch: 108, st: 98000, pros: 4, status: 'growing' },
    { s: 'NJ', n: 'New Jersey', d: 12, sch: 96, st: 88000, pros: 2, status: 'mature' },
    { s: 'VA', n: 'Virginia', d: 11, sch: 88, st: 81000, pros: 3, status: 'growing' },
    { s: 'AZ', n: 'Arizona', d: 9, sch: 74, st: 68000, pros: 6, status: 'growing' },
    { s: 'MA', n: 'Massachusetts', d: 9, sch: 72, st: 66000, pros: 1, status: 'mature' },
  ]
  const whitespace = ['Wyoming', 'North Dakota', 'South Dakota', 'Vermont', 'New Hampshire', 'Maine', 'West Virginia', 'Mississippi', 'Louisiana', 'Arkansas']
  return (
    <>
      <PageHeader title="Geographic coverage" sub={`38 states covered · ${whitespace.length} white-space states · expansion targets identified`} />
      <StatGrid>
        <Stat label="States covered" value={38} sub="of 50 US states" />
        <Stat label="Top state" value="Texas" small sub="42 districts · 296k students" />
        <Stat label="Active prospects" value={52} sub="Across 18 states" />
        <Stat label="White-space states" value={whitespace.length} color="amber" sub="No current presence" />
      </StatGrid>
      <Card title="State breakdown — top 13 by district count" action={<Button variant="ghost" sm onClick={() => toast('Opening state expansion map...')}>View map →</Button>} bodyClass="">
        <Table
          rows={states}
          cols={[
            { h: 'State', c: (s) => <span><Badge tone="grey">{s.s}</Badge> {s.n}</span> },
            { h: 'Districts', c: (s) => <strong>{s.d}</strong> },
            { h: 'Schools', c: (s) => s.sch },
            { h: 'Students', c: (s) => s.st.toLocaleString() },
            { h: 'Active prospects', c: (s) => <span className="font-semibold" style={{ color: s.pros > 4 ? '#5DE6B2' : undefined }}>{s.pros}</span> },
            { h: 'Status', c: (s) => <Badge tone={s.status === 'mature' ? 'purple' : 'green'}>{s.status}</Badge> },
          ]}
        />
      </Card>
      <Card title="White-space states — expansion targets">
        <div className="flex flex-wrap gap-1.5">
          {whitespace.map((w) => <Badge key={w} tone="amber" onClick={() => toast(`Tagging ${w} as priority expansion...`)}>+ {w}</Badge>)}
        </div>
        <div className="mt-2.5 text-[11px] leading-relaxed text-text-secondary">No active customers or prospects in these states. Click to flag as priority expansion target.</div>
      </Card>
    </>
  )
}

/* ── Renewals ───────────────────────────────────────────────────────────── */
export function SalesRenewals() {
  const toast = useToast()
  const renewals = [
    { id: 'REN-501', name: 'Clark County School Dist.', state: 'NV', value: '$485k', due: 'Aug 30', days: 76, prob: 92, risk: 'low', care: 0 },
    { id: 'REN-498', name: 'Houston ISD', state: 'TX', value: '$420k', due: 'Sep 12', days: 89, prob: 88, risk: 'low', care: 0 },
    { id: 'REN-495', name: 'Miami-Dade County', state: 'FL', value: '$540k', due: 'Sep 22', days: 99, prob: 75, risk: 'medium', care: 1 },
    { id: 'REN-491', name: 'Chicago Public Schools', state: 'IL', value: '$612k', due: 'Aug 18', days: 64, prob: 65, risk: 'high', care: 3 },
    { id: 'REN-487', name: 'Philadelphia School Dist.', state: 'PA', value: '$285k', due: 'Aug 25', days: 71, prob: 80, risk: 'low', care: 0 },
    { id: 'REN-483', name: 'Palm Beach County', state: 'FL', value: '$340k', due: 'Aug 30', days: 76, prob: 55, risk: 'high', care: 2 },
    { id: 'REN-479', name: 'Hawaii Department of Ed.', state: 'HI', value: '$268k', due: 'Sep 06', days: 83, prob: 85, risk: 'low', care: 0 },
    { id: 'REN-475', name: 'Newark Public Schools', state: 'NJ', value: '$148k', due: 'Sep 18', days: 95, prob: 48, risk: 'high', care: 4 },
  ]
  const atRisk = renewals.filter((r) => r.risk === 'high')
  return (
    <>
      <PageHeader title="Renewals" sub={`${renewals.length} contracts due in 12 months · ${atRisk.length} at risk · Care signals integrated`} />
      <StatGrid>
        <Stat label="Due next 90 days" value={8} sub="$3.1M total value" />
        <Stat label="At risk" value={atRisk.length} color="red" sub="$1.10M revenue at risk" />
        <Stat label="Confirmed" value={2} color="green" sub="Clark County · Hawaii" />
        <Stat label="Avg renewal probability" value="73%" sub="Weighted by value" />
      </StatGrid>
      <div className="mb-3 rounded-lg border-l-[3px] border-error bg-error/10 px-3.5 py-2.5 text-xs text-error"><strong>⚠ 3 high-risk renewals need immediate action.</strong> Chicago has 3 Care escalations open, Palm Beach has 2, Newark has 4. Schedule executive check-ins this week.</div>
      <Card title="Renewals due in next 12 months" action={<Button sm onClick={() => toast('Exporting renewal forecast for leadership...', 'success')}>Export forecast</Button>} bodyClass="">
        <Table
          rows={renewals}
          cols={[
            { h: 'Renewal', c: (r) => <Badge tone="navy" onClick={() => toast(`Opening ${r.id}...`)}>{r.id}</Badge> },
            { h: 'District', c: (r) => <span className="font-semibold">{r.name}</span> },
            { h: 'State', c: (r) => <Badge tone="grey">{r.state}</Badge> },
            { h: 'Value', c: (r) => <strong>{r.value}</strong> },
            { h: 'Due', c: (r) => r.due },
            { h: 'Days', c: (r) => <span style={{ color: r.days < 90 ? '#FFAA84' : undefined }}>{r.days}d</span> },
            { h: 'Probability', c: (r) => <div className="flex min-w-[100px] items-center gap-2"><Bar pct={r.prob} color={r.prob < 60 ? '#B30000' : r.prob < 80 ? '#FFAA84' : '#5DE6B2'} /><span className="w-8 text-right text-[10px] text-text-secondary">{r.prob}%</span></div> },
            { h: 'Risk', c: (r) => <Badge tone={r.risk === 'high' ? 'red' : r.risk === 'medium' ? 'amber' : 'green'}>{r.risk}</Badge> },
            { h: 'Care signals', c: (r) => (r.care > 0 ? <Badge tone="red" onClick={() => toast(`${r.care} open Care escalations for this district`, 'warning')}>{r.care} open</Badge> : <span className="text-[11px] text-success">None</span>) },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Wins & losses ──────────────────────────────────────────────────────── */
export function SalesWinloss() {
  const won: [string, number, number][] = [
    ['USDA compliance certifications', 14, 64], ['Customer references in their state', 11, 50], ['Implementation speed (60-90 days)', 9, 41],
    ['Meal service uptime track record', 8, 36], ['Integration with existing SIS', 6, 27], ['Price competitive vs incumbent', 5, 23],
  ]
  const lost: [string, number, number][] = [
    ['Incumbent has multi-year contract', 3, 38], ['Price (district budget constraints)', 2, 25], ['Missing feature: custom reporting', 1, 13],
    ['Slower response to RFP', 1, 13], ['Lost to MealMate platform', 1, 13],
  ]
  const comp: [string, number, number, number, string][] = [
    ['MealMate Platform', 14, 11, 3, '79%'], ['NutriBase', 9, 7, 2, '78%'], ['SchoolPlate Pro', 6, 5, 1, '83%'], ['CafeWise', 4, 4, 0, '100%'], ['LunchTrack', 3, 2, 1, '67%'],
  ]
  return (
    <>
      <PageHeader title="Wins & losses" sub="Quarterly performance · reason analysis · competitor mentions" />
      <StatGrid>
        <Stat label="Win rate (Q2 2026)" value="73%" color="green" sub="+8pp vs Q1" />
        <Stat label="Deals won (Q2)" value={22} sub="$4.8M closed" />
        <Stat label="Deals lost (Q2)" value={8} color="red" sub="$1.6M lost" />
        <Stat label="Avg cycle time" value="87 days" sub="Lead to close" />
      </StatGrid>
      <G2>
        <Card title="Top reasons we won">
          {won.map((r) => (
            <div key={r[0]} className="mb-2.5">
              <div className="mb-1 flex justify-between"><span className="text-xs font-medium">{r[0]}</span><span className="text-[11px] font-bold text-success">{r[1]} wins ({r[2]}%)</span></div>
              <Bar pct={r[2]} color="#5DE6B2" />
            </div>
          ))}
        </Card>
        <Card title="Top reasons we lost">
          {lost.map((r) => (
            <div key={r[0]} className="mb-2.5">
              <div className="mb-1 flex justify-between"><span className="text-xs font-medium">{r[0]}</span><span className="text-[11px] font-bold text-error">{r[1]} losses ({r[2]}%)</span></div>
              <Bar pct={r[2]} color="#B30000" />
            </div>
          ))}
        </Card>
      </G2>
      <Card title="Competitive intel — competitor mentions (last 90 days)" bodyClass="">
        <Table
          rows={comp}
          cols={[
            { h: 'Competitor', c: (c) => <strong>{c[0]}</strong> },
            { h: 'Mentioned in deals', c: (c) => c[1] },
            { h: 'We won', c: (c) => <span className="font-bold text-success">{c[2]}</span> },
            { h: 'We lost', c: (c) => <span className="font-bold text-error">{c[3]}</span> },
            { h: 'Win rate vs them', c: (c) => <strong>{c[4]}</strong> },
          ]}
        />
      </Card>
    </>
  )
}

/* ── Proof points ───────────────────────────────────────────────────────── */
export function SalesProof() {
  const toast = useToast()
  const certs: [string, string, string, string][] = [
    ['FERPA', 'Family Educational Rights and Privacy Act', 'Current', 'Mar 2027'],
    ['USDA Compliance', 'Provision 1, 2, and 3 reporting', 'Current', 'Aug 2026 renewal'],
    ['SOC 2 Type II', 'Annual audit completed', 'Current', 'Q1 2027'],
    ['State approvals (38 states)', 'State-specific nutrition mandates', 'Current', 'Varies'],
    ['NSLP integration', 'National School Lunch Program', 'Certified', 'N/A'],
    ['CEP support', 'Community Eligibility Provision', 'Certified', 'N/A'],
  ]
  const docs: [string, string][] = [
    ['Uptime SLA report (last 30d)', 'PDF, 2 pages'], ['Case study: Houston ISD', 'PDF, 6 pages'], ['Case study: Chicago Public Schools', 'PDF, 8 pages'],
    ['Compliance certification pack', 'PDF, 14 pages'], ['Implementation timeline template', 'PDF, 1 page'], ['Security architecture overview', 'PDF, 4 pages'], ['ROI calculator (Excel)', 'XLSX, ready to send'],
  ]
  const incs: [string, string, string][] = [
    ['Jun 10', 'Brief service degradation during breakfast hours', '23 min'], ['Jun 05', 'Minor capacity scaling event during back-to-school prep', '41 min'],
    ['May 28', 'Report export service brief restart', '9 min'], ['May 19', 'Database connection pool tuning', '18 min'],
  ]
  return (
    <>
      <PageHeader title="Proof points" sub="Numbers and assets that close deals · share with prospects" />
      <div className="mb-4 flex items-center gap-3 rounded-[10px] border border-success bg-[#E7FAF1] px-4.5 px-5 py-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-success text-xl">✓</span>
        <div><div className="text-[15px] font-bold text-secondary">All systems operational</div><div className="text-[11px] text-text-secondary">99.7% uptime during meal service hours (rolling 30d) · No active incidents</div></div>
      </div>
      <StatGrid>
        <Stat label="Meal-hour uptime (30d)" value="99.7%" color="green" sub="Industry-leading" />
        <Stat label="All-hours uptime (30d)" value="99.91%" color="green" />
        <Stat label="Avg implementation" value="68 days" sub="Kickoff to go-live" />
        <Stat label="Customer references" value={47} sub="Opted-in for calls" />
      </StatGrid>
      <G2>
        <Card title="Compliance certifications" action={<Button variant="ghost" sm onClick={() => toast('Downloading compliance pack...', 'success')}>Download pack</Button>}>
          {certs.map((c) => (
            <div key={c[0]} className="border-b border-light-grey py-2.5 last:border-0">
              <div className="flex items-start justify-between"><div><div className="text-xs font-bold">{c[0]}</div><div className="mt-0.5 text-[11px] text-text-secondary">{c[1]}</div></div><Badge tone="green">{c[2]}</Badge></div>
              <div className="mt-0.5 text-[10px] text-grey">Next review: {c[3]}</div>
            </div>
          ))}
        </Card>
        <Card title="Quick prospect resources">
          {docs.map((d) => (
            <div key={d[0]} className="flex items-center justify-between border-b border-light-grey py-2.5 last:border-0">
              <div><div className="text-xs font-semibold">{d[0]}</div><div className="mt-0.5 text-[10px] text-text-secondary">{d[1]}</div></div>
              <Button variant="ghost" sm onClick={() => toast(`Downloading ${d[0]}...`, 'success')}>↓ Download</Button>
            </div>
          ))}
        </Card>
      </G2>
      <Card title="Recent resolved incidents (sanitized — safe to share)">
        {incs.map((i) => (
          <div key={i[1]} className="flex items-center justify-between border-b border-light-grey py-2.5 last:border-0">
            <div><div className="text-xs font-semibold">{i[1]}</div><div className="mt-0.5 text-[10px] text-text-secondary">{i[0]} · All districts resumed normal operation</div></div>
            <Badge tone="green">Resolved in {i[2]}</Badge>
          </div>
        ))}
      </Card>
    </>
  )
}
