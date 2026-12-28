import type { Demo, DemoScreen } from "../vendor/brain-graph.js"

/** A part of the demo, what it shows, and how to bring it on screen. */
export interface Stop {
  id: string
  screen: DemoScreen
  /** The element it is about, inside the demo. */
  target: string
  title: string
  text: string
  /** How far the "?" sits from the target's right edge, to keep off the screen's own controls. */
  markerInset?: number
  /** Sets the demo up for the tour. `still` is for someone who asked for less motion. */
  prepare?: (demo: Demo, still: boolean) => void | Promise<void>
}

export const screens: { id: DemoScreen; name: string }[] = [
  { id: "replay", name: "Replay" },
  { id: "flow", name: "Steps" },
  { id: "runs", name: "Cost" },
  { id: "usage", name: "Usage" },
]

export const stops: Stop[] = [
  {
    id: "map",
    screen: "replay",
    target: ".brain-map-stage",
    title: "The map",
    text: "Each dot is a document, skill, agent or step my AI agents can use. This is a real session. The green ring is where the agent is now, and a circled dot is one it opened or changed.",
    prepare: async (demo, still) => {
      await demo.pickSession("session-1")
      demo.layout("districts")
      demo.speed(16)
      demo.seek(0.02)
      if (!still) demo.play()
    },
  },
  {
    id: "context",
    screen: "replay",
    target: ".brain-replay-timeline",
    title: "The agent's memory filling up",
    text: "The blue bars show how much the agent holds in context. At the red line the older part was cut down to a summary to make room. The rows below are the main session and the three reviewers it started.",
    prepare: async (demo) => {
      await demo.pickSession("session-1")
      demo.pause()
      // A little before it, so that the playhead does not cover the red line.
      demo.seek((demo.compactedAt ?? 0.7) - 0.04)
    },
  },
  {
    id: "touched",
    screen: "replay",
    target: ".brain-rail.is-touched",
    title: "What it read and changed",
    text: "Each file the session opened, about how many tokens that took, and how often it was read. The code is private, so source files have made-up names here.",
    markerInset: 40,
  },
  {
    id: "steps",
    screen: "flow",
    target: ".brain-flow-graph",
    title: "The work, step by step",
    text: "The same session as a line of steps. A branch is a reviewer working alongside it. The bars are the tokens each step brought in.",
    prepare: async (demo) => {
      await demo.pickSession("session-1")
      demo.flow("whole")
    },
  },
  {
    id: "actions",
    screen: "flow",
    target: ".brain-flow-body",
    title: "Down to one action",
    text: "Open a step to see every read, edit and command in it, with its tokens, its time and whether it failed.",
  },
  {
    id: "ticket",
    screen: "runs",
    target: ".brain-runs-body.is-runs",
    title: "What one ticket cost",
    text: "This ticket had to be fixed after review. You see its time, its tokens, and what is usual for a ticket like it. Then pick SYR‑514, which had nothing to fix.",
    prepare: (demo) => demo.pickRun("SYR-513"),
  },
  {
    id: "usage",
    screen: "usage",
    target: ".brain-rail.is-touched",
    title: "Where the tokens go",
    text: "23 real sessions of this project, added up: what loads at the start, what reading files takes, and which documents no agent opened.",
    markerInset: 40,
  },
]
