import { useSyncExternalStore } from "react"

const WIDE = "(min-width: 768px) and (prefers-reduced-motion: no-preference)"

const savesData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true

function subscribe(onChange: () => void) {
  const media = window.matchMedia(WIDE)
  media.addEventListener("change", onChange)
  return () => {
    media.removeEventListener("change", onChange)
  }
}

/** True when a muted video may start alone: a wide screen, and no wish for less motion or data. */
export function usePlaysByItself() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches && !savesData(),
    () => false,
  )
}
