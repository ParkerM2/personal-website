import type { ReactNode } from "react"
import { Link } from "@tanstack/react-router"

import { siteConfig } from "@/shared/config"
import resume from "@/shared/data/resume.json"

export function ResumePage() {
  return (
    <div className="page">
      <h1 className="scene-title">Job history</h1>
      <p className="mt-4 max-w-3xl text-pretty text-xl leading-snug">{resume.intro}</p>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        <Link
          to="/estatespace"
          className="text-link"
        >
          See the EstateSpace work in detail
        </Link>
        <a
          href={siteConfig.linkedin}
          className="text-link"
        >
          LinkedIn
        </a>
        <Link
          to="/"
          hash="contact"
          className="text-link"
        >
          Write to me
        </Link>
      </p>

      <h2 className="sr-only">Jobs</h2>
      <ol className="mt-14 flex flex-col gap-12">
        {resume.jobs.map((job) => (
          <Entry
            key={job.org}
            dates={job.dates}
            title={job.role}
            org={[job.org, job.where].filter(Boolean).join(", ")}
          >
            <p className="mt-3 max-w-3xl text-pretty text-lg leading-normal">{job.text}</p>
            {job.groups.length === 0 ? null : (
              <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
                {job.groups.map((group) => (
                  <div key={group.title}>
                    <h4 className="text-lg font-extrabold leading-tight">{group.title}</h4>
                    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 marker:text-accent">
                      {group.points.map((point) => (
                        <li
                          key={point}
                          className="text-pretty leading-normal"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </Entry>
        ))}
      </ol>

      <h2 className="mt-16 text-3xl font-extrabold leading-tight">Education</h2>
      <ol className="mt-6 flex flex-col gap-8">
        {resume.education.map((item) => (
          <Entry
            key={item.org}
            dates={item.dates}
            title={item.what}
            org={item.org}
          />
        ))}
      </ol>
    </div>
  )
}

interface EntryProps {
  dates: string
  title: string
  org: string
  children?: ReactNode
}

function Entry({ dates, title, org, children }: EntryProps) {
  return (
    <li className="grid gap-x-10 gap-y-1 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <p className="pt-1 text-fg-secondary">{dates}</p>
      <div>
        <h3 className="text-2xl font-extrabold leading-tight">{title}</h3>
        <p className="font-bold">{org}</p>
        {children}
      </div>
    </li>
  )
}
