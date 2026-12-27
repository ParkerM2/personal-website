import { siteConfig } from "@/shared/config"
import experience from "@/shared/data/experience.json"
import projects from "@/shared/data/projects.json"
import skills from "@/shared/data/skills.json"

import { backgroundCircles } from "./backgroundCircles"

const interests = [
  "Multi-agent workflow orchestration",
  "Developer tools for AI agents",
  "Desktop apps with Electron and React",
]

export function useHomePage() {
  return {
    name: siteConfig.name,
    title: siteConfig.title,
    summary: siteConfig.description,
    facts: [`${siteConfig.title} at ${siteConfig.company}`, siteConfig.location],
    links: [
      { label: "GitHub", href: siteConfig.github },
      { label: "LinkedIn", href: siteConfig.linkedin },
    ],
    work: experience.work,
    interests,
    techStack: skills.map((skill) => skill.name),
    projects,
    backgroundCircles,
  }
}
