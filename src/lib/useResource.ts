import { useEffect } from 'react'
import type { StoreApi, UseBoundStore } from 'zustand'
import type { ResourceState } from '@/stores/createResource'

/** Bind a resource store to a component: loads on mount (respecting TTL). */
export function useResource<T>(store: UseBoundStore<StoreApi<ResourceState<T>>>) {
  const state = store()
  useEffect(() => {
    void state.load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return state
}
