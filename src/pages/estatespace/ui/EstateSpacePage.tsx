import { Link } from "@tanstack/react-router"

import estateSpace from "@/shared/data/estatespace.json"

export function EstateSpacePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-10">
      <div className="max-w-2xl">
        <h1 className="scene-title">My work at EstateSpace</h1>
        <p className="mt-5 text-xl leading-snug">{estateSpace.intro}</p>
        <p className="mt-4 text-fg-secondary">{estateSpace.note}</p>
      </div>
      <div className="mt-16 flex flex-col gap-16">
        {estateSpace.work.map((item) => (
          <article
            key={item.title}
            className="grid items-start gap-6 lg:grid-cols-2 lg:gap-12"
          >
            <div>
              <h2 className="text-3xl font-extrabold leading-tight">{item.title}</h2>
              {item.text.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-pretty leading-normal"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <Path
              label={item.path.label}
              steps={item.path.steps}
            />
          </article>
        ))}
      </div>
      <p className="mt-20">
        <Link
          to="/"
          hash="contact"
          className="font-bold underline decoration-2 underline-offset-4 hover:text-accent"
        >
          Ask me about any of it
        </Link>
      </p>
    </div>
  )
}

/** The steps something goes through, joined by a line. */
function Path({ label, steps }: { label: string; steps: string[] }) {
  return (
    <figure>
      <figcaption className="text-fg-secondary">{label}</figcaption>
      <ol className="mt-3">
        {steps.map((step) => (
          <li
            key={step}
            className="group"
          >
            <span className="block border-[3px] border-fg bg-bg-surface px-4 py-2.5 font-bold leading-snug">
              {step}
            </span>
            <span
              aria-hidden="true"
              className="ml-6 block h-4 w-[3px] bg-fg group-last:hidden"
            />
          </li>
        ))}
      </ol>
    </figure>
  )
}
