import { createFileRoute } from "@tanstack/react-router"

import { ProjectsPage } from "@/pages/projects"
import { pageHead, projectsMeta } from "@/shared/config/page-meta"

export const Route = createFileRoute("/projects/")({
  component: ProjectsPage,
  head: () => pageHead(projectsMeta),
})
