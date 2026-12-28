import { useEffect, useRef, useState } from "react"

import type { Demo, DemoData, DemoScreen, DemoTheme } from "../vendor/brain-graph.js"
import dataUrl from "../vendor/demo.json?url"
import "../vendor/brain-graph.css"
import "./base.css"

interface DemoStageProps {
  screen: DemoScreen
  theme: DemoTheme
  onScreen: (screen: DemoScreen) => void
  onReady: (demo: Demo | null) => void
}

/** Holds Brain Graph's own screens. They draw themselves; React only hands them the host element. */
export function DemoStage({ screen, theme, onScreen, onReady }: DemoStageProps) {
  const host = useRef<HTMLDivElement>(null)
  const demo = useRef<Demo | null>(null)
  const latest = useRef({ screen, theme, onScreen, onReady })
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    latest.current = { screen, theme, onScreen, onReady }
  })

  useEffect(() => {
    if (host.current === null) return
    // Its own element, so that a mount that was given up never draws over the next one.
    const place = document.createElement("div")
    place.style.height = "100%"
    host.current.append(place)
    let over = false
    const start = async () => {
      const [{ mountDemo }, response] = await Promise.all([
        import("../vendor/brain-graph.js"),
        fetch(dataUrl),
      ])
      const data = (await response.json()) as DemoData
      if (over) return
      const made = await mountDemo(place, {
        data,
        theme: latest.current.theme,
        screen: latest.current.screen,
        onScreen: (next) => latest.current.onScreen(next),
      })
      if (over) {
        made.destroy()
        return
      }
      demo.current = made
      latest.current.onReady(made)
    }
    start().catch((error: unknown) => {
      console.error("The demo could not start", error)
      if (!over) setFailed(true)
    })
    return () => {
      over = true
      demo.current?.destroy()
      demo.current = null
      latest.current.onReady(null)
      place.remove()
    }
  }, [])

  useEffect(() => demo.current?.show(screen), [screen])
  useEffect(() => demo.current?.theme(theme), [theme])

  return (
    <div
      ref={host}
      // Set here and not taken from <html>, whose class changes after the demo has read its colours.
      data-theme={theme}
      className="brain-demo h-full"
    >
      {failed ? (
        <p
          role="alert"
          className="p-6"
        >
          The demo could not start in this browser. The videos on the Brain page show the same
          screens.
        </p>
      ) : null}
    </div>
  )
}
