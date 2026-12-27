import { Badge } from "@/shared/ui"
import type { Skill } from "@/entities/skill"
import skillsData from "@/shared/data/skills.json"

const categoryLabels: Record<string, string> = {
  language: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools",
  ai: "AI engineering",
}

const categoryOrder = ["language", "frontend", "backend", "tools", "ai"]

function groupSkills(skills: Skill[]): { category: string; skills: string[] }[] {
  const grouped: Record<string, string[]> = {}
  for (const skill of skills) {
    if (!grouped[skill.category]) {
      grouped[skill.category] = []
    }
    grouped[skill.category].push(skill.name)
  }
  return categoryOrder
    .filter((cat) => grouped[cat])
    .map((cat) => ({
      category: categoryLabels[cat] ?? cat,
      skills: grouped[cat],
    }))
}

const skillGroups = groupSkills(skillsData as Skill[])

export function SkillsGrid() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.category}>
          <p className="mb-3 font-mono text-sm uppercase tracking-wide text-fg-muted">
            {group.category}
          </p>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <Badge
                key={skill}
                variant="muted"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
