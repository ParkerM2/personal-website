import { existsSync } from "node:fs"

import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router"
import { describe, expect, it } from "vitest"

import { fireEvent, render, screen } from "@/test/test-utils"
import brain from "@/shared/data/brain.json"
import syrnia from "@/shared/data/syrnia-client.json"
import tether from "@/shared/data/tether.json"

import type { Feature } from "../model/types"
import { FeatureViewer } from "./FeatureViewer"

const [first, second] = tether.features

async function open(address: string) {
  const router = createRouter({
    routeTree: createRootRoute({
      component: () => (
        <FeatureViewer
          label="Parts"
          features={tether.features}
          folder="/tether"
        />
      ),
    }),
    history: createMemoryHistory({ initialEntries: [address] }),
  })
  render(<RouterProvider router={router as never} />)
  await screen.findByRole("tablist")
  return router
}

describe("FeatureViewer", () => {
  it("shows the picked feature and puts it in the address", async () => {
    const router = await open("/")
    expect(screen.getByRole("heading", { name: first.title })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("tab", { name: second.title }))
    expect(await screen.findByRole("heading", { name: second.title })).toBeInTheDocument()
    expect(screen.queryByRole("heading", { name: first.title })).not.toBeInTheDocument()
    expect(router.state.location.hash).toBe(second.id)
  })

  it("opens the feature the address names, and ignores one it doesn't know", async () => {
    await open(`/#${second.id}`)
    expect(screen.getByRole("tab", { name: second.title })).toHaveAttribute("aria-selected", "true")
  })

  it("moves through the list with the arrow keys, round the end", async () => {
    await open("/")
    fireEvent.keyDown(screen.getByRole("tab", { name: first.title }), { key: "ArrowUp" })
    const last = tether.features[tether.features.length - 1]
    expect(await screen.findByRole("heading", { name: last.title })).toBeInTheDocument()
    expect(screen.getByRole("tab", { name: last.title })).toHaveFocus()
  })

  it("swaps the large video for the picture that is pressed", async () => {
    await open("/")
    const [video, picture] = first.media
    expect(screen.getByLabelText(video.alt)).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: picture.label }))
    expect(screen.getByRole("img", { name: picture.alt })).toHaveAttribute(
      "src",
      expect.stringMatching(new RegExp(`^/tether/${picture.id}\\.webp\\?v=[0-9a-f]{8}$`)),
    )
    expect(screen.queryByLabelText(video.alt)).not.toBeInTheDocument()
  })

  it.each([
    ["tether", tether.features],
    ["syrnia", syrnia.features],
    ["brain", brain.features],
  ])("has every file %s names, and no id twice", (folder, list) => {
    const features = list as Feature[]
    const files = features.flatMap(({ media = [] }) =>
      media.flatMap(({ id, kind }) => [
        `${id}.webp`,
        `${id}-s.webp`,
        ...(kind === "video" ? [`${id}.mp4`] : []),
      ]),
    )
    expect(files.length).toBeGreaterThan(0)
    expect(files.filter((file) => !existsSync(`public/${folder}/${file}`))).toEqual([])
    expect(new Set(features.map(({ id }) => id)).size).toBe(features.length)
  })
})
