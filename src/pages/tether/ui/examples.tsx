import { cn } from "@/lib/utils"
import type tether from "@/shared/data/tether.json"

const caption = "mb-3 text-fg-secondary"
const panel = "border-[3px] border-fg bg-bg-surface"

const money = (cents: number) => `$${(cents / 100).toFixed(2)}`
const total = (rows: { cents: number }[]) => rows.reduce((sum, row) => sum + row.cents, 0)

type Quote = (typeof tether)["quotes"]

/** One quote twice: the shop's lines, and the grouped totals the customer gets. */
export function QuoteExample({ quote }: { quote: Quote }) {
  return (
    <div className="flex flex-col gap-6">
      <PriceTable
        label={quote.staffLabel}
        rows={quote.lines}
      />
      <PriceTable
        label={quote.customerLabel}
        rows={quote.groups}
      />
    </div>
  )
}

interface PriceRow {
  name: string
  detail?: string
  cents: number
}

function PriceTable({ label, rows }: { label: string; rows: PriceRow[] }) {
  return (
    <table className="w-full border-collapse">
      <caption className={cn(caption, "text-left")}>{label}</caption>
      <tbody className={panel}>
        {rows.map((row) => (
          <tr
            key={row.name}
            className="border-b border-fg/25"
          >
            <th
              scope="row"
              className="px-4 py-2.5 text-left font-bold leading-snug"
            >
              {row.name}
              {row.detail === undefined ? null : (
                <span className="block font-normal text-fg-secondary">{row.detail}</span>
              )}
            </th>
            <td className="px-4 py-2.5 text-right tabular-nums">{money(row.cents)}</td>
          </tr>
        ))}
        <tr className="font-extrabold">
          <th
            scope="row"
            className="px-4 py-2.5 text-left"
          >
            Total
          </th>
          <td className="px-4 py-2.5 text-right tabular-nums">{money(total(rows))}</td>
        </tr>
      </tbody>
    </table>
  )
}

interface Step {
  name: string
  owner: string
  isDone: boolean
}

/** A job's checklist. The first step that isn't done is where the job is. */
export function Checklist({ label, steps }: { label: string; steps: Step[] }) {
  const current = steps.find((step) => !step.isDone)
  return (
    <figure>
      <figcaption className={caption}>{label}</figcaption>
      <ol className={panel}>
        {steps.map((step) => {
          const isCurrent = step === current
          return (
            <li
              key={step.name}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "flex items-center gap-3 border-b border-fg/25 px-4 py-2.5 leading-snug last:border-b-0",
                isCurrent && "bg-fg font-extrabold text-bg-surface",
              )}
            >
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 place-items-center border-2 border-current text-sm font-extrabold leading-none"
              >
                {step.isDone ? "✓" : ""}
              </span>
              <span className="min-w-0 flex-1">
                {step.name}
                {step.isDone ? <span className="sr-only">, done</span> : null}
              </span>
              <span className={cn("text-right", !isCurrent && "text-fg-secondary")}>
                {isCurrent ? `Waiting on: ${step.owner.toLowerCase()}` : step.owner}
              </span>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}

interface Lane {
  name: string
  jobs: { title: string; note: string; isLate?: boolean }[]
}

export function Board({ label, lanes }: { label: string; lanes: Lane[] }) {
  return (
    <figure>
      <figcaption className={caption}>{label}</figcaption>
      <div className="grid gap-4 sm:grid-cols-2">
        {lanes.map((lane) => (
          <div
            key={lane.name}
            className={cn(panel, "p-4")}
          >
            <p className="font-extrabold">{lane.name}</p>
            <ul className="mt-2 flex flex-col gap-3">
              {lane.jobs.map((job) => (
                <li
                  key={job.title}
                  className="leading-snug"
                >
                  <span className="block font-bold">{job.title}</span>
                  <span
                    className={job.isLate === true ? "font-bold text-accent" : "text-fg-secondary"}
                  >
                    {job.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  )
}

/** Short lists side by side, each under its own heading. */
export function Lists({
  label,
  lists,
}: {
  label: string
  lists: { label: string; items: string[] }[]
}) {
  return (
    <figure>
      <figcaption className={caption}>{label}</figcaption>
      <dl className={cn(panel, "grid sm:grid-cols-3")}>
        {lists.map((list) => (
          <div
            key={list.label}
            className="border-b border-fg/25 p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
          >
            <dt className="font-extrabold">{list.label}</dt>
            {list.items.map((item) => (
              <dd
                key={item}
                className="mt-2 leading-snug"
              >
                {item}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </figure>
  )
}
