import { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from './authStore'
import { roleHome, type Role } from './roles'

/**
 * Route guard. A page declares which role may view it; anyone else is sent to
 * their own home. UI guard is convenience — the BFF enforces the real contract.
 */
export function RoleGuard({ role, children }: { role: Role; children: ReactNode }) {
  const user = useAuthStore((s) => s.user)
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={roleHome(user.role)} replace />
  return <>{children}</>
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const ok = useAuthStore((s) => s.isAuthenticated)
  return ok ? <>{children}</> : <Navigate to="/login" replace />
}
