import { createFileRoute } from "@tanstack/react-router"

import { TetherPage } from "@/pages/tether"
import { pageHead, tetherMeta } from "@/shared/config/page-meta"

export const Route = createFileRoute("/tether")({
  component: TetherPage,
  head: () => pageHead(tetherMeta),
})
