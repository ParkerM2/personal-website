import { useQuery } from "@tanstack/react-query"
import { getRouteApi } from "@tanstack/react-router"
import { projectQueryOptions } from "@/entities/project"

const routeApi = getRouteApi("/projects/$projectSlug")

export function useProjectDetailPage() {
  const { projectSlug } = routeApi.useParams()
  const { data: project, isLoading } = useQuery(
    projectQueryOptions.bySlugDetail(projectSlug)
  )
  return { project, isLoading }
}
