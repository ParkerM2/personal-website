export type Picture = "house" | "robots" | "castle" | "brain" | "clipboard" | "letter"

type Ctx = CanvasRenderingContext2D
type Point = [x: number, y: number]

export const SWARM_FONT = "Rubik Mono One"
const font = (size: number) => `${String(size)}px "${SWARM_FONT}", Impact, sans-serif`

/** Every picture is drawn in a box of 1 by 1, scaled to w by h. Circles and line widths scale with h. */
function pen(g: Ctx, w: number, h: number) {
  const path = (points: Point[]) => {
    g.beginPath()
    points.forEach(([x, y], i) => (i === 0 ? g.moveTo(x * w, y * h) : g.lineTo(x * w, y * h)))
  }
  return {
    box: (x: number, y: number, bw: number, bh: number) => g.fillRect(x * w, y * h, bw * w, bh * h),
    fill: (...points: Point[]) => {
      path(points)
      g.fill()
    },
    line: (width: number, ...points: Point[]) => {
      g.lineWidth = width * h
      g.lineCap = g.lineJoin = "round"
      path(points)
      g.stroke()
    },
    dot: (x: number, y: number, r: number) => {
      g.beginPath()
      g.arc(x * w, y * h, r * h, 0, Math.PI * 2)
      g.fill()
    },
    arc: (x: number, y: number, r: number, width: number, from: number, to: number) => {
      g.lineWidth = width * h
      g.lineCap = "butt"
      g.beginPath()
      g.arc(x * w, y * h, r * h, from, to)
      g.stroke()
    },
    cut: (draw: () => void) => {
      g.globalCompositeOperation = "destination-out"
      draw()
      g.globalCompositeOperation = "source-over"
    },
  }
}

const pictures: Record<Picture, (g: Ctx, w: number, h: number) => void> = {
  house(g, w, h) {
    const p = pen(g, w, h)
    p.box(0.7, 0.08, 0.09, 0.3)
    p.fill([0.02, 0.47], [0.5, 0.02], [0.98, 0.47])
    p.box(0.12, 0.5, 0.76, 0.5)
    p.cut(() => {
      p.box(0.43, 0.68, 0.14, 0.32)
      p.box(0.2, 0.6, 0.14, 0.16)
      p.box(0.66, 0.6, 0.14, 0.16)
      p.dot(0.5, 0.29, 0.06)
    })
  },
  robots(g, w, h) {
    const p = pen(g, w, h)
    for (const x of [0.02, 0.37, 0.72]) {
      p.box(x + 0.03, 0.16, 0.2, 0.36)
      p.box(x, 0.58, 0.26, 0.3)
      p.box(x + 0.03, 0.92, 0.07, 0.08)
      p.box(x + 0.16, 0.92, 0.07, 0.08)
      p.box(x + 0.12, 0.03, 0.02, 0.12)
      p.cut(() => {
        p.box(x + 0.075, 0.27, 0.035, 0.11)
        p.box(x + 0.15, 0.27, 0.035, 0.11)
      })
    }
  },
  castle(g, w, h) {
    const p = pen(g, w, h)
    p.box(0.2, 0.42, 0.6, 0.58)
    for (const x of [0.08, 0.76]) {
      p.box(x, 0.34, 0.16, 0.66)
      p.fill([x - 0.025, 0.33], [x + 0.08, 0.06], [x + 0.185, 0.33])
    }
    p.box(0.41, 0.22, 0.18, 0.24)
    p.fill([0.385, 0.21], [0.5, 0], [0.615, 0.21])
    for (let i = 0; i < 4; i++) p.box(0.27 + i * 0.13, 0.35, 0.06, 0.08)
    p.cut(() => {
      p.box(0.44, 0.68, 0.12, 0.32)
      for (const x of [0.13, 0.82]) p.box(x, 0.5, 0.05, 0.12)
      for (const x of [0.3, 0.65]) p.box(x, 0.56, 0.05, 0.12)
    })
  },
  /** Seen from above: two halves with a gap and folds. */
  brain(g, w, h) {
    const p = pen(g, w, h)
    for (const side of [-1, 1]) {
      const at = (x: number) => 0.5 + side * x
      const lobes = [
        [0.12, 0.17, 0.15],
        [0.24, 0.27, 0.15],
        [0.3, 0.46, 0.16],
        [0.27, 0.66, 0.16],
        [0.14, 0.82, 0.15],
        [0.13, 0.5, 0.25],
      ]
      for (const [x, y, r] of lobes) p.dot(at(x), y, r)
      p.cut(() => {
        p.line(0.035, [at(0.1), 0.3], [at(0.19), 0.36], [at(0.29), 0.32])
        p.line(0.035, [at(0.12), 0.52], [at(0.22), 0.5], [at(0.3), 0.55])
        p.line(0.035, [at(0.1), 0.72], [at(0.19), 0.67], [at(0.26), 0.75])
      })
    }
    p.cut(() => p.box(0.485, 0, 0.03, 1))
  },
  /** A checklist on a clipboard: two steps ticked, one still open. */
  clipboard(g, w, h) {
    const p = pen(g, w, h)
    p.box(0.2, 0.1, 0.6, 0.9)
    p.cut(() => {
      p.box(0.33, 0.04, 0.34, 0.16)
      p.line(0.04, [0.28, 0.38], [0.32, 0.43], [0.39, 0.32])
      p.line(0.04, [0.28, 0.6], [0.32, 0.65], [0.39, 0.54])
      p.box(0.28, 0.76, 0.1, 0.13)
      for (const y of [0.35, 0.57, 0.795]) p.box(0.45, y, 0.27, 0.06)
    })
    p.box(0.36, 0.04, 0.28, 0.13)
    p.dot(0.5, 0.045, 0.045)
  },
  letter(g, w, h) {
    const p = pen(g, w, h)
    p.box(0.06, 0.14, 0.88, 0.74)
    p.cut(() => {
      p.line(0.05, [0.08, 0.18], [0.5, 0.56], [0.92, 0.18])
      p.line(0.05, [0.08, 0.85], [0.36, 0.48])
      p.line(0.05, [0.92, 0.85], [0.64, 0.48])
    })
  },
}

function drawWords(g: Ctx, lines: string[], w: number, h: number) {
  g.font = font(300)
  const widest = Math.max(...lines.map((line) => g.measureText(line).width))
  const size = Math.min((300 * w) / widest, (h * 0.94) / lines.length / 0.86)
  g.font = font(size)
  g.textAlign = "center"
  g.textBaseline = "middle"
  lines.forEach((line, i) => {
    g.fillText(line, w / 2, h / 2 + size * 0.04 + (i - (lines.length - 1) / 2) * size * 0.92)
  })
}

/** The points, two pixels apart, that a picture or some words cover in a w by h space. */
export function pointsFor(drawing: Picture | string[], w: number, h: number): Point[] {
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(w)
  canvas.height = Math.round(h)
  const g = canvas.getContext("2d", { willReadFrequently: true })
  if (g === null || canvas.width === 0 || canvas.height === 0) return []

  if (Array.isArray(drawing)) {
    drawWords(g, drawing, canvas.width, canvas.height)
  } else {
    const ph = Math.min(h * 0.86, w / 1.1)
    const pw = Math.min(w, ph * 1.45)
    g.translate((w - pw) / 2, (h - ph) / 2)
    pictures[drawing](g, pw, ph)
  }

  const { data } = g.getImageData(0, 0, canvas.width, canvas.height)
  const points: Point[] = []
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      if (data[(y * canvas.width + x) * 4 + 3] > 120) points.push([x, y])
    }
  }
  return points
}
