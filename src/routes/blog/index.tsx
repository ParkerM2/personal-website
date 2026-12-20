import { createFileRoute } from "@tanstack/react-router"
import { BlogPage } from "@/pages/blog"
import { siteConfig } from "@/shared/config/site"

const title = `Blog | ${siteConfig.name}`
const description = `Articles and writing by ${siteConfig.name} on software development, React, TypeScript, and AI tooling.`
const url = `${siteConfig.url}/blog`

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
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
