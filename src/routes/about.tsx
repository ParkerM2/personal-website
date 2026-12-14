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
