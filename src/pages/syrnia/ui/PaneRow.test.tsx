import { existsSync } from "node:fs"

import { fireEvent } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { render, screen } from "@/test/test-utils"
import syrnia from "@/shared/data/syrnia-client.json"

import { PaneRow } from "./PaneRow"

const [pane] = syrnia.panes

describe("PaneRow", () => {
  it("shows the video first, then the picture that was picked, then the video again", () => {
    render(<PaneRow pane={pane} />)
    expect(screen.getByLabelText(/a walk through its views/)).toBeInTheDocument()

    const shot = pane.shots[1]
    fireEvent.click(screen.getByRole("button", { name: shot.label }))
    expect(screen.getByRole("img", { name: shot.alt })).toBeInTheDocument()
    expect(screen.queryByLabelText(/a walk through its views/)).not.toBeInTheDocument()
    expect(screen.getByRole("button", { name: shot.label })).toHaveAttribute("aria-pressed", "true")

    fireEvent.click(screen.getByRole("button", { name: "Video" }))
    expect(screen.getByLabelText(/a walk through its views/)).toBeInTheDocument()
  })

  it("has every file the page points at", () => {
    const files = [syrnia.video.src, syrnia.video.poster]
    for (const { id, shots } of syrnia.panes) {
      const base = `/syrnia/panes/${id}`
      files.push(`${base}.mp4`, `${base}.webp`, `${base}-s.webp`)
      for (const shot of shots) files.push(`${base}-${shot.id}.webp`, `${base}-${shot.id}-s.webp`)
    }
    expect(files.filter((file) => !existsSync(`public${file}`))).toEqual([])
  })
})
