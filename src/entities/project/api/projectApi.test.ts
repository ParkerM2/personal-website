import { describe, it, expect } from 'vitest'
import { QueryClient } from '@tanstack/react-query'
import { projectQueryOptions } from './projectApi'

function createClient() {
  return new QueryClient({ defaultOptions: { queries: { staleTime: Infinity, retry: false } } })
}

describe('projectQueryOptions', () => {
  describe('all()', () => {
    it('returns all projects', async () => {
      const client = createClient()
      const result = await client.fetchQuery(projectQueryOptions.all())
      expect(Array.isArray(result)).toBe(true)
      expect(result.length).toBeGreaterThan(0)
    })
  })

  describe('bySlug()', () => {
    it('finds the correct project by slug', async () => {
      const client = createClient()
      const allProjects = await client.fetchQuery(projectQueryOptions.all())
      const firstProject = allProjects[0]

      const result = await client.fetchQuery(projectQueryOptions.bySlug(firstProject.slug))
      expect(result).toBeDefined()
      expect(result?.slug).toBe(firstProject.slug)
    })

    it('returns undefined for a non-existent slug', async () => {
      // Invoke the queryFn directly — TanStack Query throws if fetchQuery receives undefined,
      // so we test the underlying function to verify non-match behaviour.
      const options = projectQueryOptions.bySlug('non-existent-slug-xyz-123')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (options.queryFn as any)({} as any)
      expect(result).toBeUndefined()
    })
  })
})
