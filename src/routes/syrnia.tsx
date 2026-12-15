import { createFileRoute } from "@tanstack/react-router"

import { SYRNIA_HERO_POSTER_SIZES } from "@/entities/syrnia-client"
import { SyrniaPage } from "@/pages/syrnia"
import syrniaClientData from "@/shared/data/syrnia-client.json"
import { siteConfig } from "@/shared/config/site"

const title = `Syrnia Client | ${siteConfig.name}`
const description =
  "An unofficial desktop client for Syrnia that tracks your experience, loot, fights and play time locally. Download tester builds for Windows and macOS."
const url = `${siteConfig.url}/syrnia`

export const Route = createFileRoute("/syrnia")({
  component: SyrniaPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${siteConfig.url}/syrnia/icon.png` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    // The hero's poster is the page's largest paint: fetch it before the page's own chunk asks.
    links:
      syrniaClientData.video !== null
        ? [
            {
              rel: "preload",
              as: "image",
              type: "image/webp",
              href: syrniaClientData.video.posterSmall,
              imageSrcSet: syrniaClientData.video.posterSrcSet,
              imageSizes: SYRNIA_HERO_POSTER_SIZES,
              fetchPriority: "high",
            },
          ]
        : [],
  }),
})
