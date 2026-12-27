import type { BgCircle } from "../model/backgroundCircles"

export function CircleBackground({ circles }: { circles: BgCircle[] }) {
  const designWidth = 1440
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {circles.map((c, i) => {
        const leftPercent = ((c.x + c.size / 2) / designWidth) * 100
        const topPercent = (c.y / 500) * 100
        // Alternate between two float directions for organic movement
        const animClass = i % 2 === 0 ? "bg-circle" : "bg-circle-reverse"
        // Stagger animation delay based on index for variety
        const delay = (i % 8) * 2.5
        return (
          <div
            key={i}
            className={`absolute rounded-full ${animClass}`}
            style={{
              width: c.size,
              height: c.size,
              left: `${String(leftPercent)}%`,
              top: `${String(topPercent)}%`,
              borderWidth: c.strokeWidth,
              borderStyle: "solid",
              borderColor: c.color === "accent" ? "var(--accent)" : "#555555",
              opacity: c.opacity,
              transform: "translate(-50%, -50%)",
              animationDelay: `${String(-delay)}s`,
            }}
          />
        )
      })}
    </div>
  )
}
