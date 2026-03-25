import { createFileRoute } from "@tanstack/react-router"
import { DemoDetailPage } from "@/pages/demo-detail"
import { siteConfig } from "@/shared/config/site"
import demosData from "@/shared/data/demos.json"
import type { Demo } from "@/entities/demo/model/types"

const demos = demosData as Demo[]

export const Route = createFileRoute("/demos/$demoSlug")({
  component: DemoDetailPage,
  loader: ({ params }) => {
    const demo = demos.find((d) => d.slug === params.demoSlug)
    return { demo }
  },
  head: ({ loaderData }) => {
    const demo = loaderData?.demo
    const title = demo
      ? `${demo.title} | ${siteConfig.name}`
      : `Demo | ${siteConfig.name}`
    const description = demo?.description ?? `An interactive demo by ${siteConfig.name}.`
    const url = demo
      ? `${siteConfig.url}/demos/${demo.slug}`
      : `${siteConfig.url}/demos`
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
