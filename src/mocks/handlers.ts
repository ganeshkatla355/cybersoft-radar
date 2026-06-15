import { http, HttpResponse, delay } from 'msw'
import { MFEs, PIPES, MONS, ISSUES, TICKETS, EPICS, INCIDENTS } from './data'

/**
 * MSW request handlers — the Phase 1 stand-in for the BFF.
 *
 * Realism baked in: random latency (50–400ms). 5% error injection is enabled
 * in dev so the UI's error states get exercised; toggle via the constant below.
 */
const ERROR_RATE = 0 // bump to 0.05 to exercise error states in dev

async function realism() {
  await delay(50 + Math.random() * 300)
}
function maybeError(): Response | null {
  if (ERROR_RATE && Math.random() < ERROR_RATE) {
    return HttpResponse.json({ error: 'Injected upstream error (dev only)' }, { status: 502 })
  }
  return null
}

export const handlers = [
  http.get('/api/mfes', async () => (await realism(), maybeError() ?? HttpResponse.json(MFEs))),
  http.get('/api/pipelines', async () => (await realism(), maybeError() ?? HttpResponse.json(PIPES))),
  http.get('/api/monitors', async () => (await realism(), maybeError() ?? HttpResponse.json(MONS))),
  http.get('/api/issues', async () => (await realism(), maybeError() ?? HttpResponse.json(ISSUES))),
  http.get('/api/tickets', async () => (await realism(), maybeError() ?? HttpResponse.json(TICKETS))),
  http.get('/api/epics', async () => (await realism(), maybeError() ?? HttpResponse.json(EPICS))),
  http.get('/api/incidents', async () => (await realism(), maybeError() ?? HttpResponse.json(INCIDENTS))),
]
