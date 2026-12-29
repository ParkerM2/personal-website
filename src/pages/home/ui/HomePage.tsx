import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import { Link } from "@tanstack/react-router"

import { ContactForm } from "@/features/contact-form"
import { siteConfig } from "@/shared/config"
import { mediaUrl } from "@/shared/config/media"
import home from "@/shared/data/home.json"
import type { Picture } from "@/widgets/swarm"
import { Swarm } from "@/widgets/swarm"

import { Stats } from "./Stats"

/** The name and the job share the left column; the figures and the projects share the right. */
const columns =
  "grid gap-x-12 gap-y-14 lg:grid-cols-[2fr_3fr] 3xl:grid-cols-[1fr_2.6fr] 3xl:gap-x-20"
/** Long enough that a pointer only passing over a section doesn't redraw the swarm. */
const HOVER_MS = 220

/**
 * The swarm reads `data-swarm`, `data-swarm-words`, `data-swarm-stage` and `data-swarm-quiet` from
 * this page. On a wide screen it stays in the top left corner, and draws whatever is pointed at.
 */
export function HomePage() {
  const root = useRef<HTMLDivElement>(null)
  const [pointedAt, setPointedAt] = useState<Picture | null>(null)
  const [isSent, setIsSent] = useState(false)

  return (
    <div
      ref={root}
      className="relative"
    >
      <Swarm root={root} />
      <div className="page relative flex flex-col gap-14 pt-16 lg:gap-16 lg:pt-10">
        <div className={columns}>
          <Opening picture={pointedAt} />
          <div
            data-swarm-quiet=""
            className="lg:pr-14"
          >
            <Stats />
          </div>
        </div>

        <div className={columns}>
          <Scene
            id="work"
            picture="house"
            onPoint={setPointedAt}
          >
            <h2 className="scene-title">{home.work.title}</h2>
            <p className="mt-4 text-pretty text-xl leading-snug">{home.work.intro}</p>
            <Points
              points={home.work.points}
              className="mt-6 flex flex-col gap-4"
            />
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                to="/resume"
                className="text-link"
              >
                Job history
              </Link>
              <Link
                to="/estatespace"
                className="text-link"
              >
                See the work in detail
              </Link>
            </p>
          </Scene>
          <section
            id="projects"
            aria-labelledby="projects-title"
            data-swarm-quiet=""
          >
            <h2
              id="projects-title"
              className="scene-title"
            >
              What I&rsquo;m building
            </h2>
            <ul className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-1 lg:gap-y-8 3xl:grid-cols-3">
              {home.projects.map((project) => (
                <Project
                  key={project.title}
                  project={project}
                  onPoint={setPointedAt}
                />
              ))}
            </ul>
          </section>
        </div>

        <Scene
          id="ai"
          picture="robots"
          onPoint={setPointedAt}
          className={columns}
        >
          <div>
            <h2 className="scene-title">{home.ai.title}</h2>
            <p className="mt-4 text-pretty text-xl leading-snug">{home.ai.intro}</p>
          </div>
          <Points
            points={home.ai.points}
            className="grid gap-x-8 gap-y-6 sm:grid-cols-2 3xl:grid-cols-4"
          />
        </Scene>

        <Scene
          id="contact"
          picture="letter"
          words={isSent ? "SENT" : undefined}
          onPoint={setPointedAt}
          className={columns}
        >
          <div>
            <h2 className="scene-title">Write to me</h2>
            <p className="mt-4 text-xl leading-snug">
              Or find me on{" "}
              <a
                href={siteConfig.linkedin}
                className="text-link"
              >
                LinkedIn
              </a>{" "}
              and{" "}
              <a
                href={siteConfig.github}
                className="text-link"
              >
                GitHub
              </a>
              .
            </p>
          </div>
          <div className="max-w-2xl">
            <ContactForm onSentChange={setIsSent} />
          </div>
        </Scene>
      </div>
    </div>
  )
}

