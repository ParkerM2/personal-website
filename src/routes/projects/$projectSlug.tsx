import { createFileRoute, notFound } from "@tanstack/react-router"

import { ProjectDetailPage } from "@/pages/project-detail"
import { pageHead, projectMeta } from "@/shared/config/page-meta"
import projects from "@/shared/data/projects.json"

export const Route = createFileRoute("/projects/$projectSlug")({
  component: ProjectDetailPage,
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.projectSlug)
    if (project === undefined) throw notFound()
    return { project }
  },
  head: ({ loaderData }) => (loaderData ? pageHead(projectMeta(loaderData.project)) : {}),
})
