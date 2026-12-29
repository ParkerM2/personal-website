import { describe, expect, it } from "vitest"

import activity from "@/shared/data/activity.json"

/** The figures come from private accounts, so nothing but these totals may reach the site. */
describe("the public activity figures", () => {
  it("holds only the named totals", () => {
    expect(Object.keys(activity).sort()).toEqual(
      ["ai", "asOf", "contributions", "days", "merged", "reviews", "years"].sort(),
    )
    expect(Object.keys(activity.ai).sort()).toEqual(["activeDays", "sessions", "since", "through"])
    expect(Object.keys(activity.days).sort()).toEqual(["active", "shades", "year"])
    for (const year of activity.years) {
      expect(Object.keys(year).sort()).toEqual(["contributions", "merged", "year"])
    }
    expect(activity.days.shades).toMatch(/^[0-4]+$/)
  })

  it("names no repository or account", () => {
    expect(JSON.stringify(activity)).not.toMatch(/\/|Parker|Griffin|Estate/i)
  })
})
