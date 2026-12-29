import { createFileRoute } from "@tanstack/react-router"

import { ResumePage } from "@/pages/resume"
import { pageHead, resumeMeta } from "@/shared/config/page-meta"

export const Route = createFileRoute("/resume")({
  component: ResumePage,
  head: () => pageHead(resumeMeta),
})
