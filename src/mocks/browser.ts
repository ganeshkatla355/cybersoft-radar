import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)

/**
 * Start MSW. It runs in BOTH dev and the Vercel deploy — Phase 1 has no real
 * backend, so the mock worker is what serves /api/* in production too. Set
 * VITE_ENABLE_MOCKS=false (Phase 2) to turn it off so the same fetch calls hit
 * the real BFF instead. The worker file is served from the site root
 * (public/mockServiceWorker.js), so the default scope works on Vercel.
 */
export async function startMocks() {
  const enabled = import.meta.env.VITE_ENABLE_MOCKS !== 'false'
  if (!enabled) return
  await worker.start({
    onUnhandledRequest: 'bypass',
    quiet: import.meta.env.PROD,
  })
}
