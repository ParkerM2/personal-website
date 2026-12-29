import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router"
import { expect, it } from "vitest"

import { routeTree } from "@/routeTree.gen"
import { allPages } from "@/shared/config/page-meta"
import { render, waitFor } from "@/test/test-utils"

const MEDIA = /\/(brain|syrnia|tether)\/[^?]*\.(webp|mp4|png)/
const withMedia = ["/", "/brain", "/syrnia", "/tether"]

/** Every address the page uses for a file that `_headers` lets browsers keep for a day. */
const addresses = () =>
  [...document.querySelectorAll("[src], [poster], [href], [content]")].flatMap((element) =>
    ["src", "poster", "href", "content"]
      .map((name) => element.getAttribute(name) ?? "")
      .filter((address) => MEDIA.test(address)),
  )

it.each(allPages.map((page) => page.path))("%s versions every picture and video", async (path) => {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router as never} />)
  await waitFor(() => {
    expect(document.querySelector("h1")).toBeInTheDocument()
  })
  const found = addresses()
  if (withMedia.includes(path)) expect(found.length).toBeGreaterThan(2)
  expect(found.filter((address) => !/\?v=[0-9a-f]{8}$/.test(address))).toEqual([])
})
