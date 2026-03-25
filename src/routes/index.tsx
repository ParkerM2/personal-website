import { createFileRoute } from "@tanstack/react-router"
import { HomePage } from "@/pages/home"
import { siteConfig } from "@/shared/config/site"

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: siteConfig.title,
  worksFor: { "@type": "Organization", name: siteConfig.company },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  email: siteConfig.email,
})

const title = `${siteConfig.name} | Software Developer`
const description = siteConfig.description

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { tag: "title", children: title },
      { tag: "meta", attrs: { name: "description", content: description } },
      { tag: "meta", attrs: { property: "og:title", content: title } },
      { tag: "meta", attrs: { property: "og:description", content: description } },
      { tag: "meta", attrs: { property: "og:url", content: siteConfig.url } },
      { tag: "meta", attrs: { property: "og:type", content: "website" } },
      { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
      { tag: "meta", attrs: { name: "twitter:title", content: title } },
      { tag: "meta", attrs: { name: "twitter:description", content: description } },
      { tag: "script", attrs: { type: "application/ld+json" }, children: personJsonLd },
    ],
  }),
})
