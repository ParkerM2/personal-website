import { createFileRoute } from "@tanstack/react-router"
import { ProjectDetailPage } from "@/pages/project-detail"
import { siteConfig } from "@/shared/config/site"
import projectsData from "@/shared/data/projects.json"
import type { Project } from "@/entities/project/model/types"

const projects = projectsData as Project[]

export const Route = createFileRoute("/projects/$projectSlug")({
  component: ProjectDetailPage,
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.projectSlug)
    return { project }
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project
    const title = project
      ? `${project.title} | ${siteConfig.name}`
      : `Project | ${siteConfig.name}`
    const description = project?.description ?? `A project by ${siteConfig.name}.`
    const url = project
      ? `${siteConfig.url}/projects/${project.slug}`
      : `${siteConfig.url}/projects`
    return {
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
    }
  },
})
