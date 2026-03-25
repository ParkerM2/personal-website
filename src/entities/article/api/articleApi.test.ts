import { describe, it, expect } from 'vitest'
import { QueryClient } from '@tanstack/react-query'
import { articleQueryOptions } from './articleApi'

function createClient() {
  return new QueryClient({ defaultOptions: { queries: { staleTime: Infinity, retry: false } } })
}

describe('articleQueryOptions', () => {
  describe('all()', () => {
    it('returns all articles', async () => {
      const client = createClient()
      const result = await client.fetchQuery(articleQueryOptions.all())
      expect(Array.isArray(result)).toBe(true)
      expect(result.length).toBeGreaterThan(0)
    })
  })

  describe('bySlug()', () => {
    it('finds the correct article by slug', async () => {
      const client = createClient()
      const allArticles = await client.fetchQuery(articleQueryOptions.all())
      const firstArticle = allArticles[0]

      const result = await client.fetchQuery(articleQueryOptions.bySlug(firstArticle.slug))
      expect(result).toBeDefined()
      expect(result?.slug).toBe(firstArticle.slug)
    })

    it('returns undefined for a non-existent slug', async () => {
      // Invoke the queryFn directly — TanStack Query throws if fetchQuery receives undefined,
      // so we test the underlying function to verify non-match behaviour.
      const options = articleQueryOptions.bySlug('non-existent-slug-xyz-123')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (options.queryFn as any)({} as any)
      expect(result).toBeUndefined()
    })
  })
})
