import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@/test/test-utils"
import userEvent from "@testing-library/user-event"
import { FilterBar } from "./FilterBar"

describe("FilterBar", () => {
  const filters = ["All", "React", "TypeScript", "Node.js"]

  it("renders all filter buttons", () => {
    render(
      <FilterBar
        filters={filters}
        activeFilter="All"
        onFilterChange={vi.fn()}
      />,
    )
    filters.forEach((filter) => {
      expect(screen.getByRole("button", { name: filter })).toBeInTheDocument()
    })
  })

  it("clicking a filter calls onFilterChange with correct value", async () => {
    const onFilterChange = vi.fn()
    const user = userEvent.setup()

    render(
      <FilterBar
        filters={filters}
        activeFilter="All"
        onFilterChange={onFilterChange}
      />,
    )

    await user.click(screen.getByRole("button", { name: "React" }))
    expect(onFilterChange).toHaveBeenCalledWith("React")
  })

  it('active filter has aria-pressed="true"', () => {
    render(
      <FilterBar
        filters={filters}
        activeFilter="TypeScript"
        onFilterChange={vi.fn()}
      />,
    )
    const activeButton = screen.getByRole("button", { name: "TypeScript" })
    expect(activeButton).toHaveAttribute("aria-pressed", "true")
  })

  it('inactive filters have aria-pressed="false"', () => {
    render(
      <FilterBar
        filters={filters}
        activeFilter="TypeScript"
        onFilterChange={vi.fn()}
      />,
    )
    const inactiveButtons = ["All", "React", "Node.js"].map((name) =>
      screen.getByRole("button", { name }),
    )
    inactiveButtons.forEach((button) => {
      expect(button).toHaveAttribute("aria-pressed", "false")
    })
  })
})
