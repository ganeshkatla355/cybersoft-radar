import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { UIProvider } from '@/ui/feedback'
import { useAuthStore, demoRoleFromUrl } from '@/auth/authStore'

export function App() {
  const login = useAuthStore((s) => s.login)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  // `?demoRole=` escape hatch (non-prod only).
  useEffect(() => {
    const role = demoRoleFromUrl()
    if (role && !isAuthenticated) login(role)
  }, [isAuthenticated, login])

  return (
    <UIProvider>
      <RouterProvider router={router} />
    </UIProvider>
  )
}
