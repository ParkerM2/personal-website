import { createFileRoute } from "@tanstack/react-router"

import { EstateSpacePage } from "@/pages/estatespace"
import { estateSpaceMeta, pageHead } from "@/shared/config/page-meta"

export const Route = createFileRoute("/estatespace")({
  component: EstateSpacePage,
  head: () => pageHead(estateSpaceMeta),
})
