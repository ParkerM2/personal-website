import { createFileRoute } from "@tanstack/react-router"

import { SYRNIA_HERO_POSTER_SIZES } from "@/entities/syrnia-client"
import { SyrniaPage } from "@/pages/syrnia"
import { pageHead, syrniaMeta } from "@/shared/config/page-meta"
import syrniaClientData from "@/shared/data/syrnia-client.json"

export const Route = createFileRoute("/syrnia")({
  component: SyrniaPage,
  head: () => {
    const head = pageHead(syrniaMeta)
    if (syrniaClientData.video === null) return head
    // The hero's poster is the page's largest paint: fetch it before the page's own chunk asks.
    return {
      ...head,
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          type: "image/webp",
          href: syrniaClientData.video.posterSmall,
          imageSrcSet: syrniaClientData.video.posterSrcSet,
          imageSizes: SYRNIA_HERO_POSTER_SIZES,
          fetchPriority: "high",
        },
      ],
    }
  },
})
