/**
 * Radar domain types — aligned to the radar-portal prototype.
 *
 * Phase 1: source of truth for mock data shape.
 * Phase 2: these become the OpenAPI contract the .NET BFF implements.
 */

export type PodStatus = 'ok' | 'warn' | 'err'
export type FailureCause = 'OOM' | 'ROLLUP' | 'KENDO' | 'TS'
export type MonitorState = 'ALERT' | 'WARN' | 'OK'
export type SlaState = 'BREACH' | 'AT RISK' | 'OK'
export type IssueState = 'Active' | 'In fix' | 'Monitoring'
export type EpicState = 'Active' | 'Planned'

/** Micro-frontend running on AKS. */
export interface MFE {
  id: string
  name: string
  owner: string
  cpu: number // %
  mem: number // %
  rr: number // restarts 24h
  st: PodStatus
  err: number // errors/min
}

/** Azure DevOps pipeline run. */
export interface Pipe {
  n: string // "repo / branch"
  ok: 0 | 1
  c: FailureCause | null
  by: string
  ago: string
  dur: string
}

/** Datadog monitor. */
export interface Monitor {
  n: string
  svc: string
  st: MonitorState
  burn: string
}

/** PCS known issue mapped to a customer symptom (Care). */
export interface Issue {
  id: string
  title: string
  sym: string
  st: IssueState
  eta: string
  jira: string
  wk: string // workaround
}

/** Freshdesk support ticket. */
export interface Ticket {
  id: string
  subj: string
  dist: string
  sla: SlaState
  age: string
  pri: 'urgent' | 'high' | 'normal' | 'low'
}

/** Jira epic / initiative (Product). */
export interface Epic {
  k: string
  n: string
  p: number // % complete
  sp: string // sprint
  st: EpicState
  tag: 'initiative' | 'bug-fix' | 'compliance' | 'perf' | 'infra'
}

/** Resolved incident (shared / proof points). */
export interface Incident {
  date: string
  title: string
  dur: string
  res: string
}
