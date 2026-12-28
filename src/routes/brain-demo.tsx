import { createFileRoute } from "@tanstack/react-router"

import { BrainDemoPage } from "@/pages/brain-demo"
import { brainDemoMeta, pageHead } from "@/shared/config/page-meta"

export const Route = createFileRoute("/brain-demo")({
  component: BrainDemoPage,
  head: () => pageHead(brainDemoMeta),
})
