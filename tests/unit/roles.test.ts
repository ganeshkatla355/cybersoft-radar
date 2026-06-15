import { describe, it, expect } from 'vitest'
import { ROLES, ROLE_META, roleHome } from '@/auth/roles'

describe('roles', () => {
  it('every role has metadata, an Entra claim, and at least one nav item', () => {
    for (const role of ROLES) {
      const m = ROLE_META[role]
      expect(m).toBeDefined()
      expect(m.claim).toMatch(/^Portal\./)
      expect(m.nav.length).toBeGreaterThan(0)
    }
  })

  it('roleHome points at the first nav item', () => {
    expect(roleHome('dev')).toBe('/dev/svc')
    expect(roleHome('devops')).toBe('/devops/cluster')
    expect(roleHome('care')).toBe('/care/known')
    expect(roleHome('sales')).toBe('/sales/pipeline')
  })
})
