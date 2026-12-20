import { createFileRoute } from "@tanstack/react-router"
import { ProjectsPage } from "@/pages/projects"
import { siteConfig } from "@/shared/config/site"

const title = `Projects | ${siteConfig.name}`
const description = `Browse ${siteConfig.name}'s software projects — AI tooling, full-stack apps, and open-source work.`
const url = `${siteConfig.url}/projects`

export const Route = createFileRoute("/projects/")({
  component: ProjectsPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
})
