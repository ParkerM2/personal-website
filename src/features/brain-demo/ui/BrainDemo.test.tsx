import { beforeEach, describe, expect, it, vi } from "vitest"
import userEvent from "@testing-library/user-event"

import { render, screen } from "@/test/test-utils"
import { stops } from "../model/tour"
import { BrainDemo } from "./BrainDemo"

// The screens draw with WebGL, which the test browser does not have.
const demo = vi.hoisted(() => ({
  show: vi.fn(),
  pickSession: vi.fn(() => Promise.resolve()),
  pickRun: vi.fn(),
  layout: vi.fn(),
  play: vi.fn(),
  pause: vi.fn(),
  speed: vi.fn(),
  seek: vi.fn(),
  at: 0,
  compactedAt: 0.7,
  flow: vi.fn(),
  theme: vi.fn(),
  resize: vi.fn(),
  destroy: vi.fn(),
}))
vi.mock("../vendor/brain-graph.js", () => ({ mountDemo: () => Promise.resolve(demo) }))

describe("BrainDemo", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubGlobal("fetch", () => Promise.resolve(new Response("{}")))
  })

  it("starts the tour, and walks it to the end", async () => {
    const user = userEvent.setup()
    render(<BrainDemo />)

    for (const stop of stops) {
      expect(await screen.findByRole("dialog", { name: stop.title })).toBeInTheDocument()
      expect(demo.show).toHaveBeenLastCalledWith(stop.screen)
      await user.click(screen.getByRole("button", { name: /^(Next|Look around)$/ }))
    }

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Take the tour" })).toHaveFocus()
  })

  it("closes with Escape and goes back a step", async () => {
    const user = userEvent.setup()
    render(<BrainDemo />)

    await screen.findByRole("dialog", { name: stops[0].title })
    await user.click(screen.getByRole("button", { name: "Next" }))
    await user.click(screen.getByRole("button", { name: "Back" }))
    expect(screen.getByRole("dialog", { name: stops[0].title })).toBeInTheDocument()

    await user.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("changes the screen from the switch", async () => {
    const user = userEvent.setup()
    render(<BrainDemo />)

    await screen.findByRole("dialog")
    await user.click(screen.getByRole("button", { name: "Cost" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(demo.show).toHaveBeenLastCalledWith("runs")
    expect(screen.getByRole("button", { name: "Cost" })).toHaveAttribute("aria-pressed", "true")
  })
})
