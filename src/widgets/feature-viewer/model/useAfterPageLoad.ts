import { useEffect, useState } from "react"

/** Becomes true once the page has finished loading, so heavy media never competes with first paint. */
export function useAfterPageLoad() {
  const [loaded, setLoaded] = useState(
    () => typeof document !== "undefined" && document.readyState === "complete",
  )

  useEffect(() => {
    if (loaded) return
    const onLoad = () => {
      setLoaded(true)
    }
    window.addEventListener("load", onLoad, { once: true })
    return () => {
      window.removeEventListener("load", onLoad)
    }
  }, [loaded])

  return loaded
}
