import { Link } from "@tanstack/react-router"

import tether from "@/shared/data/tether.json"

import { Board, Checklist, Lists, QuoteExample } from "./examples"
import { FeatureRow } from "./FeatureRow"
import { MorningMessage } from "./MorningMessage"

export function TetherPage() {
  const { quotes, jobs, board, repeats, offline } = tether
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-10">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <h1 className="scene-title">Tether</h1>
          <p className="mt-5 text-pretty text-xl leading-snug">{tether.intro}</p>
        </div>
        <div>
          <p className="text-pretty leading-normal">{tether.description}</p>
          <p className="mt-3 font-bold leading-normal">{tether.tech}</p>
        </div>
      </div>
      <p className="mt-8 max-w-3xl text-pretty leading-normal">{tether.status}</p>

      <MorningMessage message={tether.message} />
      <p className="mt-3 text-fg-secondary">{tether.exampleNote}</p>

      <div className="mt-24 flex flex-col gap-24">
        <FeatureRow feature={quotes}>
          <QuoteExample quote={quotes} />
        </FeatureRow>
        <FeatureRow feature={jobs}>
          <Checklist
            label={jobs.label}
            steps={jobs.steps}
          />
        </FeatureRow>
        <FeatureRow feature={board}>
          <Board
            label={board.label}
            lanes={board.lanes}
          />
        </FeatureRow>
        <FeatureRow feature={repeats}>
          <Lists
            label="What a repeat order brings with it"
            lists={repeats.carries}
          />
        </FeatureRow>
        <FeatureRow feature={offline}>
          <Lists
            label={offline.label}
            lists={offline.modes}
          />
        </FeatureRow>
      </div>

      <section
        aria-labelledby="built"
        className="mt-24"
      >
        <h2
          id="built"
          className="scene-title"
        >
          {tether.built.title}
        </h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {tether.built.parts.map((part) => (
            <div key={part.title}>
              <dt className="text-lg font-extrabold leading-tight">{part.title}</dt>
              <dd className="mt-1 text-pretty leading-normal">{part.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="next"
        className="mt-20"
      >
        <h2
          id="next"
          className="text-3xl font-extrabold leading-tight"
        >
          {tether.next.title}
        </h2>
        <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 marker:text-accent">
          {tether.next.items.map((item) => (
            <li
              key={item}
              className="text-pretty leading-normal"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-12">
        <Link
          to="/"
          hash="contact"
          className="font-bold underline decoration-2 underline-offset-4 hover:text-accent"
        >
          Ask me about it
        </Link>
      </p>
    </div>
  )
}
