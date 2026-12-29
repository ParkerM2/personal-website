import { readdirSync, readFileSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { allPages, homeMeta, notFoundMeta, pageUrl } from "../src/shared/config/page-meta"
import { renderHead, renderPage, renderSitemap } from "./static-pages"

const template = readFileSync("index.html", "utf8")

describe("static pages", () => {
  it("writes each page's own title, description and canonical address", () => {
    for (const page of allPages) {
      const html = renderPage(template, page)
      expect(html.match(/<title/g)).toHaveLength(1)
      expect(html).toContain(`>${page.title}</title>`)
      expect(html).toContain(`rel="canonical" href="${pageUrl(page)}"`)
    }
  })

  it("keeps the 404 page out of search engines and the sitemap", () => {
    expect(renderPage(template, notFoundMeta)).toContain('content="noindex"')
    expect(renderSitemap(allPages)).not.toContain("404")
  })

  it("escapes text that would break the HTML", () => {
    const html = renderPage(template, { ...homeMeta, description: 'a "quote" & <tag>' })
    expect(html).toContain("a &quot;quote&quot; &amp; &lt;tag&gt;")
  })

  it("has an entry for every route, so none is served as a 404", () => {
    const routes = readdirSync("src/routes", { recursive: true })
      .map((file) => String(file).replaceAll("\\", "/"))
      .filter((file) => file.endsWith(".tsx") && !file.startsWith("__") && !file.includes("$"))
      .map((file) => `/${file.replace(/\.tsx$/, "").replace(/(^|\/)index$/, "")}`)
    const paths = allPages.map((page) => page.path)
    expect(routes.length).toBeGreaterThan(0)
    for (const route of routes) expect(paths).toContain(route)
  })

  it("only uses the site's real domain", () => {
    expect(allPages.every((page) => pageUrl(page).startsWith("https://parkermanning.com/"))).toBe(
      true,
    )
    expect(readFileSync("public/robots.txt", "utf8")).toContain(
      "https://parkermanning.com/sitemap.xml",
    )
  })
})

it("versions every link-preview image", () => {
  for (const page of allPages.filter(({ image }) => image !== undefined)) {
    expect(renderHead(page)).toMatch(/og:image" content="[^"]+\?v=[0-9a-f]{8}"/)
  }
})
