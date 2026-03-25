import { useQuery } from "@tanstack/react-query"
import { getRouteApi } from "@tanstack/react-router"
import { articleQueryOptions } from "@/entities/article"

const routeApi = getRouteApi("/blog/$postSlug")

export function useBlogPostPage() {
  const { postSlug } = routeApi.useParams()
  const { data: article, isLoading } = useQuery(articleQueryOptions.bySlug(postSlug))

  return { article, isLoading }
}
