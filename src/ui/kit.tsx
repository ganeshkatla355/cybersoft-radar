import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { FailureCause } from '@/types'

/* ── Page header ─────────────────────────────────────────────────────────── */
export function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-5">
      <h1 className="text-xl font-bold text-secondary">{title}</h1>
      {sub && <p className="mt-0.5 text-xs text-text-secondary">{sub}</p>}
    </div>
  )
}

/* ── Stat cards ──────────────────────────────────────────────────────────── */
type StatColor = 'default' | 'green' | 'red' | 'amber'
const STAT_VALUE: Record<StatColor, string> = {
  default: 'text-secondary',
  green: 'text-success',
  red: 'text-error',
  amber: 'text-warning',
}
export function Stat({
  label,
  value,
  sub,
  color = 'default',
  small,
}: {
  label: string
  value: ReactNode
  sub?: ReactNode
  color?: StatColor
  small?: boolean
}) {
  return (
    <div className="rounded-[10px] border border-info bg-white px-4 py-3.5">
      <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wide text-text-secondary">{label}</div>
      <div className={`font-bold leading-none ${STAT_VALUE[color]} ${small ? 'text-sm' : 'text-2xl'}`}>{value}</div>
      {sub && <div className="mt-1 text-[11px] text-text-secondary">{sub}</div>}
    </div>
  )
}
export function StatGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(148px,1fr))' }}>
      {children}
    </div>
  )
}

