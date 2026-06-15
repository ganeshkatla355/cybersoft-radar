import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuthStore } from '@/auth/authStore'
import { ROLE_META } from '@/auth/roles'

function RadarMark({ color, size = 28 }: { color: string; size?: number }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-md" style={{ width: size, height: size, background: color }}>
      <svg width={size * 0.57} height={size * 0.57} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    </span>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const location = useLocation()
  const [now, setNow] = useState('')

  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }))
    tick()
    const i = setInterval(tick, 1000)
    return () => clearInterval(i)
  }, [])

  if (!user) return null
  const m = ROLE_META[user.role]
  const currentId = location.pathname.split('/')[2]
  const currentLabel = m.nav.find((n) => n.id === currentId)?.label ?? ''

  // Role accent drives the --ac CSS var consumed by buttons/active nav.
  const accentStyle = { ['--ac' as string]: m.accent }

  return (
    <div className="flex h-full" style={accentStyle}>
      {/* Sidebar */}
      <aside className="flex w-[230px] shrink-0 flex-col overflow-y-auto bg-secondary">
        <div className="border-b border-white/5 p-3.5">
          <div className="flex items-center gap-2">
            <RadarMark color={m.accent} />
            <div>
              <h4 className="text-[13px] font-bold text-white">Radar</h4>
              <small className="text-[10px] text-white/35">Production · AKS East US</small>
            </div>
          </div>
        </div>

        <div
          className="mx-2.5 mb-1.5 mt-2.5 flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-bold"
          style={{ background: m.light, color: m.text }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.accent }} />
          {m.label}
        </div>

        <nav className="flex-1 px-2 py-1.5">
          {m.nav.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.id}
                to={`/${user.role}/${item.id}`}
                className={({ isActive }) =>
                  `mb-0.5 flex w-full items-center gap-2 rounded-md px-2.5 py-[7px] text-xs transition ${
                    isActive ? 'bg-white/[0.11] text-white' : 'text-white/45 hover:bg-white/5 hover:text-white/80'
                  }`
                }
              >
                <Icon size={14} className="shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-white/5 p-2.5">
          <div className="mb-2 flex items-center gap-2">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-bold text-white/70">
              {m.av}
            </span>
            <div>
              <div className="text-[11px] font-semibold text-[#D1D5DB]">{user.name}</div>
              <div className="text-[10px] text-white/30">{user.email}</div>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="flex w-full items-center gap-1.5 rounded-md border border-white/10 px-2.5 py-[7px] text-xs text-white/50 transition hover:bg-white/5 hover:text-white/80"
          >
            <LogOut size={12} /> Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-50 flex h-[52px] items-center gap-3 border-b border-info bg-white px-6">
          <div className="flex flex-1 items-center gap-1.5">
            <span className="text-[11px] font-semibold text-text-secondary">{m.label}</span>
            <span className="text-[15px] text-grey">›</span>
            <span className="text-[13px] font-bold text-text">{currentLabel}</span>
          </div>
          <span className="min-w-[70px] text-right text-[11px] tabular-nums text-text-secondary">{now} IST</span>
          {m.pill && (
            <span className="rounded-xl px-2.5 py-[3px] text-[11px] font-bold" style={{ background: m.pill.bg, color: m.pill.color }}>
              {m.pill.text}
            </span>
          )}
        </header>
        <main className="flex-1 overflow-y-auto bg-background p-6">{children}</main>
      </div>
    </div>
  )
}
