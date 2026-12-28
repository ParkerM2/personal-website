import type syrnia from "@/shared/data/syrnia-client.json"

import { useAfterPageLoad } from "../model/useAfterPageLoad"
import { usePlaysByItself } from "../model/usePlaysByItself"

/**
 * The main video. It starts by itself, once the page has loaded, on a wide screen with no wish
 * for less motion or less data; anywhere else it loads nothing until play is pressed.
 */
export function TourVideo({ video }: { video: (typeof syrnia)["video"] }) {
  const allowed = usePlaysByItself()
  const loaded = useAfterPageLoad()
  const plays = allowed && loaded
  return (
    <video
      // A new element, because `autoplay` added to a waiting one is ignored by some browsers.
      key={plays ? "plays" : "waits"}
      src={video.src}
      controls
      muted
      loop
      playsInline
      autoPlay={plays}
      preload="none"
      poster={video.poster}
      width={1600}
      height={900}
      aria-label={video.label}
      className="mt-10 h-auto w-full border-[3px] border-fg"
    />
  )
}
