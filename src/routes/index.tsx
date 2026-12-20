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
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: siteConfig.url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [{ type: "application/ld+json", children: personJsonLd }],
  }),
})
