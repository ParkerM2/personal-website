import { queryOptions } from "@tanstack/react-query"
import articlesData from "@/shared/data/articles.json"
import type { Article } from "../model/types"

const articles = articlesData as Article[]

export const articleQueryOptions = {
  all: () =>
    queryOptions({
      queryKey: ["articles"],
      queryFn: () => articles,
      staleTime: Infinity,
    }),
  bySlug: (slug: string) =>
    queryOptions({
      queryKey: ["articles", slug],
      queryFn: () => articles.find((a) => a.slug === slug),
      staleTime: Infinity,
    }),
}