/* ── Card ────────────────────────────────────────────────────────────────── */
export function Card({
  title,
  action,
  children,
  bodyClass = 'px-4 py-3.5',
}: {
  title?: ReactNode
  action?: ReactNode
  children: ReactNode
  bodyClass?: string
}) {
  return (
    <section className="mb-4 overflow-hidden rounded-[10px] border border-info bg-white">
      {(title || action) && (
        <header className="flex items-center justify-between border-b border-light-grey px-4 py-3">
          {title && <h3 className="text-[13px] font-bold text-secondary">{title}</h3>}
          {action}
        </header>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  )
}

/* ── Grids ───────────────────────────────────────────────────────────────── */
export function G2({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">{children}</div>
}

/* ── Badge ───────────────────────────────────────────────────────────────── */
export type BadgeTone = 'green' | 'red' | 'amber' | 'navy' | 'grey' | 'purple'
const BADGE: Record<BadgeTone, string> = {
  green: 'bg-success text-secondary',
  red: 'bg-error/10 text-error',
  amber: 'bg-warning/30 text-[#B85A30]',
  navy: 'bg-info text-secondary',
  grey: 'bg-light-grey text-text',
  purple: 'bg-info text-primary',
}
export function Badge({
  tone = 'grey',
  children,
  onClick,
  title,
}: {
  tone?: BadgeTone
  children: ReactNode
  onClick?: () => void
  title?: string
}) {
  return (
    <span
      title={title}
      onClick={onClick}
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-[10px] px-2 py-0.5 text-[11px] font-semibold ${BADGE[tone]} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {children}
    </span>
  )
}

/* ── Status dot ──────────────────────────────────────────────────────────── */
export function Dot({ color }: { color: 'green' | 'red' | 'amber' | 'blue' | 'grey' }) {
  const c = { green: 'bg-success', red: 'bg-error', amber: 'bg-warning', blue: 'bg-primary', grey: 'bg-[#D1D5DB]' }[color]
  return <span className={`inline-block h-[7px] w-[7px] shrink-0 rounded-full ${c}`} />
}

/* ── Progress bar ────────────────────────────────────────────────────────── */
export function Bar({ pct, color, height = 6 }: { pct: number; color?: string; height?: number }) {
  const c = color || (pct > 85 ? '#B30000' : pct > 65 ? '#FFAA84' : '#5DE6B2')
  return (
    <div className="flex-1 overflow-hidden rounded-[3px] bg-light-grey" style={{ height }}>
      <div className="rounded-[3px] transition-all" style={{ width: `${Math.min(pct, 100)}%`, background: c, height }} />
    </div>
  )
}

/* ── Sparkline ───────────────────────────────────────────────────────────── */
export function Sparkline({ values, color = '#665AD8' }: { values: number[]; color?: string }) {
  const w = 72, h = 28, p = 2
  const mx = Math.max(...values), mn = Math.min(...values), r = mx - mn || 1
  const pts = values
    .map((v, i) => `${(p + (i / (values.length - 1)) * (w - 2 * p)).toFixed(1)},${(p + (1 - (v - mn) / r) * (h - 2 * p)).toFixed(1)}`)
    .join(' ')
  return (
    <svg className="inline-block align-middle" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── Failure-cause chip (full error codes) ───────────────────────────────── */
const CAUSE: Record<FailureCause, { code: string; cls: string }> = {
  OOM: { code: 'ERR_WORKER_OUT_OF_MEMORY', cls: 'bg-error/10 text-error' },
  ROLLUP: { code: 'ERR_ROLLUP_NATIVE_MODULE', cls: 'bg-warning/30 text-[#B85A30]' },
  KENDO: { code: 'ERR_KENDO_CSS_HOISTING', cls: 'bg-info text-secondary' },
  TS: { code: 'ERR_TS_WILDCARD_REEXPORT', cls: 'bg-info text-primary' },
}
export function CauseChip({ cause }: { cause: FailureCause }) {
  const c = CAUSE[cause]
  return <span className={`inline-flex items-center rounded-[5px] px-1.5 py-px font-mono text-[10px] font-bold ${c.cls}`}>{c.code}</span>
}

/* ── Alert banner ────────────────────────────────────────────────────────── */
type AlertTone = 'warn' | 'info' | 'danger' | 'success'
const ALERT: Record<AlertTone, string> = {
  warn: 'bg-[#FFF4ED] border-warning text-[#B85A30]',
  info: 'bg-info border-primary text-secondary',
  danger: 'bg-error/10 border-error text-error',
  success: 'bg-[#E7FAF1] border-success text-secondary',
}
export function Alert({ tone, children }: { tone: AlertTone; children: ReactNode }) {
  return <div className={`mb-3 rounded-lg border-l-[3px] px-3.5 py-2.5 text-xs leading-relaxed ${ALERT[tone]}`}>{children}</div>
}

/* ── Search box ──────────────────────────────────────────────────────────── */
export function SearchBox({ placeholder, onInput }: { placeholder: string; onInput: (v: string) => void }) {
  return (
    <div className="mb-3.5 flex items-center gap-2 rounded-lg border border-info bg-light-grey px-3 py-2">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
      <input
        className="flex-1 bg-transparent text-xs outline-none placeholder:text-grey"
        placeholder={placeholder}
        onInput={(e) => onInput((e.target as HTMLInputElement).value)}
      />
    </div>
  )
}

/* ── Buttons ─────────────────────────────────────────────────────────────── */
type Variant = 'primary' | 'ghost' | 'danger'
const BTN: Record<Variant, string> = {
  primary: 'bg-[var(--ac)] text-white hover:opacity-90',
  ghost: 'bg-transparent text-[var(--ac)] border border-info hover:bg-light-grey',
  danger: 'bg-error text-white hover:opacity-90',
}
export function Button({
  variant = 'primary',
  sm,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; sm?: boolean }) {
  return (
    <button
      className={`inline-flex items-center gap-1.5 rounded-[7px] font-semibold transition disabled:opacity-50 ${BTN[variant]} ${sm ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'} ${className}`}
      {...rest}
    />
  )
}
export function LinkBtn({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="text-[11px] font-semibold text-[var(--ac)] hover:underline">
      {children}
    </button>
  )
}

/* ── Table ───────────────────────────────────────────────────────────────── */
export interface Col<T> {
  h: string
  c: (row: T) => ReactNode
  r?: boolean // right align
}
export function Table<T>({ cols, rows }: { cols: Col<T>[]; rows: T[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th
                key={i}
                className={`border-b border-light-grey px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-text-secondary ${c.r ? 'text-right' : 'text-left'}`}
              >
                {c.h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="hover:bg-light-grey/60">
              {cols.map((c, ci) => (
                <td key={ci} className={`border-b border-light-grey/60 px-3 py-2.5 text-xs text-text align-middle ${c.r ? 'text-right' : ''}`}>
                  {c.c(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Loading / error ─────────────────────────────────────────────────────── */
export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 py-8 text-sm text-text-secondary">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-tertiary border-t-primary" />
      {label}
    </div>
  )
}
export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-lg border border-error/30 bg-error/5 p-4 text-sm">
      <span className="font-medium text-error">Couldn’t load data</span>
      <span className="text-text-secondary">{message}</span>
      {onRetry && <Button variant="ghost" onClick={onRetry}>Retry</Button>}
    </div>
  )
}
