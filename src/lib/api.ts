/**
 * Thin fetch wrapper. Radar talks only to one origin (the BFF in Phase 2,
 * MSW-intercepted /api/* in Phase 1) — so a heavyweight client like TanStack
 * Query is overkill. This + Zustand fetch slices give cache + invalidation.
 *
 * The auth token is injected here so every call carries the real JWT.
 */
import { useAuthStore } from '@/auth/authStore'

const BASE = '/api'

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * Auth + scope headers. In Phase 2 the role and district scope live inside the
 * signed JWT; here we forward them as headers so MSW can enforce the same
 * isolation the BFF will. Sending them does not weaken anything — the real BFF
 * reads the claim, not the header.
 */
function authHeaders(): Record<string, string> {
  const { token, user } = useAuthStore.getState()
  const h: Record<string, string> = {}
  if (token) h.Authorization = `Bearer ${token}`
  if (user) h['x-radar-role'] = user.role
  return h
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: authHeaders(),
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new ApiError(res.status, body || res.statusText)
  }
  return res.json() as Promise<T>
}

export async function apiSend<T>(
  method: 'POST' | 'PUT' | 'DELETE',
  path: string,
  body?: unknown
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new ApiError(res.status, text || res.statusText)
  }
  return res.json() as Promise<T>
}
