import { queryOptions } from "@tanstack/react-query"
import demosData from "@/shared/data/demos.json"
import demoDetailsData from "@/shared/data/demo-details.json"
import type { Demo, DemoDetail } from "../model/types"

const demos = demosData as Demo[]
const demoDetails = demoDetailsData as DemoDetail[]

export const demoQueryOptions = {
  all: () =>
    queryOptions({
      queryKey: ["demos"],
      queryFn: () => demos,
      staleTime: Infinity,
    }),
  featured: () =>
    queryOptions({
      queryKey: ["demos", "featured"],
      queryFn: () => demos.filter((d) => d.featured),
      staleTime: Infinity,
    }),
  bySlug: (slug: string) =>
    queryOptions({
      queryKey: ["demos", slug],
      queryFn: () => demos.find((d) => d.slug === slug),
      staleTime: Infinity,
    }),
  bySlugDetail: (slug: string) =>
    queryOptions({
      queryKey: ["demos", slug, "detail"],
      queryFn: () => demoDetails.find((d) => d.slug === slug),
      staleTime: Infinity,
    }),
}
