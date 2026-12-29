import { Link } from "@tanstack/react-router"

import estateSpace from "@/shared/data/estatespace.json"
import { FeatureViewer } from "@/widgets/feature-viewer"

const paths = Object.fromEntries(
  estateSpace.features.map(({ id, path }) => [
    id,
    <Path
      key={id}
      label={path.label}
      steps={path.steps}
    />,
  ]),
)

export function EstateSpacePage() {
  return (
    <div className="page">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <h1 className="scene-title">My work at EstateSpace</h1>
          <p className="mt-4 max-w-3xl text-pretty text-xl leading-snug">{estateSpace.intro}</p>
        </div>
        <p className="text-fg-secondary">{estateSpace.note}</p>
      </div>
      <div className="mt-10">
        <FeatureViewer
          label="Work at EstateSpace"
          features={estateSpace.features}
          panels={paths}
        />
      </div>
      <p className="mt-16 flex flex-wrap gap-x-6 gap-y-2">
        <Link
          to="/resume"
          className="text-link"
        >
          Job history
        </Link>
        <Link
          to="/"
          hash="contact"
          className="text-link"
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
    <figure className="max-w-2xl">
      <figcaption className="text-fg-secondary">{label}</figcaption>
      <ol className="mt-3">
        {steps.map((step) => (
          <li
            key={step}
            className="group"
          >
            <span className="block border-[3px] border-fg bg-bg-surface px-4 py-3 text-lg font-bold leading-snug">
              {step}
            </span>
            <span
              aria-hidden="true"
              className="ml-6 block h-6 w-[3px] bg-fg group-last:hidden"
            />
          </li>
        ))}
      </ol>
    </figure>
  )
}
