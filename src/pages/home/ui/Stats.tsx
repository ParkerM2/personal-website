import activity from "@/shared/data/activity.json"

const count = new Intl.NumberFormat("en-US")
const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" })
const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  timeZone: "UTC",
})
const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })

const FIGURES = [
  { value: activity.contributions, label: "GitHub contributions since 2020" },
  { value: activity.merged, label: "pull requests merged" },
  { value: activity.reviews, label: "code reviews" },
  { value: activity.ai.sessions, label: "Claude Code sessions this year" },
]

/** Activity from both GitHub accounts, as totals only. Built by a script in the Brain. */
export function Stats() {
  return (
    <section aria-labelledby="stats">
      <h2
        id="stats"
        className="sr-only"
      >
        My work in numbers
      </h2>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-5 xl:grid-cols-4">
        {FIGURES.map(({ value, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse justify-end"
          >
            <dt className="mt-1 leading-tight text-fg-secondary">{label}</dt>
            <dd className="text-4xl font-extrabold leading-none tabular-nums sm:text-5xl">
              {count.format(value)}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 grid gap-x-10 gap-y-8 xl:grid-cols-[1fr_2fr]">
        <Years />
        <Days />
      </div>
      <p className="mt-4 text-sm leading-snug text-fg-secondary">
        Work and personal, up to {longDate.format(new Date(activity.asOf))}. {activity.days.year}{" "}
        includes work done by AI agents.
      </p>
    </section>
  )
}

function Years() {
  const most = Math.max(...activity.years.map((year) => year.merged))
  return (
    <figure>
      <figcaption className="font-extrabold leading-tight">Pull requests merged by year</figcaption>
      <dl className="mt-3 flex flex-col gap-0.5">
        {activity.years.map(({ year, merged }) => (
          <div
            key={year}
            className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-center leading-tight tabular-nums"
          >
            <dt className="text-fg-secondary">{year}</dt>
            <dd className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-3 rounded-r-[4px] bg-accent"
                style={{ width: `${String((merged / most) * 82)}%` }}
              />
              {merged}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

const CELL = 12
const OPACITY = [0, 0.3, 0.5, 0.75, 1]
const LEVELS = ["Nothing", "A quiet day", "A normal day", "A busy day", "One of the busiest days"]

/** The year so far, a square a day. A day's shade is its rank among the year's active days. */
function Days() {
  const { year, active, shades } = activity.days
  const offset = new Date(Date.UTC(year, 0, 1)).getUTCDay()
  const months = Array.from({ length: 12 }, (_, month) => {
    const first = Date.UTC(year, month, 1)
    const slot = (first - Date.UTC(year, 0, 1)) / 86_400_000 + offset
    return { x: Math.floor(slot / 7) * CELL, name: monthName.format(first) }
  })

  return (
    <figure className="min-w-0">
      <figcaption className="font-extrabold leading-tight">
        {active} active days in {year}
      </figcaption>
      <svg
        viewBox={`0 0 ${String(53 * CELL)} ${String(16 + 7 * CELL)}`}
        role="img"
        aria-label={`Activity for each day of ${String(year)}: ${String(active)} days had some`}
        className="mt-3 h-auto w-full max-w-5xl"
      >
        {months.map(({ x, name }) => (
          <text
            key={name}
            x={x}
            y={9}
            fontSize={10}
            className="fill-fg-secondary"
          >
            {name}
          </text>
        ))}
        {[...shades].map((shade, i) => {
          const slot = i + offset
          const level = Number(shade)
          return (
            <rect
              key={slot}
              x={Math.floor(slot / 7) * CELL}
              y={16 + (slot % 7) * CELL}
              width={CELL - 2}
              height={CELL - 2}
              rx={2}
              className={level === 0 ? "fill-bg-elevated" : "fill-accent"}
              fillOpacity={level === 0 ? 1 : OPACITY[level]}
            >
              <title>{`${shortDate.format(Date.UTC(year, 0, 1 + i))}: ${LEVELS[level]}`}</title>
            </rect>
          )
        })}
      </svg>
    </figure>
  )
}
