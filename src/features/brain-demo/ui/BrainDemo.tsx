import { useCallback, useRef, useState } from "react"
import { useTheme } from "next-themes"

import type { Stop } from "../model/tour"
import { screens, stops } from "../model/tour"
import type { Demo, DemoScreen } from "../vendor/brain-graph.js"
import { Callout } from "./Callout"
import { DemoStage } from "./DemoStage"
import { Marker } from "./Marker"

/** What is being explained: a stop of the tour, by its place in it, or one part the visitor asked about. */
type Open = { kind: "tour"; at: number } | { kind: "part"; stop: Stop } | null

const solid = "bg-fg px-4 py-1.5 font-bold text-bg-surface hover:bg-accent hover:text-on-accent"
const plain = "px-2 py-1.5 font-bold underline decoration-2 underline-offset-4 hover:text-accent"

export function BrainDemo() {
  const { resolvedTheme } = useTheme()
  const [screen, setScreen] = useState<DemoScreen>("replay")
  const [demo, setDemo] = useState<Demo | null>(null)
  const [open, setOpen] = useState<Open>(null)
  const tourButton = useRef<HTMLButtonElement>(null)

  const goTo = (on: Demo, at: number) => {
    const stop = stops[at]
    on.show(stop.screen)
    setScreen(stop.screen)
    setOpen({ kind: "tour", at })
    void stop.prepare?.(on, matchMedia("(prefers-reduced-motion: reduce)").matches)
  }

  const close = useCallback(() => {
    setOpen(null)
    tourButton.current?.focus()
  }, [])

  const onReady = (ready: Demo | null) => {
    setDemo(ready)
    if (ready === null) setOpen(null)
    else goTo(ready, 0)
  }

  const choose = (next: DemoScreen) => {
    setOpen(null)
    setScreen(next)
  }

  const stop = open?.kind === "tour" ? stops[open.at] : open?.stop

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div
          role="group"
          aria-label="Screens"
          className="flex border-[3px] border-b-0 border-fg"
        >
          {screens.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={screen === id}
              onClick={() => choose(id)}
              className="px-5 py-2 text-lg font-extrabold leading-none hover:bg-bg-elevated aria-pressed:bg-fg aria-pressed:text-bg-surface"
            >
              {name}
            </button>
          ))}
        </div>
        <button
          ref={tourButton}
          type="button"
          disabled={demo === null}
          onClick={() => demo && goTo(demo, 0)}
          className={`${plain} disabled:opacity-60`}
        >
          {demo === null ? "Loading…" : "Take the tour"}
        </button>
      </div>
      <div className="min-h-0 flex-1 border-[3px] border-fg">
        <DemoStage
          screen={screen}
          theme={resolvedTheme === "dark" ? "dark" : "light"}
          onScreen={setScreen}
          onReady={onReady}
        />
      </div>

      {demo === null || open !== null
        ? null
        : stops
            .filter((part) => part.screen === screen)
            .map((part) => (
              <Marker
                key={part.id}
                stop={part}
                onOpen={() => setOpen({ kind: "part", stop: part })}
              />
            ))}

      {demo === null || open === null || stop === undefined ? null : (
        <Callout
          stop={stop}
          onClose={close}
        >
          {open.kind === "part" ? (
            <button
              type="button"
              onClick={close}
              className={solid}
            >
              Got it
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => (open.at + 1 < stops.length ? goTo(demo, open.at + 1) : close())}
                className={solid}
              >
                {open.at + 1 < stops.length ? "Next" : "Look around"}
              </button>
              {open.at === 0 ? null : (
                <button
                  type="button"
                  onClick={() => goTo(demo, open.at - 1)}
                  className={plain}
                >
                  Back
                </button>
              )}
              {open.at + 1 < stops.length ? (
                <button
                  type="button"
                  onClick={close}
                  className={plain}
                >
                  Skip
                </button>
              ) : null}
              <span className="ml-auto tabular-nums text-fg-secondary">
                {open.at + 1} of {stops.length}
              </span>
            </>
          )}
        </Callout>
      )}
    </div>
  )
}
