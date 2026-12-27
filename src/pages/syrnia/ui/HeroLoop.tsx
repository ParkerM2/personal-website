import { useState } from "react"

import { SYRNIA_HERO_POSTER_SIZES } from "@/entities/syrnia-client"
import type { SyrniaVideo } from "@/entities/syrnia-client"
import { cn } from "@/lib/utils"

import { useAfterPageLoad } from "../model/useAfterPageLoad"
import { usePrefersReducedMotion } from "../model/usePrefersReducedMotion"

interface HeroLoopProps {
  video: SyrniaVideo
  className?: string
}

/**
 * A short muted loop of the real app, framed like a window. Decorative: the full
 * walkthrough further down has controls.
 *
 * The poster paints first, as an image sized for the screen, and the loop is attached
 * over it only once the page has loaded, so it never competes with the largest paint.
 * With reduced motion the poster stays and nothing plays; if the loop cannot be played, the
 * poster stays too.
 */
export function HeroLoop({ video, className }: HeroLoopProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const pageLoaded = useAfterPageLoad()
  const [loopFailed, setLoopFailed] = useState(false)
  const showLoop = pageLoaded && !prefersReducedMotion && !loopFailed

  return (
    <div
      className={cn("relative isolate", className)}
      aria-hidden="true"
    >
      {/* Offset neo-brutalist shadow */}
      <div className="absolute inset-0 -z-10 translate-x-3 translate-y-3 border-2 border-accent" />

      <div className="relative overflow-hidden border-2 border-fg/80 bg-bg-surface">
        <img
          src={video.posterSmall}
          srcSet={video.posterSrcSet}
          sizes={SYRNIA_HERO_POSTER_SIZES}
          alt=""
          width={video.width}
          height={video.height}
          fetchPriority="high"
          className="block aspect-video h-auto w-full"
        />
        {showLoop ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            onError={() => {
              setLoopFailed(true)
            }}
            width={video.width}
            height={video.height}
            // One pixel in from every edge: a smaller paint than the poster under it, so the
            // poster stays the page's largest contentful paint and the loop never replaces it.
            className="absolute inset-px block h-[calc(100%-2px)] w-[calc(100%-2px)] object-cover"
          >
            <source
              src={video.loopWebm}
              type="video/webm"
            />
            {/* A source that cannot load reports on itself; the last one failing means none can play. */}
            <source
              src={video.loopMp4}
              type="video/mp4"
              onError={() => {
                setLoopFailed(true)
              }}
            />
          </video>
        ) : null}
      </div>
    </div>
  )
}
