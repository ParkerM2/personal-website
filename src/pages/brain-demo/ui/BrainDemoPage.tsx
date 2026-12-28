import { useSyncExternalStore } from "react"
import { Link } from "@tanstack/react-router"

import { BrainDemo } from "@/features/brain-demo"

/** The screens are dense: on anything smaller the videos show them better. */
const WIDE = "(min-width: 1200px) and (min-height: 620px)"

const watchWidth = (onChange: () => void) => {
  const query = matchMedia(WIDE)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

const link = "font-bold underline decoration-2 underline-offset-4 hover:text-accent"

export function BrainDemoPage() {
  const wide = useSyncExternalStore(watchWidth, () => matchMedia(WIDE).matches)

  if (!wide)
    return (
      <div className="mx-auto max-w-2xl px-5 pb-24 pt-24 sm:px-10">
        <h1 className="scene-title">Try the Brain</h1>
        <p className="mt-5 text-xl leading-snug">
          This one needs a bigger screen. Open it on a computer, or watch the short videos of the
          same screens.
        </p>
        <p className="mt-6">
          <Link
            to="/brain"
            hash="watch"
            className={link}
          >
            Watch the videos
          </Link>
        </p>
      </div>
    )

  return (
    <div className="flex h-svh flex-col px-6 pb-6 pt-20">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6">
        <h1 className="text-3xl font-extrabold leading-none tracking-tight">Try the Brain</h1>
        <p>
          Two real sessions from my Syrnia project. Recorded, not live. Built on{" "}
          <a
            href="/licenses/brain-graph.txt"
            className={link}
          >
            Advanced Graph View
          </a>
          .{" "}
          <Link
            to="/brain"
            className={link}
          >
            About the Brain
          </Link>
        </p>
      </div>
      <BrainDemo />
    </div>
  )
}
