import { create, type StoreApi, type UseBoundStore } from 'zustand'
import { apiGet, ApiError } from '@/lib/api'

/**
 * Resource slice factory — the "TanStack Query is overkill" bet from the plan.
 * Radar hits one origin, so a ~40-LOC cache+fetch+invalidate slice is enough.
 *
 * Each resource caches its last load, tracks loading/error, and supports a
 * staleness TTL so re-mounting a page doesn't always refetch.
 */
export interface ResourceState<T> {
  data: T | null
  loading: boolean
  error: string | null
  lastLoaded: number | null
  load: (opts?: { force?: boolean }) => Promise<void>
  invalidate: () => void
}

export function createResource<T>(
  path: string | (() => string),
  ttlMs = 30_000
): UseBoundStore<StoreApi<ResourceState<T>>> {
  return create<ResourceState<T>>((set, get) => ({
    data: null,
    loading: false,
    error: null,
    lastLoaded: null,

    load: async (opts) => {
      const { lastLoaded, loading } = get()
      if (loading) return
      const fresh = lastLoaded != null && Date.now() - lastLoaded < ttlMs
      if (fresh && !opts?.force) return

      set({ loading: true, error: null })
      try {
        const url = typeof path === 'function' ? path() : path
        const data = await apiGet<T>(url)
        set({ data, loading: false, lastLoaded: Date.now() })
      } catch (e) {
        const msg = e instanceof ApiError ? `${e.status}: ${e.message}` : (e as Error).message
        set({ loading: false, error: msg })
      }
    },

    invalidate: () => set({ lastLoaded: null }),
  }))
}
