import { Link } from "@tanstack/react-router"

import { mediaUrl } from "@/shared/config/media"
import brain from "@/shared/data/brain.json"
import { FeatureViewer } from "@/widgets/feature-viewer"

export function BrainPage() {
  return (
    <div className="page">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <h1 className="scene-title">The Brain</h1>
          <p className="mt-4 max-w-3xl text-pretty text-xl leading-snug">{brain.intro}</p>
        </div>
        <p className="max-w-3xl text-pretty leading-normal">{brain.why}</p>
      </div>
      <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-6">
        {brain.parts.map((item) => (
          <div key={item.title}>
            <dt className="text-lg font-extrabold leading-tight">{item.title}</dt>
            <dd className="mt-1 leading-normal">{item.text}</dd>
          </div>
        ))}
      </dl>

      <section
        aria-labelledby="watch"
        className="mt-16"
      >
        <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
          <div>
            <h2
              id="watch"
              className="scene-title"
            >
              Watch it work
            </h2>
            <p className="mt-4 max-w-3xl text-xl leading-snug">{brain.watchIntro}</p>
          </div>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to="/brain-demo"
              className="inline-block bg-fg px-6 py-3 text-xl font-extrabold leading-none text-bg-surface hover:bg-accent hover:text-on-accent"
            >
              Try it yourself
            </Link>
            <span className="max-w-md text-fg-secondary">
              The same screens with two recorded sessions, and a short tour. Best on a computer.
            </span>
          </p>
        </div>
        <div className="mt-10">
          <FeatureViewer
            label="Screens and uses of the Brain"
            features={brain.features}
            folder="/brain"
            panels={{ usage: <Usage />, lookup: <Terminal /> }}
          />
        </div>
      </section>

      <section
        aria-labelledby="results"
        className="mt-20"
      >
        <h2
          id="results"
          className="scene-title"
        >
          What I measured
        </h2>
        <p className="mt-5 max-w-2xl text-xl leading-snug">{brain.resultsIntro}</p>
        <ul className="mt-10 grid gap-10 lg:grid-cols-3">
          {brain.results.map((result) => (
            <li key={result.title}>
              <h3 className="text-lg font-extrabold leading-tight">{result.title}</h3>
              <p className="mt-3 text-4xl font-extrabold leading-none tabular-nums">
                {result.before}
                <span aria-hidden="true"> → </span>
                <span className="sr-only"> to </span>
                {result.after}
              </p>
              <p className="mt-3 text-pretty leading-normal">{result.text}</p>
              <p className="mt-2 font-extrabold leading-normal">{result.verdict}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="obsidian"
        className="mt-20 grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12 3xl:grid-cols-[1fr_1fr_1fr]"
      >
        <div>
          <h2
            id="obsidian"
            className="scene-title"
          >
            It is only text
          </h2>
          <p className="mt-5 text-xl leading-snug">{brain.obsidian}</p>
          <p className="mt-5 leading-normal">{brain.next}</p>
          <p className="mt-8">
            <Link
              to="/"
              hash="contact"
              className="font-bold underline decoration-2 underline-offset-4 hover:text-accent"
            >
              Ask me about it
            </Link>
          </p>
        </div>
        <img
          src={mediaUrl("/brain/ref.webp")}
          alt="The reference for this website, open in Obsidian"
          width={1280}
          height={720}
          loading="lazy"
          className="h-auto w-full border-[3px] border-fg"
        />
      </section>
    </div>
  )
}

function Terminal() {
  return (
    <pre
      tabIndex={0}
      className="overflow-x-auto border-[3px] border-fg bg-bg-surface p-4 font-mono text-sm leading-relaxed"
    >
      {brain.terminal}
    </pre>
  )
}

/** One session's tokens by where they came from, longest bar first. */
function Usage() {
  const most = Math.max(...brain.usage.map((row) => row.tokens))
  return (
    <dl className="flex flex-col gap-3">
      {brain.usage.map((row) => (
        <div key={row.label}>
          <div className="flex justify-between gap-4 font-bold leading-snug">
            <dt>{row.label}</dt>
            <dd className="tabular-nums">{row.tokens}k</dd>
          </div>
          <div
            aria-hidden="true"
            className="mt-1 h-4 min-w-[3px] rounded-r-[4px] bg-accent"
            style={{ width: `${(row.tokens / most) * 100}%` }}
          />
        </div>
      ))}
    </dl>
  )
}
