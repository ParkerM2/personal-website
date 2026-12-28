import { useState } from "react"

import { cn } from "@/lib/utils"
import type syrnia from "@/shared/data/syrnia-client.json"

type Pane = (typeof syrnia)["panes"][number]

const media = "h-auto w-full border-[3px] border-fg"
const WIDTH = 820
const HEIGHT = 858

/** One pane of the app: what it does beside its video, with a picture of each view to switch to. */
export function PaneRow({ pane }: { pane: Pane }) {
  const [shotId, setShotId] = useState<string | null>(null)
  const base = `/syrnia/panes/${pane.id}`
  const shot = pane.shots.find((item) => item.id === shotId)

  return (
    <section
      id={pane.id}
      aria-labelledby={`${pane.id}-title`}
      className="grid scroll-mt-20 items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12"
    >
      <div className="lg:sticky lg:top-24">
        <h2
          id={`${pane.id}-title`}
          className="text-3xl font-extrabold leading-tight"
        >
          {pane.title}
        </h2>
        <p className="mt-2 text-xl leading-snug">{pane.text}</p>
        <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 marker:text-accent">
          {pane.points.map((point) => (
            <li
              key={point}
              className="text-pretty leading-normal"
            >
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-pretty font-extrabold leading-normal">{pane.use}</p>
      </div>

      <div className="min-w-0">
        {shot === undefined ? (
          <video
            src={`${base}.mp4`}
            controls
            muted
            loop
            playsInline
            // Back from a picture, the visitor asked for the video: play it.
            autoPlay={shotId !== null}
            preload="none"
            poster={`${base}.webp`}
            width={WIDTH}
            height={HEIGHT}
            aria-label={`${pane.title}: a walk through its views`}
            className={media}
          />
        ) : (
          <a
            href={`${base}-${shot.id}.webp`}
            target="_blank"
            rel="noreferrer"
            title="Open full size"
            className="block"
          >
            <img
              src={`${base}-${shot.id}.webp`}
              alt={shot.alt}
              width={WIDTH}
              height={HEIGHT}
              className={media}
            />
          </a>
        )}
        <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-x-3 gap-y-4">
          <Thumb
            src={`${base}-s.webp`}
            label="Video"
            isCurrent={shot === undefined}
            onPick={() => {
              setShotId("")
            }}
          />
          {pane.shots.map((item) => (
            <Thumb
              key={item.id}
              src={`${base}-${item.id}-s.webp`}
              label={item.label}
              isCurrent={item.id === shotId}
              onPick={() => {
                setShotId(item.id)
              }}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

interface ThumbProps {
  src: string
  label: string
  isCurrent: boolean
  onPick: () => void
}

function Thumb({ src, label, isCurrent, onPick }: ThumbProps) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={isCurrent}
        onClick={onPick}
        className="group block w-full cursor-pointer text-left"
      >
        <img
          src={src}
          alt=""
          width={WIDTH}
          height={HEIGHT}
          loading="lazy"
          className={cn(
            "h-auto w-full border-[3px]",
            isCurrent ? "border-accent" : "border-fg group-hover:border-accent",
          )}
        />
        <span
          className={cn(
            "mt-1 block text-sm leading-tight",
            isCurrent ? "font-extrabold" : "font-semibold text-fg-secondary",
          )}
        >
          {label}
        </span>
      </button>
    </li>
  )
}
