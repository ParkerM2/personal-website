import { type ReactNode, useId } from "react"

interface Feature {
  title: string
  text: string
  points: string[]
  use: string
}

/** One part of Tether: what it does, beside an example. The app's own pictures go in the same place. */
export function FeatureRow({ feature, children }: { feature: Feature; children: ReactNode }) {
  const titleId = useId()
  return (
    <section
      aria-labelledby={titleId}
      className="grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12"
    >
      <div>
        <h2
          id={titleId}
          className="text-3xl font-extrabold leading-tight"
        >
          {feature.title}
        </h2>
        <p className="mt-2 text-pretty text-xl leading-snug">{feature.text}</p>
        <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 marker:text-accent">
          {feature.points.map((point) => (
            <li
              key={point}
              className="text-pretty leading-normal"
            >
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-pretty font-extrabold leading-normal">{feature.use}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
