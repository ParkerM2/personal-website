import { mediaUrl } from "./media"
import { siteConfig } from "./site"

/**
 * Every page's title and description. The routes read it in the browser, and the build
 * (`scripts/static-pages.ts`) writes it into each page's HTML and the sitemap. Relative imports,
 * because Vite's config loads this file and does not know the `@/` alias.
 */
export interface PageMeta {
  path: string
  title: string
  description: string
  image?: string
}

const titled = (name: string) => `${name} | ${siteConfig.name}`

export const homeMeta: PageMeta = {
  path: "/",
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: siteConfig.description,
}

export const syrniaMeta: PageMeta = {
  path: "/syrnia",
  title: titled("Syrnia Client"),
  description:
    "An unofficial desktop client for Syrnia that tracks your experience, loot, fights and play time, and keeps the data on your computer.",
  image: "/syrnia/icon.png",
}

export const estateSpaceMeta: PageMeta = {
  path: "/estatespace",
  title: titled("My work at EstateSpace"),
  description:
    "What I built at EstateSpace: a modal system, forms on TanStack Form, a form component library, notifications and responsive layouts.",
}

export const resumeMeta: PageMeta = {
  path: "/resume",
  title: titled("Job history"),
  description:
    "Parker Manning's jobs and education: Software Engineer at EstateSpace since April 2022, across web, mobile and AI tooling.",
}

export const brainMeta: PageMeta = {
  path: "/brain",
  title: titled("The Brain"),
  description:
    "How I give AI agents the right knowledge as they work, watch every session live on a map, replay it and measure what it cost.",
  image: "/brain/live.webp",
}

export const brainDemoMeta: PageMeta = {
  path: "/brain-demo",
  title: titled("Try the Brain"),
  description:
    "Replay two real AI coding sessions on a map, step by step, and see what each one cost. With a short guided tour.",
  image: "/brain/replay.webp",
}

export const tetherMeta: PageMeta = {
  path: "/tether",
  title: titled("Tether"),
  description:
    "An operations platform for a small custom shop: quotes, jobs, a calendar and one message each morning about what is due and what is stuck.",
}

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: titled("Page not found"),
  description: "This page does not exist.",
}

/** Every page that exists, in sitemap order. */
export const allPages: PageMeta[] = [
  homeMeta,
  estateSpaceMeta,
  resumeMeta,
  brainMeta,
  brainDemoMeta,
  syrniaMeta,
  tetherMeta,
]

export const pageUrl = (page: PageMeta) =>
  page.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${page.path}`

/** The build passes its own `addressOf`, because `mediaUrl` works only in built code. */
export function pageHead(page: PageMeta, addressOf = mediaUrl) {
  const url = pageUrl(page)
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: url },
      ...(page.image === undefined
        ? []
        : [{ property: "og:image", content: `${siteConfig.url}${addressOf(page.image)}` }]),
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  }
}

export const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: siteConfig.title,
  worksFor: { "@type": "Organization", name: siteConfig.company },
  sameAs: [siteConfig.github, siteConfig.linkedin],
})