function Opening({ picture }: { picture: Picture | null }) {
  const [word, setWord] = useState("")
  const words = word.trim().toUpperCase()
  const name = words === "" ? "PARKER|MANNING" : words

  return (
    <section
      data-swarm={picture ?? undefined}
      data-swarm-words={picture === null ? name : undefined}
      className="flex flex-col"
    >
      <div
        data-swarm-stage=""
        className="min-h-48 flex-1 max-lg:h-[34svh] max-lg:flex-none"
      />
      <div
        data-swarm-quiet=""
        className="mt-5"
      >
        <h1 className="text-3xl font-extrabold leading-tight">
          <span className="sr-only">{siteConfig.name}, </span>
          {siteConfig.title}
        </h1>
        <p className="mt-1 text-pretty text-xl leading-snug">{home.intro}</p>
        <label className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-bold">
          Give the swarm a word
          <input
            type="text"
            maxLength={10}
            value={word}
            onChange={(e) => {
              setWord(e.target.value)
            }}
            autoComplete="off"
            className="h-10 w-36 border-[3px] border-fg bg-bg-surface px-3"
          />
        </label>
      </div>
    </section>
  )
}

type OnPoint = (picture: Picture | null) => void

/** Calls `onPoint` with the picture while the pointer or the focus stays inside. */
function usePointing(picture: Picture, onPoint: OnPoint) {
  const timer = useRef(0)
  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
    },
    [],
  )
  const tell = (value: Picture | null) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      onPoint(value)
    }, HOVER_MS)
  }
  const enter = () => {
    tell(picture)
  }
  const leave = () => {
    tell(null)
  }
  return { onPointerEnter: enter, onPointerLeave: leave, onFocus: enter, onBlur: leave }
}

interface SceneProps {
  id: string
  picture: Picture
  words?: string
  onPoint: OnPoint
  className?: string
  children: ReactNode
}

/** Small screens show the picture above the text; wide ones draw it in the corner when pointed at. */
function Scene({ id, picture, words, onPoint, className, children }: SceneProps) {
  const pointing = usePointing(picture, onPoint)
  return (
    <section
      id={id}
      data-swarm={picture}
      data-swarm-words={words}
      {...pointing}
    >
      <div
        data-swarm-stage=""
        className="mb-4 h-[30svh] lg:hidden"
      />
      <div
        data-swarm-quiet=""
        className={className}
      >
        {children}
      </div>
    </section>
  )
}

interface PointsProps {
  points: { title: string; text: string }[]
  className: string
}

function Points({ points, className }: PointsProps) {
  return (
    <ul className={className}>
      {points.map((point) => (
        <li key={point.title}>
          <h3 className="text-lg font-extrabold leading-tight">{point.title}</h3>
          <p className="mt-1 text-pretty leading-normal">{point.text}</p>
        </li>
      ))}
    </ul>
  )
}

interface ProjectProps {
  project: (typeof home.projects)[number]
  onPoint: OnPoint
}

function Project({ project, onPoint }: ProjectProps) {
  const pointing = usePointing(project.picture as Picture, onPoint)
  return (
    <li
      {...pointing}
      className="grid content-start gap-x-6 gap-y-4 lg:grid-cols-[2fr_3fr] 3xl:grid-cols-1"
    >
      <Link
        to={project.page}
        tabIndex={-1}
        aria-hidden="true"
        className="block self-start"
      >
        <img
          src={mediaUrl(project.image.src)}
          alt=""
          width={1600}
          height={900}
          className="aspect-video h-auto w-full border-[3px] border-fg object-cover object-top hover:border-accent"
        />
      </Link>
      <div>
        <h3 className="text-3xl font-extrabold leading-none">{project.title}</h3>
        <p className="mt-2 text-pretty leading-normal">{project.text}</p>
        <p className="mt-2 text-sm text-fg-secondary">{project.tech}</p>
        <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
          <Link
            to={project.page}
            className="text-link"
          >
            See {project.title}
          </Link>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-link"
            >
              {link.label}
            </a>
          ))}
        </p>
      </div>
    </li>
  )
}
