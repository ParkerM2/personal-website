import { useState } from "react"

import { cn } from "@/lib/utils"
import { mediaUrl } from "@/shared/config/media"

import type { Media } from "../model/types"
import { useAfterPageLoad } from "../model/useAfterPageLoad"
import { usePlaysByItself } from "../model/usePlaysByItself"
import { Thumb } from "./Thumb"

interface GalleryProps {
  media: Media[]
  folder: string
  /** The visitor chose this feature, so its video may start as soon as it is there. */
  isPicked: boolean
}

/** One large video or picture, never taller than the screen, and a small one of each to switch to. */
export function Gallery({ media, folder, isPicked }: GalleryProps) {
  const [shownId, setShownId] = useState<string | null>(null)
  const shown = media.find((item) => item.id === shownId) ?? media[0]

  return (
    <div className={cn("min-w-0 4xl:flex 4xl:gap-6", media.length > 1 && "4xl:[--thumbs:22rem]")}>
      <div
        className="shrink-0"
        style={{
          width: `min(100% - var(--thumbs, 0rem), max(20rem, calc((100svh - 13rem) * ${String(shown.width / shown.height)})))`,
        }}
      >
        <Large
          key={shown.id}
          media={shown}
          src={`${folder}/${shown.id}`}
          isPicked={isPicked || shownId !== null}
        />
      </div>
      {media.length === 1 ? null : (
        <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-x-3 gap-y-4 4xl:mt-0 4xl:flex-1 4xl:content-start 4xl:grid-cols-[repeat(auto-fill,minmax(9rem,1fr))]">
          {media.map((item) => (
            <Thumb
              key={item.id}
              src={mediaUrl(`${folder}/${item.id}-s.webp`)}
              label={item.label}
              width={item.width}
              height={item.height}
              isCurrent={item === shown}
              onPick={() => {
                setShownId(item.id)
              }}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

const frame = "h-auto w-full border-[3px] border-fg"

function Large({ media, src, isPicked }: { media: Media; src: string; isPicked: boolean }) {
  const allowed = usePlaysByItself()
  const loaded = useAfterPageLoad()
  const plays = allowed && (loaded || isPicked)

  if (media.kind === "video") {
    return (
      <video
        // A new element, because `autoplay` added to a waiting one is ignored by some browsers.
        key={plays ? "plays" : "waits"}
        src={mediaUrl(`${src}.mp4`)}
        poster={mediaUrl(`${src}.webp`)}
        controls
        muted
        loop
        playsInline
        autoPlay={plays}
        preload="none"
        width={media.width}
        height={media.height}
        aria-label={media.alt}
        className={frame}
      />
    )
  }
  return (
    <a
      href={mediaUrl(`${src}.webp`)}
      target="_blank"
      rel="noreferrer"
      title="Open full size"
      className="block"
    >
      <img
        src={mediaUrl(`${src}.webp`)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        className={frame}
      />
    </a>
  )
}
