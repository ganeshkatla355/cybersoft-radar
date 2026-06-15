import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/auth/authStore'
import { roleHome } from '@/auth/roles'

/** Sends an authenticated user to their role's home route. */
export function RoleHome() {
  const user = useAuthStore((s) => s.user)
  return user ? <Navigate to={roleHome(user.role)} replace /> : <Navigate to="/login" replace />
}
