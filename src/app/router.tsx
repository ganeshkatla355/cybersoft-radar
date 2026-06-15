import { createBrowserRouter, Navigate, useParams } from 'react-router-dom'
import { RequireAuth } from '@/auth/RoleGuard'
import { useAuthStore } from '@/auth/authStore'
import { ROLE_META, roleHome, ROLES, type Role } from '@/auth/roles'
import { AppShell } from '@/components/AppShell'
import { Login } from '@/routes/Login'
import { RoleHome } from '@/routes/RoleHome'
import { PAGES } from '@/pages'

/**
 * Single dynamic route `/:role/:page`. The page is resolved from the registry
 * and gated: the signed-in role must match the route's role, and the page id
 * must belong to that role's nav — otherwise redirect to the user's home.
 */
function RoutedPage() {
  const { role, page } = useParams<{ role: string; page: string }>()
  const user = useAuthStore((s) => s.user)
  if (!user) return <Navigate to="/login" replace />

  const isRole = (ROLES as readonly string[]).includes(role ?? '')
  if (!isRole || user.role !== (role as Role)) return <Navigate to={roleHome(user.role)} replace />

  const inNav = ROLE_META[user.role].nav.some((n) => n.id === page)
  const Page = inNav ? PAGES[`${role}_${page}`] : undefined
  if (!Page) return <Navigate to={roleHome(user.role)} replace />

  return (
    <AppShell>
      <Page />
    </AppShell>
  )
}

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/', element: <RoleHome /> },
  {
    path: '/:role/:page',
    element: (
      <RequireAuth>
        <RoutedPage />
      </RequireAuth>
    ),
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
