import type { SyrniaVideo } from "@/entities/syrnia-client"
import { cn } from "@/lib/utils"

interface DemoVideoProps {
  video: SyrniaVideo
  className?: string
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const rest = Math.round(seconds % 60)
  return `${minutes}:${rest.toString().padStart(2, "0")}`
}

/** The full walkthrough with controls. Loads nothing until the visitor presses play. */
export function DemoVideo({ video, className }: DemoVideoProps) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="border-2 border-border bg-bg-surface">
        <video
          controls
          muted
          playsInline
          preload="none"
          poster={video.poster}
          width={video.width}
          height={video.height}
          aria-label={video.title}
          className="block aspect-video h-auto w-full"
        >
          <source
            src={video.webm}
            type="video/webm"
          />
          <source
            src={video.mp4}
            type="video/mp4"
          />
          <a
            href={video.mp4}
            className="text-accent hover:underline"
          >
            Download the walkthrough (MP4)
          </a>
        </video>
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-fg-secondary">
        <span>{video.description}</span>
        <span className="font-mono text-xs text-fg-muted">
          {formatDuration(video.durationSeconds)} · no sound
        </span>
      </figcaption>
    </figure>
  )
}
