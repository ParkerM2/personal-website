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
