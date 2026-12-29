import type { RefObject } from "react"
import { useEffect, useRef } from "react"

import { Flock } from "../model/flock"

/** Draws the scenes marked inside `root`; see `Flock` for the marks. Decoration only. */
export function Swarm({ root }: { root: RefObject<HTMLElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (canvas.current === null || root.current === null) return
    const flock = new Flock(canvas.current, root.current)
    return () => {
      flock.destroy()
    }
  }, [root])

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  )
}
