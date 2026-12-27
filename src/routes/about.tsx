import { createFileRoute } from "@tanstack/react-router"

import { AboutPage } from "@/pages/about"
import { aboutMeta, pageHead } from "@/shared/config/page-meta"

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => pageHead(aboutMeta),
})
