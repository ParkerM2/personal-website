import { expect, it } from "vitest"

import home from "@/shared/data/home.json"

import { mediaUrl } from "./media"

it("gives every home page picture a version", () => {
  for (const { image } of home.projects) {
    expect(mediaUrl(image.src)).toMatch(/\.webp\?v=[0-9a-f]{8}$/)
  }
})

it("leaves an address it doesn't know alone", () => {
  expect(mediaUrl("/favicon.svg")).toBe("/favicon.svg")
})
