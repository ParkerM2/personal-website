import { Link } from "@tanstack/react-router"

import tether from "@/shared/data/tether.json"
import { FeatureViewer } from "@/widgets/feature-viewer"

export function TetherPage() {
  return (
    <div className="page">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <h1 className="scene-title">Tether</h1>
          <p className="mt-4 max-w-3xl text-pretty text-xl leading-snug">{tether.intro}</p>
        </div>
        <div className="max-w-3xl">
          <p className="text-pretty leading-normal">{tether.description}</p>
          <p className="mt-3 font-bold leading-normal">{tether.tech}</p>
        </div>
      </div>
      <p className="mt-5 text-pretty leading-normal text-fg-secondary">
        {tether.status} {tether.exampleNote}
      </p>

      <div className="mt-10">
        <FeatureViewer
          label="Parts of Tether"
          features={tether.features}
          folder="/tether"
        />
      </div>

      <div className="mt-20 grid gap-x-12 gap-y-14 xl:grid-cols-[3fr_1fr]">
        <section aria-labelledby="built">
          <h2
            id="built"
            className="text-3xl font-extrabold leading-tight"
          >
            {tether.built.title}
          </h2>
          <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 3xl:grid-cols-4">
            {tether.built.parts.map((part) => (
              <div key={part.title}>
                <dt className="text-lg font-extrabold leading-tight">{part.title}</dt>
                <dd className="mt-1 text-pretty leading-normal">{part.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="next">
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
      </div>
      <p className="mt-12">
        <Link
          to="/"
          hash="contact"
          className="text-link"
        >
          Ask me about it
        </Link>
      </p>
    </div>
  )
}
