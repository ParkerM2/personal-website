import { useEffect, useState } from "react"

import type { Box } from "./placeCallout"

/** Follows an element's place on the screen, frame by frame, as the demo draws, folds and scrolls. */
export function useTargetBox(selector: string): Box | null {
  const [box, setBox] = useState<Box | null>(null)

  useEffect(() => {
    let frame = 0
    let last = ""
    const look = () => {
      const rect = document.querySelector(`.brain-demo ${selector}`)?.getBoundingClientRect()
      const next = rect && rect.width > 0 ? rect : null
      const key = next ? [next.left, next.top, next.width, next.height].join() : ""
      if (key !== last) {
        last = key
        setBox(next && { left: next.left, top: next.top, width: next.width, height: next.height })
      }
      frame = requestAnimationFrame(look)
    }
    frame = requestAnimationFrame(look)
    return () => cancelAnimationFrame(frame)
  }, [selector])

  return box
}
