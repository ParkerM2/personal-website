import { createFileRoute } from "@tanstack/react-router"

import { SyrniaPage } from "@/pages/syrnia"
import { mediaUrl } from "@/shared/config/media"
import { pageHead, syrniaMeta } from "@/shared/config/page-meta"

export const Route = createFileRoute("/syrnia")({
  component: SyrniaPage,
  head: () => {
    const head = pageHead(syrniaMeta)
    // The main video's poster is the page's largest paint: fetch it before the page's own chunk asks.
    return {
      ...head,
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          type: "image/webp",
          href: mediaUrl("/syrnia/tour.webp"),
          fetchPriority: "high",
        },
      ],
    }
  },
})
