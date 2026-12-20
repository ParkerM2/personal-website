import { cn } from "@/lib/utils"

interface AppWindowMockProps {
  iconUrl: string
  name: string
  className?: string
}

const PANELS = ["Dashboard", "Calendar", "Performance", "Loot", "History"]
const BAR_HEIGHTS = [35, 55, 40, 70, 90, 60, 80, 45, 65, 100, 75, 50]
const ROWS = [
  { label: "Woodcutting", value: "+1,240 xp" },
  { label: "Fishing", value: "+860 xp" },
  { label: "Combat", value: "42 fights" },
]

/** Decorative, stylised preview of the client UI. Not a real screenshot. */
export function AppWindowMock({ iconUrl, name, className }: AppWindowMockProps) {
  return (
    <div className={cn("relative isolate", className)} aria-hidden="true">
      {/* Offset neo-brutalist shadow */}
      <div className="absolute inset-0 -z-10 translate-x-3 translate-y-3 border-2 border-accent" />

      <div className="overflow-hidden border-2 border-fg/80 bg-bg-surface">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b-2 border-fg/80 bg-bg-elevated px-3 py-2">
          <div className="flex items-center gap-2">
            <img src={iconUrl} alt="" className="h-4 w-4" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg">
              {name}
            </span>
          </div>
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 border border-fg-muted" />
            <span className="h-2.5 w-2.5 border border-fg-muted" />
            <span className="h-2.5 w-2.5 bg-accent" />
          </div>
        </div>

        <div className="flex min-h-[260px]">
          {/* Sidebar */}
          <div className="hidden w-32 shrink-0 flex-col gap-1 border-r border-border p-2 sm:flex">
            {PANELS.map((panel, i) => (
              <span
                key={panel}
                className={cn(
                  "px-2 py-1.5 font-mono text-[11px]",
                  i === 0
                    ? "bg-accent font-bold text-[#0A0A0A]"
                    : "text-fg-secondary",
                )}
              >
                {panel}
              </span>
            ))}
          </div>

          {/* Main panel */}
          <div className="flex flex-1 flex-col gap-4 p-4">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-fg-muted">
                Exp / hour
              </span>
              <span className="font-mono text-sm font-bold text-accent">
                12,480
              </span>
            </div>

            <div className="flex h-24 items-end gap-1.5 border-b border-border">
              {BAR_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex-1",
                    i === 9 ? "bg-accent" : "bg-fg-muted/50",
                  )}
                  style={{ height: `${h.toString()}%` }}
                />
              ))}
            </div>

            <div className="flex flex-col divide-y divide-border">
              {ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-1.5"
                >
                  <span className="text-xs text-fg-secondary">{row.label}</span>
                  <span className="font-mono text-xs text-fg">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
