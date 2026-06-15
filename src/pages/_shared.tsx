import { useState } from 'react'
import { Badge, Bar, Dot, type BadgeTone } from '@/ui/kit'
import { useModal } from '@/ui/feedback'
import type { MFE, PodStatus, SlaState } from '@/types'

/** Status → badge. */
export function stBadge(s: PodStatus) {
  if (s === 'ok') return <Badge tone="green"><Dot color="green" /> Healthy</Badge>
  if (s === 'warn') return <Badge tone="amber"><Dot color="amber" /> Degraded</Badge>
  return <Badge tone="red"><Dot color="red" /> Error</Badge>
}
export function slaBadge(s: SlaState) {
  if (s === 'BREACH') return <Badge tone="red">SLA BREACH</Badge>
  if (s === 'AT RISK') return <Badge tone="amber">AT RISK</Badge>
  return <Badge tone="grey">OK</Badge>
}
export const STATUS_BORDER: Record<PodStatus, string> = {
  ok: '#5DE6B2',
  warn: '#FFAA84',
  err: '#B30000',
}
export function errColor(err: number) {
  return err > 1 ? 'text-error' : err > 0.3 ? 'text-warning' : 'text-success'
}

/** A clickable MFE pod card with CPU/Mem bars; opens a detail modal. */
export function PodCard({ m, showErr = true }: { m: MFE; showErr?: boolean }) {
  const modal = useModal()
  return (
    <button
      onClick={() =>
        modal.open(
          m.name,
          <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
            {[
              ['CPU', `${m.cpu}%`, ''],
              ['Memory', `${m.mem}%`, ''],
              ['Error/min', m.err.toFixed(2), 'text-error'],
              ['Restarts 24h', String(m.rr), m.rr > 0 ? 'text-warning' : ''],
            ].map(([l, v, c]) => (
              <div key={l} className="rounded-[10px] border border-info px-4 py-3">
                <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-text-secondary">{l}</div>
                <div className={`text-2xl font-bold text-secondary ${c}`}>{v}</div>
              </div>
            ))}
          </div>
        )
      }
      className="rounded-lg border border-info bg-white p-3 text-left transition hover:border-primary hover:shadow-md"
      style={{ borderLeft: `3px solid ${STATUS_BORDER[m.st]}` }}
    >
      <div className="mb-1.5 flex items-center justify-between gap-1 text-[10px] font-bold text-secondary">
        <span className="truncate">{m.id}</span>
        {stBadge(m.st)}
      </div>
      <Row label="CPU" value={`${m.cpu}%`} /><Bar pct={m.cpu} />
      <div className="mt-1"><Row label="Memory" value={`${m.mem}%`} /></div><Bar pct={m.mem} />
      {showErr && (
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[10px] text-text-secondary">Error/min</span>
          <span className={`text-[10px] font-semibold ${errColor(m.err)}`}>{m.err.toFixed(2)}</span>
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-text-secondary">Restarts</span>
        <span className={`text-[10px] font-semibold ${m.rr > 0 ? 'text-warning' : ''}`}>{m.rr}</span>
      </div>
    </button>
  )
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] text-text-secondary">{label}</span>
      <span className="text-[10px] font-semibold">{value}</span>
    </div>
  )
}

export function PodGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 grid gap-2.5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(185px,1fr))' }}>
      {children}
    </div>
  )
}

/** Lightweight client-side text filter hook. */
export function useFilter() {
  const [q, setQ] = useState('')
  const match = (text: string) => !q || text.toLowerCase().includes(q.toLowerCase())
  return { q, setQ, match }
}

export const tagTone: Record<string, BadgeTone> = {
  initiative: 'navy', 'bug-fix': 'amber', compliance: 'amber', perf: 'purple', infra: 'grey',
}
