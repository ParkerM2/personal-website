import { createFileRoute } from "@tanstack/react-router"

import { HomePage } from "@/pages/home"
import { homeMeta, pageHead, personJsonLd } from "@/shared/config/page-meta"

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    ...pageHead(homeMeta),
    scripts: [{ type: "application/ld+json", children: personJsonLd }],
  }),
})
