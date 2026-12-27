import { queryOptions } from "@tanstack/react-query"
import projectsData from "@/shared/data/projects.json"
import projectDetailsData from "@/shared/data/project-details.json"
import type { Project, ProjectDetail } from "../model/types"

const projects = projectsData satisfies Project[]
const projectDetails = projectDetailsData satisfies ProjectDetail[]

export const projectQueryOptions = {
  all: () =>
    queryOptions({
      queryKey: ["projects"],
      queryFn: () => projects,
      staleTime: Infinity,
    }),
  bySlug: (slug: string) =>
    queryOptions({
      queryKey: ["projects", slug],
      queryFn: () => projects.find((p) => p.slug === slug),
      staleTime: Infinity,
    }),
  bySlugDetail: (slug: string) =>
    queryOptions({
      queryKey: ["projects", slug, "detail"],
      queryFn: () => projectDetails.find((p) => p.slug === slug),
      staleTime: Infinity,
    }),
}
