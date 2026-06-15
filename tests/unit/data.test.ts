import { describe, it, expect } from 'vitest'
import { MFEs, PIPES, MONS, ISSUES, TICKETS } from '@/mocks/data'
import { PAGES } from '@/pages'
import { ROLE_META, ROLES } from '@/auth/roles'

describe('mock data', () => {
  it('has 13 MFEs with valid status', () => {
    expect(MFEs).toHaveLength(13)
    expect(MFEs.every((m) => ['ok', 'warn', 'err'].includes(m.st))).toBe(true)
  })

  it('has pipelines, monitors, issues and tickets', () => {
    expect(PIPES.length).toBeGreaterThan(0)
    expect(MONS.some((m) => m.st === 'ALERT')).toBe(true)
    expect(ISSUES.length).toBeGreaterThan(0)
    expect(TICKETS.some((t) => t.sla === 'BREACH')).toBe(true)
  })
})

describe('page registry', () => {
  it('every nav item across every role resolves to a page component', () => {
    for (const role of ROLES) {
      for (const item of ROLE_META[role].nav) {
        expect(PAGES[`${role}_${item.id}`], `${role}_${item.id}`).toBeDefined()
      }
    }
  })
})
