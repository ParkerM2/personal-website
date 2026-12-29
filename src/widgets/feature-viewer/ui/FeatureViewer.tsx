import type { KeyboardEvent, ReactNode } from "react"
import { useEffect, useId, useRef } from "react"
import { useLocation, useNavigate } from "@tanstack/react-router"

import { cn } from "@/lib/utils"

import type { Feature } from "../model/types"
import { Gallery } from "./Gallery"

interface FeatureViewerProps {
  /** Names the list for screen readers. */
  label: string
  features: Feature[]
  /** Where the media is, such as `/tether`. */
  folder?: string
  /** What to show for a feature with no media, by the feature's id. */
  panels?: Record<string, ReactNode>
}

/**
 * Every feature of a project in one place: the list on the left, then what the picked one does, then
 * its videos and pictures. The address keeps the pick, so `/tether#quotes` opens it.
 */
export function FeatureViewer({ label, features, folder = "", panels = {} }: FeatureViewerProps) {
  const baseId = useId()
  const viewer = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const chosen = useRef(false)
  const hash = useLocation({ select: (location) => location.hash })
  const navigate = useNavigate()
  const picked = features.find((feature) => feature.id === hash)
  const current = picked ?? features[0]
  const at = features.indexOf(current)

  // Once the visitor is choosing, the viewer gets the screen, so its video is seen without scrolling.
  useEffect(() => {
    if (!chosen.current || !viewer.current) return
    if (viewer.current.getBoundingClientRect().bottom > window.innerHeight) {
      viewer.current.scrollIntoView({ block: "start" })
    }
  }, [current.id])

  const pick = (index: number) => {
    const next = (index + features.length) % features.length
    const tab = list.current?.children[next] as HTMLElement | undefined
    tab?.focus({ preventScroll: true })
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" })
    chosen.current = true
    void navigate({
      to: ".",
      hash: features[next].id,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    })
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const to = {
      ArrowDown: at + 1,
      ArrowRight: at + 1,
      ArrowUp: at - 1,
      ArrowLeft: at - 1,
      Home: 0,
      End: features.length - 1,
    }[event.key]
    if (to === undefined) return
    event.preventDefault()
    pick(to)
  }

  return (
    <div
      ref={viewer}
      // The router brings the element with the address's hash into view.
      id={current.id}
      className="grid scroll-mt-6 gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8 2xl:grid-cols-[17rem_minmax(0,1fr)] 2xl:gap-12"
    >
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-2 sm:-mx-10 sm:px-10 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:p-0"
      >
        {features.map((feature, index) => (
          <button
            key={feature.id}
            id={`${baseId}-${feature.id}`}
            type="button"
            role="tab"
            aria-selected={feature === current}
            aria-controls={`${baseId}-panel`}
            tabIndex={feature === current ? 0 : -1}
            onClick={() => {
              pick(index)
            }}
            className={cn(
              "shrink-0 cursor-pointer px-3 py-2 text-left text-lg font-extrabold leading-tight whitespace-nowrap lg:whitespace-normal",
              feature === current ? "bg-fg text-bg" : "text-fg-secondary hover:text-fg",
            )}
          >
            {feature.title}
          </button>
        ))}
      </div>

      <div
        // A new feature starts from its first picture or video.
        key={current.id}
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-${current.id}`}
        className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(17rem,1fr)_minmax(0,3fr)] xl:gap-10 4xl:grid-cols-[minmax(24rem,1fr)_minmax(0,4fr)]"
      >
        <Breakdown feature={current} />
        {current.media === undefined ? (
          <div className="min-w-0 max-w-4xl">{panels[current.id]}</div>
        ) : (
          <Gallery
            media={current.media}
            folder={folder}
            isPicked={picked !== undefined}
          />
        )}
      </div>
    </div>
  )
}

function Breakdown({ feature }: { feature: Feature }) {
  return (
    <div>
      <h2 className="text-3xl font-extrabold leading-tight">{feature.title}</h2>
      <p className="mt-2 text-pretty text-xl leading-snug">{feature.text}</p>
      {feature.more === undefined ? null : (
        <p className="mt-4 text-pretty leading-normal">{feature.more}</p>
      )}
      {feature.points === undefined ? null : (
        <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 marker:text-accent">
          {feature.points.map((point) => (
            <li
              key={point}
              className="text-pretty leading-normal"
            >
              {point}
            </li>
          ))}
        </ul>
      )}
      {feature.use === undefined ? null : (
        <p className="mt-5 text-pretty font-extrabold leading-normal">{feature.use}</p>
      )}
      {feature.note === undefined ? null : (
        <p className="mt-5 text-pretty leading-normal text-fg-secondary">{feature.note}</p>
      )}
    </div>
  )
}
