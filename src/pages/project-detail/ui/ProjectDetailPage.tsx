import { Link } from "@tanstack/react-router"
import { Badge, Container, SectionLabel, Separator, Skeleton } from "@/shared/ui"
import { useProjectDetailPage } from "../model/useProjectDetailPage"

export function ProjectDetailPage() {
  const { project, isLoading } = useProjectDetailPage()

  if (isLoading) {
    return (
      <Container
        size="lg"
        className="py-16"
      >
        <Skeleton className="mb-8 h-5 w-32" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-3 h-6 w-1/2" />
        <div className="mt-4 flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Separator className="my-10" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-16 rounded-lg"
            />
          ))}
        </div>
        <Separator className="my-10" />
        <Skeleton className="h-24 w-full" />
        <Separator className="my-10" />
        <Skeleton className="h-40 w-full" />
      </Container>
    )
  }

  // The route already answers an unknown project with the not-found page.
  if (!project) return null

  return (
    <Container
      size="lg"
      className="py-16"
    >
      {/* Back link */}
      <Link
        to="/projects"
        className="mb-8 inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg"
      >
        ← Back to Projects
      </Link>

      {/* Hero */}
      <div className="mt-2">
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">{project.title}</h1>
        <p className="mt-2 text-lg text-fg-secondary">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="muted">{project.language}</Badge>
        </div>
      </div>

      <Separator className="my-10" />

      {/* Metadata row */}
      <dl className="flex flex-wrap gap-x-12 gap-y-4">
        <div>
          <dt className="font-mono text-xs uppercase text-fg-secondary">License</dt>
          <dd className="mt-1 font-semibold text-fg">{project.license}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs uppercase text-fg-secondary">Started</dt>
          <dd className="mt-1 font-semibold text-fg">{project.createdAt}</dd>
        </div>
      </dl>

      <Separator className="my-10" />

      {/* Description */}
      <SectionLabel
        label="ABOUT"
        title="Overview"
      />
      <p className="mt-6 text-fg-secondary leading-relaxed">{project.description}</p>

      <Separator className="my-10" />

      {/* Features */}
      <SectionLabel
        label="FEATURES"
        title="What It Does"
      />
      <ul className="mt-6 flex flex-col gap-2">
        {project.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-fg-secondary"
          >
            <span className="mt-1 text-accent">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Separator className="my-10" />

      {/* Tech Stack */}
      <SectionLabel
        label="STACK"
        title="Technologies Used"
      />
      <div className="mt-6 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <Badge
            key={tech}
            variant="muted"
          >
            {tech}
          </Badge>
        ))}
      </div>

      {/* Tags */}
      {project.tags.length > 0 && (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="accent"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </>
      )}

      {/* Screenshots */}
      {project.screenshots.length > 0 && (
        <>
          <Separator className="my-10" />
          <SectionLabel
            label="SCREENSHOTS"
            title="In Action"
          />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.screenshots.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`${project.title} screenshot ${idx + 1}`}
                className="w-full rounded-lg border border-border object-cover"
              />
            ))}
          </div>
        </>
      )}

      <Separator className="my-10" />

      {/* GitHub link */}
      <div className="flex justify-start">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-bg-elevated px-4 py-2 text-sm font-medium text-fg hover:border-accent hover:text-accent transition-colors"
        >
          View on GitHub →
        </a>
      </div>
    </Container>
  )
}
