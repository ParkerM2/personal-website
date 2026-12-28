import type { Picture } from "./pictures"
import { pointsFor, SWARM_FONT } from "./pictures"
import { activeScene } from "./scenes"

interface Dart {
  x: number
  y: number
  vx: number
  vy: number
  /** Its place in the picture, from the stage's top left corner. */
  tx: number
  ty: number
  color: number
  scale: number
  /** Seconds it wanders before it heads for its place. */
  wait: number
  phase: number
  /** 0 at rest, 1 in flight. */
  flight: number
}

const STEP = 1000 / 60
const AWAKE_MS = 5000
const NARROW = 1024
const POINTER_REACH = 110
const BURST_REACH = 330
const FLIGHT_COLORS = ["--swarm-1", "--swarm-2", "--swarm-3"]
const CONTROLS = "a, button, input, textarea, label, video"

const shapeOf = (scene: HTMLElement): Picture | string[] => {
  const words = scene.dataset.swarmWords
  return words === undefined ? (scene.dataset.swarm as Picture) : words.split("|")
}

/**
 * The swarm. It fills a fixed canvas behind the page and draws the picture of whichever scene is
 * being read. In `root`, a scene is `[data-swarm]` (a picture's name) or `[data-swarm-words]`
 * (lines split by `|`). Its picture goes in its own visible `[data-swarm-stage]`, or in the shared
 * one, `[data-swarm-stage="shared"]`. The swarm fades behind `[data-swarm-quiet]`, so text stays
 * readable while darts cross it.
 */
export class Flock {
  private readonly canvas: HTMLCanvasElement
  private readonly root: HTMLElement
  private readonly g: CanvasRenderingContext2D | null
  private readonly calm = window.matchMedia("(prefers-reduced-motion: reduce)")
  private readonly stop = new AbortController()
  private readonly watchers: { disconnect: () => void }[] = []

  private darts: Dart[] = []
  private size = 5
  private colors: string[] = []
  private pointer = { x: -999, y: -999 }

  private stage: Element | null = null
  private stageAt = { x: 0, y: 0 }
  private drawn = ""

  private frame = 0
  private last = 0
  private clock = 0
  private formedAt = 0
  private awakeUntil = 0

  constructor(canvas: HTMLCanvasElement, root: HTMLElement) {
    this.canvas = canvas
    this.root = root
    this.g = canvas.getContext("2d")
    if (this.g === null) return

    this.readColors()
    this.resize()
    this.hatch()
    this.listen()
    this.wake()
    // Until the font arrives, the words are drawn in a fallback.
    void document.fonts.load(`80px "${SWARM_FONT}"`).then(() => this.redraw())
  }

  destroy() {
    cancelAnimationFrame(this.frame)
    this.stop.abort()
    this.watchers.forEach((watcher) => watcher.disconnect())
  }

