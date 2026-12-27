import { Link } from "@tanstack/react-router"
import { Github } from "lucide-react"

import { Badge, Button, Card, CardContent, CardFooter } from "@/shared/ui"

import type { Project } from "../model/types"

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card className={className}>
      <CardContent className="pt-4">
        <Link
          to="/projects/$projectSlug"
          params={{ projectSlug: project.slug }}
          className="text-base font-semibold text-fg hover:text-accent"
        >
          {project.title}
        </Link>
        <p className="mt-1 text-sm text-fg-secondary">{project.description}</p>
        {project.tags.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="muted"
              >
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="ghost"
          size="sm"
          asChild
        >
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github className="mr-1.5 h-3.5 w-3.5" />
            GitHub
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
