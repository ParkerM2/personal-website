import { createFileRoute } from "@tanstack/react-router"

import { SyrniaPage } from "@/pages/syrnia"
import { pageHead, syrniaMeta } from "@/shared/config/page-meta"
import syrnia from "@/shared/data/syrnia-client.json"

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
          href: syrnia.video.poster,
          fetchPriority: "high",
        },
      ],
    }
  },
})
