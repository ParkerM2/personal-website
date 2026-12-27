import { Card, CardContent, Container, SectionLabel, Separator } from "@/shared/ui"
import { SkillsGrid } from "@/widgets/skills-grid"

import { useAboutPage } from "../model/useAboutPage"

interface Entry {
  role: string
  org: string
  period: string
  description?: string
  highlights?: string[]
}

export function AboutPage() {
  const { name, title, bio, work, education } = useAboutPage()

  return (
    <Container
      size="lg"
      className="py-16"
    >
      <h1 className="text-3xl font-bold text-fg">{name}</h1>
      <p className="mt-1 font-mono text-base text-accent">{title}</p>
      <p className="mt-4 max-w-2xl text-fg-secondary">{bio}</p>

      <Separator className="my-10" />
      <SectionLabel
        label="EXPERIENCE"
        title="Work history"
      />
      <EntryList entries={work} />

      <Separator className="my-10" />
      <SectionLabel
        label="EDUCATION"
        title="Education"
      />
      <EntryList entries={education} />

      <Separator className="my-10" />
      <SectionLabel
        label="SKILLS"
        title="Technologies and tools"
      />
      <div className="mt-8">
        <SkillsGrid />
      </div>
    </Container>
  )
}

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="mt-8 flex flex-col gap-4">
      {entries.map((entry) => (
        <li key={entry.role + entry.org}>
          <Card>
            <CardContent className="pt-4">
              <p className="font-semibold text-fg">{entry.role}</p>
              <p className="text-fg-secondary">{entry.org}</p>
              <p className="font-mono text-xs text-fg-secondary">{entry.period}</p>
              {entry.description === undefined ? null : (
                <p className="mt-2 text-sm text-fg-secondary">{entry.description}</p>
              )}
              {entry.highlights === undefined ? null : (
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-fg-secondary">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}
