import type { ReactNode } from "react"
import { Link } from "@tanstack/react-router"

import { useHomePage } from "../model/useHomePage"
import { CircleBackground } from "./CircleBackground"

const linkClass = "font-mono text-[15px] font-medium text-accent hover:opacity-80"
const projectCardClass =
  "flex h-full flex-col gap-2 rounded-lg border border-border bg-bg-surface p-5 transition-colors hover:border-accent/50"

export function HomePage() {
  const page = useHomePage()

  return (
    <div className="relative overflow-x-hidden">
      <CircleBackground circles={page.backgroundCircles} />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 md:px-10">
        <section className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold leading-[1.1] text-fg sm:text-[44px]">{page.name}</h1>
          <p className="text-lg text-fg-secondary sm:text-xl">{page.title}</p>
          <p className="max-w-2xl text-fg-secondary">{page.summary}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-fg-secondary">
            {page.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="flex items-center gap-6">
            {page.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={linkClass}
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/contact"
              className={linkClass}
            >
              Contact
            </Link>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <Panel title="Experience">
            <ul className="flex flex-col gap-3">
              {page.work.map((job) => (
                <li key={job.org}>
                  <p className="text-fg">
                    {job.role}, {job.org}
                  </p>
                  <p className="font-mono text-xs text-fg-secondary">{job.period}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className={linkClass}
            >
              Full history
            </Link>
          </Panel>
          <Panel title="Interests">
            <ul className="flex flex-col gap-3 text-fg">
              {page.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </Panel>
        </div>

        <TechStackMarquee names={page.techStack} />

        <section aria-labelledby="home-projects">
          <h2
            id="home-projects"
            className="mb-4 font-mono text-xs font-bold uppercase tracking-[3px] text-accent"
          >
            Projects
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            <li>
              <Link
                to="/syrnia"
                className={projectCardClass}
              >
                <h3 className="font-semibold text-fg">Syrnia Client</h3>
                <p className="text-[15px] text-fg-secondary">
                  A desktop client for a browser game that keeps and charts everything you do in it.
                </p>
              </Link>
            </li>
            {page.projects.map((project) => (
              <li key={project.slug}>
                <Link
                  to="/projects/$projectSlug"
                  params={{ projectSlug: project.slug }}
                  className={projectCardClass}
                >
                  <h3 className="font-semibold text-fg">{project.title}</h3>
                  <p className="text-[15px] text-fg-secondary">{project.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border bg-bg-surface p-6">
      <h2 className="font-mono text-xs font-bold uppercase tracking-[3px] text-accent">{title}</h2>
      {children}
    </section>
  )
}

/** The list runs twice so the loop has no gap; the second run is hidden from screen readers. */
function TechStackMarquee({ names }: { names: string[] }) {
  return (
    <section
      className="overflow-hidden py-3"
      aria-label="Technologies"
    >
      <div className="animate-marquee flex w-max gap-6">
        {[false, true].map((isCopy) => (
          <ul
            key={String(isCopy)}
            className="flex gap-6"
            aria-hidden={isCopy}
          >
            {names.map((name) => (
              <li
                key={name}
                className="shrink-0 border-2 border-accent bg-bg-elevated px-3.5 py-1.5 font-mono text-[15px] text-fg-secondary"
              >
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
