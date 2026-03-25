import { Grid } from "@/shared/ui"
import statsData from "@/shared/data/stats.json"

export function StatsSection() {
  return (
    <section className="py-16">
      <Grid cols={4} gap="md">
        {statsData.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-mono text-3xl font-bold text-accent">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-fg-secondary">{stat.label}</p>
          </div>
        ))}
      </Grid>
    </section>
  )
}
