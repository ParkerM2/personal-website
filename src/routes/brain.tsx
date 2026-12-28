import { createFileRoute } from "@tanstack/react-router"

import { BrainPage } from "@/pages/brain"
import { brainMeta, pageHead } from "@/shared/config/page-meta"

export const Route = createFileRoute("/brain")({
  component: BrainPage,
  head: () => pageHead(brainMeta),
})
