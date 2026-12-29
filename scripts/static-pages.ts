import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

import type { Plugin } from "vite"

import { withVersion } from "../src/shared/config/media"
import type { PageMeta } from "../src/shared/config/page-meta"
import {
  allPages,
  homeMeta,
  notFoundMeta,
  pageHead,
  pageUrl,
  personJsonLd,
} from "../src/shared/config/page-meta"
import { mediaVersions } from "./media-versions"

const versions = mediaVersions()

const MARKER = /<!-- page-head:.*?-->/

const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")

const tag = (name: string, attributes: object) =>
  `<${name} data-static-head ${Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeHtml(String(value))}"`)
    .join(" ")} />`

export function renderHead(page: PageMeta): string {
  const head = pageHead(page, (address) => withVersion(versions, address))
  const tags = head.meta.map((meta) =>
    "title" in meta
      ? `<title data-static-head>${escapeHtml(meta.title ?? "")}</title>`
      : tag("meta", meta),
  )
  if (page === notFoundMeta)
    return [...tags, tag("meta", { name: "robots", content: "noindex" })].join("\n    ")
  tags.push(...head.links.map((link) => tag("link", link)))
  if (page === homeMeta) {
    tags.push(`<script data-static-head type="application/ld+json">${personJsonLd}</script>`)
  }
  return tags.join("\n    ")
}

export function renderPage(template: string, page: PageMeta): string {
  if (!MARKER.test(template)) throw new Error("index.html has lost its page-head comment")
  return template.replace(MARKER, () => renderHead(page))
}

export function renderSitemap(pages: PageMeta[]): string {
  const urls = pages.map((page) => `  <url><loc>${pageUrl(page)}</loc></url>`).join("\n")
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

const fileFor = (page: PageMeta) =>
  page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`

/** After the build, writes one HTML file per page, 404.html and sitemap.xml. */
export function staticPages(): Plugin {
  let outDir = "dist"
  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    closeBundle() {
      const template = readFileSync(join(outDir, "index.html"), "utf8")
      for (const page of [...allPages, notFoundMeta]) {
        const file = join(outDir, fileFor(page))
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderPage(template, page))
      }
      writeFileSync(join(outDir, "sitemap.xml"), renderSitemap(allPages))
    },
  }
}
