import { describe, expect, it } from "vitest"

import projectDetails from "@/shared/data/project-details.json"
import projects from "@/shared/data/projects.json"

import { PROJECT_FILTERS } from "./useProjectsPage"

describe("projects data", () => {
  it("has at least one project behind every filter", () => {
    for (const filter of PROJECT_FILTERS.slice(1)) {
      expect(projects.some((project) => project.tags.includes(filter))).toBe(true)
    }
  })

  it("has a detail page's data for every listed project", () => {
    expect(projectDetails.map((p) => p.slug)).toEqual(projects.map((p) => p.slug))
  })
})
