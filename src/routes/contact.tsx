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
