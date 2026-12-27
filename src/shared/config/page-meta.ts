import projects from "../data/projects.json"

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

export const aboutMeta: PageMeta = {
  path: "/about",
  title: titled("About"),
  description: `${siteConfig.name} is a software engineer in ${siteConfig.location}. Work history, education and skills.`,
}

export const projectsMeta: PageMeta = {
  path: "/projects",
  title: titled("Projects"),
  description: `Software projects by ${siteConfig.name}: AI agent tooling, desktop apps and a browser extension.`,
}

export const syrniaMeta: PageMeta = {
  path: "/syrnia",
  title: titled("Syrnia Client"),
  description:
    "An unofficial desktop client for Syrnia that tracks your experience, loot, fights and play time, and keeps the data on your computer.",
  image: "/syrnia/icon.png",
}

export const contactMeta: PageMeta = {
  path: "/contact",
  title: titled("Contact"),
  description: `Send ${siteConfig.name} a message, or find GitHub and LinkedIn links.`,
}

export const notFoundMeta: PageMeta = {
  path: "/404",
  title: titled("Page not found"),
  description: "This page does not exist.",
}

export function projectMeta(project: {
  slug: string
  title: string
  description: string
}): PageMeta {
  return {
    path: `/projects/${project.slug}`,
    title: titled(project.title),
    description: project.description,
  }
}

/** Every page that exists, in sitemap order. */
export const allPages: PageMeta[] = [
  homeMeta,
  aboutMeta,
  projectsMeta,
  ...projects.map(projectMeta),
  syrniaMeta,
  contactMeta,
]

export const pageUrl = (page: PageMeta) =>
  page.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${page.path}`

export function pageHead(page: PageMeta) {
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
        : [{ property: "og:image", content: `${siteConfig.url}${page.image}` }]),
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
