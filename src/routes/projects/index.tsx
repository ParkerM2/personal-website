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
      { tag: "title", children: title },
      { tag: "meta", attrs: { name: "description", content: description } },
      { tag: "meta", attrs: { property: "og:title", content: title } },
      { tag: "meta", attrs: { property: "og:description", content: description } },
      { tag: "meta", attrs: { property: "og:url", content: url } },
      { tag: "meta", attrs: { property: "og:type", content: "website" } },
      { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
      { tag: "meta", attrs: { name: "twitter:title", content: title } },
      { tag: "meta", attrs: { name: "twitter:description", content: description } },
    ],
  }),
})
