import { existsSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { fireEvent, render, screen } from "@/test/test-utils"
import tether from "@/shared/data/tether.json"

import { Shots } from "./Shots"

const { quotes, jobs, board, repeats, offline } = tether

describe("Tether's pictures", () => {
  it("shows the picture whose small one is pressed", () => {
    render(<Shots shots={quotes.shots} />)
    const [first, second] = quotes.shots
    expect(screen.getByRole("img", { name: first.alt })).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: second.label }))
    expect(screen.getByRole("img", { name: second.alt })).toHaveAttribute(
      "src",
      `/tether/${second.id}.webp`,
    )
    expect(screen.getByRole("button", { name: second.label })).toHaveAttribute(
      "aria-pressed",
      "true",
    )
  })

  it("has a file for every picture it names", () => {
    const shots = [quotes, jobs, board, repeats, offline].flatMap((feature) => feature.shots)
    const files = shots.flatMap(({ id }) => [`${id}.webp`, `${id}-s.webp`])
    expect(files.filter((file) => !existsSync(`public/tether/${file}`))).toEqual([])
  })
})
