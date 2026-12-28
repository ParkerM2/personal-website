import { describe, expect, it } from "vitest"

import { activeScene } from "./scenes"

const boxes = [
  { top: 0, bottom: 800 },
  { top: 800, bottom: 1600 },
  { top: 1600, bottom: 2400 },
]
const scrolled = (by: number) =>
  boxes.map((box) => ({ top: box.top - by, bottom: box.bottom - by }))

describe("activeScene", () => {
  it("starts on the first scene", () => {
    expect(activeScene(boxes, 800, 0.5)).toBe(0)
  })

  it("moves on when the next scene passes the line", () => {
    expect(activeScene(scrolled(399), 800, 0.5)).toBe(0)
    expect(activeScene(scrolled(401), 800, 0.5)).toBe(1)
    expect(activeScene(scrolled(2000), 800, 0.5)).toBe(2)
  })

  it("stays on the first scene when the page is pulled past its top", () => {
    expect(activeScene(scrolled(-900), 800, 0.5)).toBe(0)
  })
})
