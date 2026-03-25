import { Container, SectionLabel, Skeleton } from "@/shared/ui"
import { FilterBar } from "@/widgets/filter-bar"
import { DemoCard } from "@/widgets/demo-card"
import { useDemosPage } from "../model/useDemosPage"

export function DemosPage() {
  const { demos, filters, activeFilter, setActiveFilter, isLoading } =
    useDemosPage()

  return (
    <Container size="lg">
      <SectionLabel label="DEMOS" title="Interactive Demos" className="py-16" />
      <FilterBar
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      {isLoading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      ) : demos.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-lg font-semibold text-fg">No demos found</p>
          <p className="mt-2 text-fg-secondary">
            No demos match the selected filter.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((demo) => (
            <DemoCard
              key={demo.slug}
              title={demo.title}
              description={demo.description}
              category={demo.category}
              tags={demo.tags}
              slug={demo.slug}
              imageUrl={demo.imageUrl}
            />
          ))}
        </div>
      )}
    </Container>
  )
}
