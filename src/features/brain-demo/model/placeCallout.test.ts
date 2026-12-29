import { describe, expect, it } from "vitest"

import { placeCallout } from "./placeCallout"

const view = { width: 1440, height: 900 }
const size = { width: 350, height: 240 }

describe("placeCallout", () => {
  it("goes to the left of a target on the right", () => {
    const target = { left: 1070, top: 210, width: 340, height: 660 }
    expect(placeCallout(target, size, view)).toEqual({ left: 706, top: 210 })
  })

  it("goes over a target at the bottom", () => {
    const target = { left: 290, top: 580, width: 780, height: 290 }
    expect(placeCallout(target, size, view).top).toBe(580 - 240 - 14)
  })

  it.each([
    { left: 0, top: 0, width: 1440, height: 900 },
    { left: 40, top: 220, width: 1350, height: 640 },
    { left: 290, top: 210, width: 780, height: 370 },
    { left: 290, top: 850, width: 1120, height: 40 },
  ])("stays whole on the screen for $left,$top $width×$height", (target) => {
    const { left, top } = placeCallout(target, size, view)
    expect(left).toBeGreaterThanOrEqual(0)
    expect(top).toBeGreaterThanOrEqual(0)
    expect(left + size.width).toBeLessThanOrEqual(view.width)
    expect(top + size.height).toBeLessThanOrEqual(view.height)
  })
})
