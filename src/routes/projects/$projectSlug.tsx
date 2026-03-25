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
    }
  },
})
