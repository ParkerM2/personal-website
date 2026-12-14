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
