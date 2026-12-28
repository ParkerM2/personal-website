import { Link } from "@tanstack/react-router"

import syrnia from "@/shared/data/syrnia-client.json"

import { PaneRow } from "./PaneRow"
import { TourVideo } from "./TourVideo"

export function SyrniaPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-10">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <h1 className="scene-title">Syrnia Client</h1>
          <p className="mt-5 text-pretty text-xl leading-snug">{syrnia.tagline}</p>
        </div>
        <div>
          <p className="text-pretty leading-normal">{syrnia.description}</p>
          <p className="mt-3 font-bold leading-normal">{syrnia.tech}</p>
        </div>
      </div>
      <TourVideo video={syrnia.video} />
      <p className="mt-3 max-w-3xl text-pretty text-fg-secondary">{syrnia.dataNote}</p>

      <nav
        aria-label="Panes"
        className="mt-10"
      >
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {syrnia.panes.map((pane) => (
            <li key={pane.id}>
              <a
                href={`#${pane.id}`}
                className="inline-block py-1 font-bold underline decoration-2 underline-offset-4 hover:text-accent"
              >
                {pane.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-16 flex flex-col gap-20">
        {syrnia.panes.map((pane) => (
          <PaneRow
            key={pane.id}
            pane={pane}
          />
        ))}
      </div>

      <dl className="mt-24 grid gap-x-10 gap-y-6 sm:grid-cols-3">
        {syrnia.principles.map((item) => (
          <div key={item.title}>
            <dt className="text-lg font-extrabold leading-tight">{item.title}</dt>
            <dd className="mt-1 text-pretty leading-normal">{item.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10">
        <Link
          to="/"
          hash="contact"
          className="font-bold underline decoration-2 underline-offset-4 hover:text-accent"
        >
          Ask to test it
        </Link>
      </p>
      <p className="mt-6 text-fg-secondary">{syrnia.disclaimer}</p>
    </div>
  )
}
