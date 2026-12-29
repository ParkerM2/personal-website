import { Link } from "@tanstack/react-router"

import brain from "@/shared/data/brain.json"

const frame = "h-auto w-full border-[3px] border-fg"

export function BrainPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-10">
      <div className="max-w-2xl">
        <h1 className="scene-title">The Brain</h1>
        <p className="mt-5 text-xl leading-snug">{brain.intro}</p>
        <p className="mt-4 text-pretty leading-normal">{brain.why}</p>
      </div>
      <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {brain.parts.map((item) => (
          <div key={item.title}>
            <dt className="text-lg font-extrabold leading-tight">{item.title}</dt>
            <dd className="mt-1 leading-normal">{item.text}</dd>
          </div>
        ))}
      </dl>

      <section
        aria-labelledby="watch"
        className="mt-24"
      >
        <h2
          id="watch"
          className="scene-title"
        >
          Watch it work
        </h2>
        <p className="mt-5 max-w-2xl text-xl leading-snug">{brain.watchIntro}</p>
        <p className="mt-6">
          <Link
            to="/brain-demo"
            className="inline-block bg-fg px-6 py-3 text-xl font-extrabold leading-none text-bg-surface hover:bg-accent hover:text-on-accent"
          >
            Try it yourself
          </Link>
          <span className="mt-3 block text-fg-secondary">
            The same screens with two recorded sessions, and a short tour. Best on a computer.
          </span>
        </p>
        <div className="mt-12 flex flex-col gap-20">
          {brain.watch.map((screen) => (
            <Screen
              key={screen.title}
              screen={screen}
            />
          ))}
        </div>
        <Usage />
      </section>

      <section
        aria-labelledby="uses"
        className="mt-24"
      >
        <h2
          id="uses"
          className="scene-title"
        >
          What I use it for
        </h2>
        <p className="mt-4 max-w-2xl text-fg-secondary">
          Recorded with only this website&rsquo;s notes. My work notes are left out.
        </p>
        <div className="mt-12 flex flex-col gap-20">
          {brain.uses.map((use) => (
            <UseCase
              key={use.title}
              use={use}
            />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="results"
        className="mt-24"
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
        className="mt-24 grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12"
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
          src="/brain/ref.webp"
          alt="The reference for this website, open in Obsidian"
          width={1280}
          height={720}
          loading="lazy"
          className={frame}
        />
      </section>
    </div>
  )
}

function UseCase({ use }: { use: (typeof brain.uses)[number] }) {
  return (
    <article className="grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12">
      <div>
        <h3 className="text-2xl font-extrabold leading-tight">{use.title}</h3>
        <p className="mt-3 text-pretty leading-normal">{use.text}</p>
        <p className="mt-4 text-pretty font-extrabold leading-normal">{use.result}</p>
      </div>
      {use.video === undefined ? null : <Clip video={use.video} />}
      {use.terminal === undefined ? null : (
        <figure className="min-w-0">
          <pre
            tabIndex={0}
            className="overflow-x-auto border-[3px] border-fg bg-bg-surface p-4 font-mono text-sm leading-relaxed"
          >
            {use.terminal}
          </pre>
          <figcaption className="mt-2 text-fg-secondary">{use.note}</figcaption>
        </figure>
      )}
    </article>
  )
}

function Screen({ screen }: { screen: (typeof brain.watch)[number] }) {
  return (
    <article>
      <h3 className="text-2xl font-extrabold leading-tight">{screen.title}</h3>
      <p className="mt-3 max-w-3xl text-pretty leading-normal">{screen.text}</p>
      <figure className="mt-6">
        {screen.video === undefined ? null : <Clip video={screen.video} />}
        {screen.image === undefined ? null : (
          <img
            src={screen.image.src}
            alt={screen.image.alt}
            width={1440}
            height={810}
            loading="lazy"
            className={frame}
          />
        )}
        <figcaption className="mt-2 max-w-3xl text-fg-secondary">{screen.note}</figcaption>
      </figure>
    </article>
  )
}

function Clip({ video }: { video: { src: string; poster: string; label: string } }) {
  return (
    <video
      controls
      loop
      muted
      playsInline
      preload="none"
      poster={video.poster}
      width={1280}
      height={720}
      aria-label={video.label}
      className={frame}
    >
      <source
        src={video.src}
        type="video/mp4"
      />
    </video>
  )
}

/** One session's tokens by where they came from, longest bar first. */
function Usage() {
  const { title, text, rows, note } = brain.usage
  const most = Math.max(...rows.map((row) => row.tokens))
  return (
    <article className="mt-20 grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12">
      <div>
        <h3 className="text-2xl font-extrabold leading-tight">{title}</h3>
        <p className="mt-3 text-pretty leading-normal">{text}</p>
      </div>
      <div>
        <dl className="flex flex-col gap-3">
          {rows.map((row) => (
            <div key={row.label}>
              <div className="flex justify-between gap-4 font-bold leading-snug">
                <dt>{row.label}</dt>
                <dd className="tabular-nums">{row.tokens}k</dd>
              </div>
              <div
                aria-hidden="true"
                className="mt-1 h-4 min-w-[3px] bg-fg"
                style={{ width: `${(row.tokens / most) * 100}%` }}
              />
            </div>
          ))}
        </dl>
        <p className="mt-3 text-fg-secondary">{note}</p>
      </div>
    </article>
  )
}
