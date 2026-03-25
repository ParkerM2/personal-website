import { useQuery } from "@tanstack/react-query"
import { getRouteApi } from "@tanstack/react-router"
import { demoQueryOptions } from "@/entities/demo"

const routeApi = getRouteApi("/demos/$demoSlug")

export function useDemoDetailPage() {
  const { demoSlug } = routeApi.useParams()
  const { data: demo, isLoading } = useQuery(
    demoQueryOptions.bySlugDetail(demoSlug)
  )
  return { demo, isLoading }
}
