import { cn } from "@/lib/utils"

interface ThumbProps {
  src: string
  label: string
  width: number
  height: number
  isCurrent: boolean
  onPick: () => void
}

/** A small picture that switches the big one above it. */
export function Thumb({ src, label, width, height, isCurrent, onPick }: ThumbProps) {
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
          width={width}
          height={height}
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
