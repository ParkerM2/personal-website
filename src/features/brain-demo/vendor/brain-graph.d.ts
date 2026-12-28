/** The built module's types. `DemoData` is what demo.json holds; only the module reads inside it. */
export type DemoScreen = "replay" | "flow" | "usage" | "runs"
export type DemoLayout = "districts" | "rings" | "lanes"
export type DemoTheme = "light" | "dark"

export interface DemoData {
  data: unknown
  flows: { session: { id: string; title: string } }[]
  usage: { now: number; entries: unknown[] }
  runs: Record<string, unknown>
  answer: unknown
}

export interface Demo {
  show(screen: DemoScreen): void
  /** Settles once the session can be played. */
  pickSession(id: string): Promise<void>
  /** A ticket by its id; null goes back to the list. */
  pickRun(id: string | null): void
  layout(id: DemoLayout): void
  play(): void
  pause(): void
  speed(times: number): void
  /** To a part of the session's working time, 0 to 1. */
  seek(part: number): void
  readonly at: number
  /** Where the context was first compacted, 0 to 1; null when it never was. */
  readonly compactedAt: number | null
  flow(picture: "whole" | "replay"): void
  theme(theme: DemoTheme): void
  resize(): void
  destroy(): void
}

export function mountDemo(
  host: HTMLElement,
  options: {
    data: DemoData
    theme: DemoTheme
    screen: DemoScreen
    /** A press inside the demo changed the screen. */
    onScreen: (screen: DemoScreen) => void
  },
): Promise<Demo>
