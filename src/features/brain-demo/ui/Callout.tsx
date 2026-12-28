import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { ReactNode } from "react"

import { placeCallout } from "../model/placeCallout"
import type { Stop } from "../model/tour"
import { useTargetBox } from "../model/useTargetBox"

interface CalloutProps {
  stop: Stop
  onClose: () => void
  /** The buttons under the text. */
  children: ReactNode
}

/** Dims all but one part of the demo and explains it. The page under it can still be used. */
export function Callout({ stop, onClose, children }: CalloutProps) {
  const box = useTargetBox(stop.target)
  const card = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<{ left: number; top: number } | null>(null)

  useLayoutEffect(() => {
    if (box === null || card.current === null) return
    const { offsetWidth: width, offsetHeight: height } = card.current

    setPlace(placeCallout(box, { width, height }, { width: innerWidth, height: innerHeight }))
  }, [box, stop])

  useEffect(() => card.current?.focus({ preventScroll: true }), [stop])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <>
      {box === null ? null : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-40 border-[3px] border-[#e0144c] shadow-[0_0_0_200vmax_rgb(22_15_41/0.55)]"
          style={box}
        />
      )}
      <div
        ref={card}
        role="dialog"
        aria-labelledby="callout-title"
        aria-describedby="callout-text"
        tabIndex={-1}
        className="fixed z-50 w-[22rem] border-[3px] border-fg bg-bg-surface p-5 text-fg shadow-[6px_6px_0_#160f29] outline-none"
        style={place ?? { left: 0, top: 0, opacity: 0 }}
      >
        <h2
          id="callout-title"
          className="text-xl font-extrabold leading-tight"
        >
          {stop.title}
        </h2>
        <p
          id="callout-text"
          className="mt-2 text-pretty leading-snug"
        >
          {stop.text}
        </p>
        <div className="mt-4 flex items-center gap-3">{children}</div>
      </div>
    </>
  )
}
