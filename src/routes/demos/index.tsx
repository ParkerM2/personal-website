import { createFileRoute } from "@tanstack/react-router"
import { DemosPage } from "@/pages/demos"
import { siteConfig } from "@/shared/config/site"

const title = `Demos | ${siteConfig.name}`
const description = `Interactive demos and experiments by ${siteConfig.name} — WebGPU, AI, and browser-based tools.`
const url = `${siteConfig.url}/demos`

export const Route = createFileRoute("/demos/")({
  component: DemosPage,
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
