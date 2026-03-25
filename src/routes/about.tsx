import { createFileRoute } from "@tanstack/react-router"
import { AboutPage } from "@/pages/about"
import { siteConfig } from "@/shared/config/site"

const title = `About | ${siteConfig.name}`
const description = `Learn about ${siteConfig.name} — ${siteConfig.title} based in ${siteConfig.location}. Background, skills, and experience.`
const url = `${siteConfig.url}/about`

export const Route = createFileRoute("/about")({
  component: AboutPage,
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
