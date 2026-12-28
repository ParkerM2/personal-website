import type { Stop } from "../model/tour"
import { useTargetBox } from "../model/useTargetBox"

/** The "?" on a part of the demo that brings its explanation back. */
export function Marker({ stop, onOpen }: { stop: Stop; onOpen: () => void }) {
  const box = useTargetBox(stop.target)
  if (box === null) return null
  return (
    <button
      type="button"
      aria-label={`What is this? ${stop.title}`}
      onClick={onOpen}
      className="fixed z-30 grid size-7 place-items-center rounded-full bg-[#e0144c] text-base font-extrabold leading-none text-white hover:bg-[#a80f38]"
      style={{ left: box.left + box.width - 34 - (stop.markerInset ?? 0), top: box.top + 7 }}
    >
      ?
    </button>
  )
}
