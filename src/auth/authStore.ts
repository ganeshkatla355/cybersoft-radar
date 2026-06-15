import { create } from 'zustand'
import { ROLE_META, type Role } from './roles'

/**
 * Auth store — single identity model.
 *
 * Phase 1 has no live Entra credentials, so the demo login mints the SAME shape
 * a real JWT produces (role claim + identity). The `?demoRole=` query param is
 * the single escape hatch to preview other roles; stripped from prod builds.
 */
export interface RadarUser {
  name: string
  email: string
  role: Role
  av: string
}

interface AuthState {
  user: RadarUser | null
  token: string | null
  isAuthenticated: boolean
  login: (role: Role) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (role) =>
    set(() => {
      const m = ROLE_META[role]
      const user: RadarUser = { name: m.user, email: m.email, role, av: m.av }
      return { user, token: `demo.${m.claim}.${btoa(user.email)}`, isAuthenticated: true }
    }),

  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}))

/** Read the `?demoRole=` escape hatch (non-prod only). */
export function demoRoleFromUrl(): Role | null {
  if (import.meta.env.PROD) return null
  const p = new URLSearchParams(window.location.search).get('demoRole') as Role | null
  return p && p in ROLE_META ? p : null
}
