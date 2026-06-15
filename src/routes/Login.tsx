import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/auth/authStore'
import { ROLES, ROLE_META, roleHome, type Role } from '@/auth/roles'

export function Login() {
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('dev')

  function enter() {
    login(role)
    navigate(roleHome(role))
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-gradient-to-br from-secondary to-primary p-6">
      <div className="w-[410px] rounded-2xl bg-white p-10 shadow-2xl">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </span>
          <div>
            <p className="text-[15px] font-bold leading-tight text-secondary">Cybersoft</p>
            <p className="text-[11px] text-text-secondary">PrimeroEdge · SchoolCafe</p>
          </div>
        </div>

        <h2 className="mb-1.5 text-[22px] font-bold text-secondary">Radar Operations</h2>
        <p className="mb-7 text-[13px] text-text-secondary">Sign in with your Cybersoft Microsoft account</p>

        <button
          onClick={enter}
          className="mb-4 flex w-full items-center gap-2.5 rounded-lg border-[1.5px] border-info bg-white px-4 py-2.5 text-[13px] font-medium text-text transition hover:border-primary hover:bg-light-grey"
        >
          <svg width="18" height="18" viewBox="0 0 21 21"><rect x="0" y="0" width="10" height="10" fill="#F25022" /><rect x="11" y="0" width="10" height="10" fill="#7FBA00" /><rect x="0" y="11" width="10" height="10" fill="#00A4EF" /><rect x="11" y="11" width="10" height="10" fill="#FFB900" /></svg>
          Continue with Microsoft (SSO)
        </button>

        <div className="relative my-3.5 text-center text-[11px] text-grey">
          <span className="relative z-10 bg-white px-2">or choose a demo role</span>
          <span className="absolute left-0 top-1/2 h-px w-full bg-info" />
        </div>

        <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text-secondary">Portal role</div>
        <div className="grid grid-cols-2 gap-2">
          {ROLES.map((r) => {
            const m = ROLE_META[r]
            const sel = r === role
            return (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`rounded-lg border-[1.5px] px-3 py-2.5 text-left transition ${sel ? 'border-primary bg-primary/[0.08]' : 'border-info hover:border-primary'}`}
              >
                <div className="text-xs font-bold text-text">{m.label}</div>
                <div className="mt-px text-[11px] text-text-secondary">{m.claim}</div>
              </button>
            )
          })}
        </div>

        <button onClick={enter} className="mt-4.5 mt-5 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white transition hover:opacity-90">
          Enter portal →
        </button>
      </div>
    </div>
  )
}
