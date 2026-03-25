import { createFileRoute } from "@tanstack/react-router"
import { ContactPage } from "@/pages/contact"
import { siteConfig } from "@/shared/config/site"

const title = `Contact | ${siteConfig.name}`
const description = `Get in touch with ${siteConfig.name}. Send a message or find links to GitHub, LinkedIn, and email.`
const url = `${siteConfig.url}/contact`

export const Route = createFileRoute("/contact")({
  component: ContactPage,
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
