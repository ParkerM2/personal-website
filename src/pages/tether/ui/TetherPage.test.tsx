import { describe, expect, it } from "vitest"

import { render, screen, within } from "@/test/test-utils"
import tether from "@/shared/data/tether.json"

import { Checklist, QuoteExample } from "./examples"

describe("Tether's examples", () => {
  it("gives the customer the same total as the shop", () => {
    render(<QuoteExample quote={tether.quotes} />)
    const [staff, customer] = [tether.quotes.staffLabel, tether.quotes.customerLabel].map((name) =>
      within(screen.getByRole("table", { name })).getByRole("row", { name: /^Total/ }),
    )
    expect(staff.textContent).toBe(customer.textContent)
  })

  it("puts the job at its first open step and says who it waits on", () => {
    render(
      <Checklist
        label={tether.jobs.label}
        steps={tether.jobs.steps}
      />,
    )
    const current = screen.getAllByRole("listitem").filter((item) => item.ariaCurrent === "step")
    expect(current).toHaveLength(1)
    expect(current[0]).toHaveTextContent("Proof approvedWaiting on: customer")
  })
})