  private hatch() {
    const { innerWidth: w, innerHeight: h } = window
    const count = w < 700 ? 1500 : 3600
    this.darts = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: Math.random() * 4 - 2,
      vy: Math.random() * 4 - 2,
      tx: 0,
      ty: 0,
      color: i % FLIGHT_COLORS.length,
      scale: 0.75 + Math.random() * 0.6,
      wait: 0,
      phase: Math.random() * 6.3,
      flight: 0,
    }))
  }

  private listen() {
    const on = { signal: this.stop.signal, passive: true }
    const wake = () => this.wake()
    window.addEventListener("scroll", wake, on)
    window.addEventListener(
      "resize",
      () => {
        this.resize()
        this.redraw()
      },
      on,
    )
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return
        this.pointer = { x: e.clientX, y: e.clientY }
        this.wake()
      },
      on,
    )
    document.documentElement.addEventListener(
      "pointerleave",
      () => (this.pointer = { x: -999, y: -999 }),
      on,
    )
    window.addEventListener("click", (e) => this.burst(e), on)
    this.calm.addEventListener("change", () => this.redraw(), on)

    const scenes = new MutationObserver(wake)
    scenes.observe(this.root, {
      subtree: true,
      attributeFilter: ["data-swarm", "data-swarm-words"],
    })
    const theme = new MutationObserver(() => {
      this.readColors()
      this.wake()
    })
    theme.observe(document.documentElement, { attributeFilter: ["class"] })
    this.watchers.push(scenes, theme)
  }

  private readColors() {
    const style = getComputedStyle(document.documentElement)
    this.colors = [...FLIGHT_COLORS, "--swarm-rest"].map((name) => style.getPropertyValue(name))
  }

  private resize() {
    const density = Math.min(2, window.devicePixelRatio || 1)
    this.canvas.width = Math.round(this.canvas.clientWidth * density)
    this.canvas.height = Math.round(this.canvas.clientHeight * density)
    this.g?.setTransform(density, 0, 0, density, 0, 0)
  }

  /** Settled darts cost nothing: the loop stops a few seconds after the last thing that moved. */
  private wake() {
    this.awakeUntil = performance.now() + AWAKE_MS
    if (this.frame !== 0 || this.stop.signal.aborted) return
    this.last = performance.now()
    this.frame = requestAnimationFrame(this.loop)
  }

  private redraw() {
    this.drawn = ""
    this.wake()
  }

  private readonly loop = (now: number) => {
    this.follow()
    const steps = Math.min(4, Math.floor((now - this.last) / STEP))
    this.last = steps === 4 ? now : this.last + steps * STEP
    if (!this.calm.matches) for (let i = 0; i < steps; i++) this.step()
    this.paint()
    this.frame = now < this.awakeUntil ? requestAnimationFrame(this.loop) : 0
  }

  /** Finds the scene being read, and moves with its stage as the page scrolls. */
  private follow() {
    const scenes = [...this.root.querySelectorAll<HTMLElement>("[data-swarm], [data-swarm-words]")]
    if (scenes.length === 0) return
    const { innerWidth, innerHeight } = window
    const boxes = scenes.map((scene) => scene.getBoundingClientRect())
    const line = innerWidth < NARROW ? 0.72 : 0.5
    const scene = scenes[activeScene(boxes, innerHeight, line)]

    const own = scene.querySelector("[data-swarm-stage]")
    const stage =
      own !== null && own.getBoundingClientRect().height > 0
        ? own
        : this.root.querySelector('[data-swarm-stage="shared"]')
    if (stage === null) return
    const rect = stage.getBoundingClientRect()

    const drawing = shapeOf(scene)
    const key = `${String(drawing)} ${String(rect.width)} ${String(rect.height)}`
    if (stage === this.stage && key === this.drawn) {
      const dx = rect.left - this.stageAt.x
      const dy = rect.top - this.stageAt.y
      if (dx !== 0 || dy !== 0) {
        for (const dart of this.darts) {
          dart.x += dx
          dart.y += dy
        }
      }
    }
    this.stageAt = { x: rect.left, y: rect.top }
    if (stage !== this.stage || key !== this.drawn) {
      this.stage = stage
      this.drawn = key
      this.form(pointsFor(drawing, rect.width, rect.height), rect.width)
    }
  }

  /** Gives each dart a place, left to right, so that few cross the whole screen. */
  private form(points: [number, number][], width: number) {
    if (points.length === 0) return
    const { darts, stageAt } = this
    const share = points.length / darts.length
    const places = darts
      .map((_, i) => points[Math.min(points.length - 1, Math.floor((i + Math.random()) * share))])
      .sort((a, b) => a[0] - b[0])
    this.size = Math.max(3.4, Math.min(8.5, Math.sqrt(share * 4)))
    ;[...darts]
      .sort((a, b) => a.x - b.x)
      .forEach((dart, i) => {
        ;[dart.tx, dart.ty] = places[i]
        dart.wait = Math.random() * 0.6 + Math.abs(dart.tx / width - 0.5) * 0.4
        if (this.calm.matches) {
          Object.assign(dart, { x: stageAt.x + dart.tx, y: stageAt.y + dart.ty, vx: 0, vy: 0 })
          dart.flight = 0
        }
      })
    this.formedAt = this.clock
    this.wake()
  }

  private burst(e: MouseEvent) {
    if (this.calm.matches || (e.target instanceof Element && e.target.closest(CONTROLS))) return
    for (const dart of this.darts) {
      const dx = dart.x - e.clientX
      const dy = dart.y - e.clientY
      const distance = Math.hypot(dx, dy) || 1
      if (distance >= BURST_REACH) continue
      const push = (1 - distance / BURST_REACH) * 34
      dart.vx += (dx / distance) * push
      dart.vy += (dy / distance) * push
    }
    this.wake()
  }

  private step() {
    this.clock += 1 / 60
    const t = this.clock
    const age = t - this.formedAt
    const { pointer, stageAt } = this
    for (const dart of this.darts) {
      const dx = stageAt.x + dart.tx - dart.x
      const dy = stageAt.y + dart.ty - dart.y
      const distance = Math.hypot(dx, dy) || 1

      if (age < dart.wait) {
        const heading =
          Math.sin(dart.y * 0.007 + t * 0.9) * 2.2 + Math.cos(dart.x * 0.006 - t * 0.7) * 2.2
        dart.vx = (dart.vx + Math.cos(heading) * 0.75) * 0.95
        dart.vy = (dart.vy + Math.sin(heading) * 0.75) * 0.95
      } else {
        // Curves in while far away, and slows as it lands.
        const speed = Math.min(17, distance * 0.11)
        const curve = Math.min(1, distance / 260) * 0.8
        const cos = Math.cos(curve)
        const sin = Math.sin(curve)
        dart.vx += (((dx * cos - dy * sin) / distance) * speed - dart.vx) * 0.14
        dart.vy += (((dx * sin + dy * cos) / distance) * speed - dart.vy) * 0.14
      }

      const px = dart.x - pointer.x
      const py = dart.y - pointer.y
      if (px * px + py * py < POINTER_REACH * POINTER_REACH) {
        const near = Math.hypot(px, py) || 1
        const push = (1 - near / POINTER_REACH) * 3.4
        dart.vx += (px / near - (py / near) * 0.7) * push
        dart.vy += (py / near + (px / near) * 0.7) * push
      }

      dart.x += dart.vx
      dart.y += dart.vy
      const moving = Math.hypot(dart.vx, dart.vy) > 2.2 ? 1 : 0
      dart.flight += (moving - dart.flight) * 0.12
    }
  }

  private paint() {
    const { g, clock } = this
    if (g === null) return
    const width = this.canvas.clientWidth
    const height = this.canvas.clientHeight
    g.clearRect(0, 0, width, height)
    const rest = this.colors.length - 1
    // One path per colour: thousands of separate fills are what makes this slow.
    this.colors.forEach((color, index) => {
      g.fillStyle = color
      g.beginPath()
      for (const dart of this.darts) {
        if ((dart.flight > 0.35 ? dart.color : rest) !== index) continue
        if (dart.y < -20 || dart.y > height + 20) continue
        const speed = Math.hypot(dart.vx, dart.vy)
        const angle =
          speed < 0.6
            ? Math.sin(dart.phase + clock * 1.3) * 0.35 - 0.6
            : Math.atan2(dart.vy, dart.vx)
        const length = this.size * dart.scale * (1 + Math.min(0.7, speed * 0.05))
        const c = Math.cos(angle) * length
        const s = Math.sin(angle) * length
        const { x, y } = dart
        g.moveTo(x + c, y + s)
        g.lineTo(x - c * 0.7 - s * 0.62, y - s * 0.7 + c * 0.62)
        g.lineTo(x - c * 0.25, y - s * 0.25)
        g.lineTo(x - c * 0.7 + s * 0.62, y - s * 0.7 - c * 0.62)
        g.closePath()
      }
      g.fill()
    })
    this.fadeBehindText(g, height)
  }

  private fadeBehindText(g: CanvasRenderingContext2D, height: number) {
    g.save()
    g.globalCompositeOperation = "destination-out"
    g.fillStyle = g.shadowColor = "rgb(0 0 0 / 0.88)"
    g.shadowBlur = 24
    for (const text of this.root.querySelectorAll("[data-swarm-quiet]")) {
      const rect = text.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > height) continue
      g.fillRect(rect.left - 4, rect.top, rect.width + 8, rect.height)
    }
    g.restore()
  }
}
