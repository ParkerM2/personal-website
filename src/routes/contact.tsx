import { createFileRoute } from "@tanstack/react-router"

import { ContactPage } from "@/pages/contact"
import { contactMeta, pageHead } from "@/shared/config/page-meta"

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => pageHead(contactMeta),
})
