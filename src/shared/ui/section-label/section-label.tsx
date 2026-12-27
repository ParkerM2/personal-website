import { cn } from "@/lib/utils"
import { Separator } from "../separator"
import type { HTMLAttributes } from "react"

interface SectionLabelProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  title: string
  /** "h1" when this is the page's own heading. */
  as?: "h1" | "h2"
}

function SectionLabel({
  label,
  title,
  as: Heading = "h2",
  className,
  ...props
}: SectionLabelProps) {
  return (
    <div
      className={cn("space-y-3", className)}
      {...props}
    >
      <span className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
        {"// "}
        {label}
      </span>
      <Heading className="font-display text-2xl font-bold text-fg">{title}</Heading>
      <Separator />
    </div>
  )
}

export { SectionLabel }
export type { SectionLabelProps }
