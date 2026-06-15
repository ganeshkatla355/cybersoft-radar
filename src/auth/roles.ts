import {
  LayoutGrid, Bug, Zap, CheckCircle2, Server, Activity, GitBranch, Clock,
  BarChart3, List, Inbox, Eye, ArrowUp, Map, Users, MessageSquare, Calendar,
  TrendingUp, Shield, Info, type LucideIcon,
} from 'lucide-react'

/** Short role keys; each maps to an Entra app-role claim (shown in the UI). */
export const ROLES = ['dev', 'devops', 'care', 'product', 'sales'] as const
export type Role = (typeof ROLES)[number]

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
}

export interface RoleMeta {
  role: Role
  label: string
  claim: string // Entra app role
  accent: string // hex — drives the --ac CSS var
  light: string // role pill background
  text: string // role pill text
  user: string
  email: string
  av: string
  /** Topbar status pill, role-specific. */
  pill?: { text: string; bg: string; color: string }
  nav: NavItem[]
}

export const ROLE_META: Record<Role, RoleMeta> = {
  dev: {
    role: 'dev', label: 'Development', claim: 'Portal.Dev', accent: '#665AD8', light: '#E3E0F8', text: '#04004D',
    user: 'Ganesh R.', email: 'ganesh.r@cybersoft.com', av: 'GR',
    pill: { text: '3 monitors firing', bg: '#FEE2E2', color: '#B30000' },
    nav: [
      { id: 'svc', label: 'My services', icon: LayoutGrid },
      { id: 'bugs', label: 'Error investigation', icon: Bug },
      { id: 'perf', label: 'Performance & slow APIs', icon: Zap },
      { id: 'pcs', label: 'My bug fixes', icon: CheckCircle2 },
    ],
  },
  devops: {
    role: 'devops', label: 'DevOps', claim: 'Portal.DevOps', accent: '#FFAA84', light: '#FFE5D8', text: '#B85A30',
    user: 'Arjun S.', email: 'arjun.s@cybersoft.com', av: 'AS',
    pill: { text: '3 monitors firing', bg: '#FEE2E2', color: '#B30000' },
    nav: [
      { id: 'cluster', label: 'Production servers', icon: Server },
      { id: 'dd', label: 'Monitoring & alerts', icon: Activity },
      { id: 'pipe', label: 'Build & deploy', icon: GitBranch },
      { id: 'meal', label: 'Live service windows', icon: Clock },
      { id: 'infra', label: 'Infra & cost', icon: BarChart3 },
    ],
  },
  care: {
    role: 'care', label: 'Expert Care', claim: 'Portal.Care', accent: '#04004D', light: '#E3E0F8', text: '#04004D',
    user: 'Priya M.', email: 'priya.m@cybersoft.com', av: 'PM',
    pill: { text: '2 SLA at risk', bg: '#FEF3C7', color: '#B85A30' },
    nav: [
      { id: 'known', label: 'Active issues', icon: List },
      { id: 'queue', label: 'Support tickets', icon: Inbox },
      { id: 'clarity', label: 'User experience signals', icon: Eye },
      { id: 'escal', label: 'My escalations', icon: ArrowUp },
    ],
  },
  product: {
    role: 'product', label: 'Product', claim: 'Portal.Product', accent: '#5DE6B2', light: '#E7FAF1', text: '#04004D',
    user: 'Divya T.', email: 'divya.t@cybersoft.com', av: 'DT',
    nav: [
      { id: 'roadmap', label: 'Roadmap & sprints', icon: Map },
      { id: 'ux', label: 'Adoption & friction', icon: Users },
      { id: 'themes', label: 'Ticket trends', icon: MessageSquare },
      { id: 'relcal', label: 'Release calendar', icon: Calendar },
    ],
  },
  sales: {
    role: 'sales', label: 'Sales', claim: 'Portal.Sales', accent: '#737373', light: '#F4F7FA', text: '#263238',
    user: 'Vikram N.', email: 'vikram.n@cybersoft.com', av: 'VN',
    nav: [
      { id: 'pipeline', label: 'Sales pipeline', icon: TrendingUp },
      { id: 'impl', label: 'Implementation tracker', icon: CheckCircle2 },
      { id: 'footprint', label: 'Customer footprint', icon: Users },
      { id: 'geo', label: 'Geographic coverage', icon: Map },
      { id: 'renewals', label: 'Renewals', icon: Calendar },
      { id: 'winloss', label: 'Wins & losses', icon: Shield },
      { id: 'proof', label: 'Proof points', icon: Info },
    ],
  },
}

/** Landing route for a role = its first nav item. */
export function roleHome(role: Role): string {
  return `/${role}/${ROLE_META[role].nav[0].id}`
}
