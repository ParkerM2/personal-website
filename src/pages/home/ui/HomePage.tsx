import type { ReactNode } from "react"
import { useRef, useState } from "react"
import { Link } from "@tanstack/react-router"

import { ContactForm } from "@/features/contact-form"
import { siteConfig } from "@/shared/config"
import home from "@/shared/data/home.json"
import type { Picture } from "@/widgets/swarm"
import { Swarm } from "@/widgets/swarm"

const SECTIONS = [
  { label: "Work", href: "#work" },
  { label: "AI", href: "#ai" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]
const linkClass = "font-bold underline decoration-2 underline-offset-4 hover:text-accent"

/** The swarm reads `data-swarm`, `data-swarm-words`, `data-swarm-stage` and `data-swarm-quiet` from this page. */
export function HomePage() {
  const root = useRef<HTMLDivElement>(null)
  const [isSent, setIsSent] = useState(false)

  return (
    <div
      ref={root}
      className="relative"
    >
      <Swarm root={root} />
      <Opening />
      <div className="relative lg:grid lg:grid-cols-2">
        <div className="px-5 sm:px-10">
          <Scene
            id="work"
            picture="house"
          >
            <h2 className="scene-title">{home.work.title}</h2>
            <p className="mt-5 text-xl leading-snug">{home.work.intro}</p>
            <Points points={home.work.points} />
            <p className="mt-6">
              <Link
                to="/estatespace"
                className={linkClass}
              >
                See the work in detail
              </Link>
            </p>
            <p className="mt-8 text-fg-secondary">{home.work.before}</p>
          </Scene>
          <Scene
            id="ai"
            picture="robots"
          >
            <h2 className="scene-title">{home.ai.title}</h2>
            <p className="mt-5 text-xl leading-snug">{home.ai.intro}</p>
            <Points points={home.ai.points} />
          </Scene>
          <section
            id="projects"
            aria-label="Side projects"
          >
            {home.projects.map((project) => (
              <Scene
                key={project.title}
                picture={project.picture as Picture}
              >
                <Project project={project} />
              </Scene>
            ))}
          </section>
          <Scene
            id="contact"
            picture="letter"
            words={isSent ? "SENT" : undefined}
          >
            <h2 className="scene-title">Write to me</h2>
            <p className="mt-5 text-xl leading-snug">
              Or find me on{" "}
              <a
                href={siteConfig.linkedin}
                className={linkClass}
              >
                LinkedIn
              </a>{" "}
              and{" "}
              <a
                href={siteConfig.github}
                className={linkClass}
              >
                GitHub
              </a>
              .
            </p>
            <div className="mt-8">
              <ContactForm onSentChange={setIsSent} />
            </div>
          </Scene>
        </div>
        <div
          data-swarm-stage="shared"
          className="sticky top-0 mr-10 hidden h-svh lg:block"
        />
      </div>
    </div>
  )
}

function Opening() {
  const [word, setWord] = useState("")
  const words = word.trim().toUpperCase()

  return (
    <section
      data-swarm-words={words === "" ? "PARKER|MANNING" : words}
      className="relative flex min-h-svh flex-col px-5 pb-8 pt-16 sm:px-10"
    >
      <div
        data-swarm-stage=""
        className="min-h-56 flex-1"
      />
      <div
        data-swarm-quiet=""
        className="mt-6 max-w-2xl"
      >
        <h1 className="scene-title">
          <span className="sr-only">{siteConfig.name}, </span>
          {siteConfig.title}
        </h1>
        <p className="mt-3 text-xl leading-snug">{home.intro}</p>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
        <nav aria-label="Sections">
          <ul className="flex flex-wrap gap-2 sm:gap-2.5">
            {SECTIONS.map((section) => (
              <li key={section.href}>
                <a
                  href={section.href}
                  className="flex h-11 items-center border-[3px] border-fg bg-bg px-2.5 font-extrabold sm:px-4 hover:bg-fg hover:text-bg"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <label
          data-swarm-quiet=""
          className="flex items-center gap-3 font-extrabold lg:ml-auto"
        >
          Give the swarm a word
          <input
            type="text"
            maxLength={10}
            value={word}
            onChange={(e) => {
              setWord(e.target.value)
            }}
            autoComplete="off"
            className="h-11 w-36 border-[3px] border-fg bg-bg-surface px-3"
          />
        </label>
      </div>
    </section>
  )
}

interface SceneProps {
  id?: string
  picture: Picture
  words?: string
  children: ReactNode
}

/** Small screens show the picture above the text; large ones share a stage beside it. */
function Scene({ id, picture, words, children }: SceneProps) {
  return (
    <section
      id={id}
      data-swarm={picture}
      data-swarm-words={words}
      className="flex max-w-xl flex-col justify-center pb-16 lg:min-h-svh lg:py-24"
    >
      <div
        data-swarm-stage=""
        className="h-[44svh] lg:hidden"
      />
      <div data-swarm-quiet="">{children}</div>
    </section>
  )
}

function Points({ points }: { points: { title: string; text: string }[] }) {
  return (
    <ul className="mt-8 flex flex-col gap-5">
      {points.map((point) => (
        <li key={point.title}>
          <h3 className="text-lg font-extrabold leading-tight">{point.title}</h3>
          <p className="mt-1 text-pretty leading-normal">{point.text}</p>
        </li>
      ))}
    </ul>
  )
}

function Project({ project }: { project: (typeof home.projects)[number] }) {
  return (
    <>
      <h2 className="scene-title">{project.title}</h2>
      <p className="mt-5 text-xl leading-snug">{project.text}</p>
      <p className="mt-4 text-fg-secondary">{project.tech}</p>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {project.links.map((link) =>
          link.href === "/syrnia" || link.href === "/brain" || link.href === "/tether" ? (
            <Link
              key={link.href}
              to={link.href}
              className={linkClass}
            >
              {link.label}
            </Link>
          ) : (
            <a
              key={link.href}
              href={link.href}
              className={linkClass}
            >
              {link.label}
            </a>
          ),
        )}
      </p>
      {project.image === undefined ? null : (
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={1600}
          height={900}
          loading="lazy"
          className="mt-8 h-auto w-full border-[3px] border-fg"
        />
      )}
    </>
  )
}
