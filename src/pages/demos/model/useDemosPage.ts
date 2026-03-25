import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { demoQueryOptions } from "@/entities/demo"

const DEMO_FILTERS = [
  "All",
  "AI/ML",
  "Developer Tools",
  "UI Components",
  "Data Visualization",
]

export function useDemosPage() {
  const [activeFilter, setActiveFilter] = useState("All")
  const { data: allDemos, isLoading } = useQuery(demoQueryOptions.all())

  const demos =
    activeFilter === "All"
      ? (allDemos ?? [])
      : (allDemos ?? []).filter((d) => d.category === activeFilter)

  return {
    demos,
    allDemos: allDemos ?? [],
    filters: DEMO_FILTERS,
    activeFilter,
    setActiveFilter,
    isLoading,
  }
}
