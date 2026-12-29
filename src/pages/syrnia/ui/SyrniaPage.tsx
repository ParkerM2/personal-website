import { Link } from "@tanstack/react-router"

import syrnia from "@/shared/data/syrnia-client.json"
import { FeatureViewer } from "@/widgets/feature-viewer"

export function SyrniaPage() {
  return (
    <div className="page">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-2">
        <div>
          <h1 className="scene-title">Syrnia Client</h1>
          <p className="mt-4 max-w-3xl text-pretty text-xl leading-snug">{syrnia.tagline}</p>
        </div>
        <div className="max-w-3xl">
          <p className="text-pretty leading-normal">{syrnia.description}</p>
          <p className="mt-3 font-bold leading-normal">{syrnia.tech}</p>
        </div>
      </div>

      <div className="mt-10">
        <FeatureViewer
          label="Parts of Syrnia Client"
          features={syrnia.features}
          folder="/syrnia"
        />
      </div>

      <dl className="mt-16 grid gap-x-10 gap-y-6 sm:grid-cols-3">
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
          className="text-link"
        >
          Ask to test it
        </Link>
      </p>
      <p className="mt-6 max-w-4xl text-pretty text-fg-secondary">
        {syrnia.dataNote} {syrnia.disclaimer}
      </p>
    </div>
  )
}
