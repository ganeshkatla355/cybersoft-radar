import { createResource } from './createResource'
import type { MFE, Pipe, Monitor, Issue, Ticket, Epic, Incident } from '@/types'

// One Zustand resource slice per core domain (served by MSW → BFF in Phase 2).
export const useMfesStore = createResource<MFE[]>('/mfes', 30_000)
export const usePipelinesStore = createResource<Pipe[]>('/pipelines', 60_000)
export const useMonitorsStore = createResource<Monitor[]>('/monitors', 60_000)
export const useIssuesStore = createResource<Issue[]>('/issues', 5 * 60_000)
export const useTicketsStore = createResource<Ticket[]>('/tickets', 2 * 60_000)
export const useEpicsStore = createResource<Epic[]>('/epics', 5 * 60_000)
export const useIncidentsStore = createResource<Incident[]>('/incidents', 60_000)
