import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener("change", onChange)
  return () => {
    media.removeEventListener("change", onChange)
  }
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/** Assume reduced motion until the browser says otherwise, so nothing autoplays by mistake. */
function getServerSnapshot() {
  return true
}

/** True when the visitor asked their system for less motion. Follows changes live. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
