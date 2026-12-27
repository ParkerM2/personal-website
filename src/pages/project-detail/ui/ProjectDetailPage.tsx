import { Link } from "@tanstack/react-router"
import { Badge, Card, CardContent, Container, SectionLabel, Separator, Skeleton } from "@/shared/ui"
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

  if (!project) {
    return (
      <Container
        size="lg"
        className="py-16"
      >
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg"
        >
          ← Back to Projects
        </Link>
        <div className="mt-12 text-center">
          <p className="text-lg font-semibold text-fg">Project not found</p>
          <p className="mt-2 text-fg-secondary">
            This project does not exist or may have been removed.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            ← Back to Projects
          </Link>
        </div>
      </Container>
    )
  }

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
          <Badge variant="accent">{project.status}</Badge>
          <Badge variant="muted">{project.language}</Badge>
        </div>
      </div>

      <Separator className="my-10" />

      {/* Metadata row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">Stars</p>
            <p className="mt-1 text-xl font-semibold text-fg">{project.stars}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">Commits</p>
            <p className="mt-1 text-xl font-semibold text-fg">{project.commits}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">License</p>
            <p className="mt-1 text-xl font-semibold text-fg">{project.license}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">Created</p>
            <p className="mt-1 text-base font-semibold text-fg">{project.createdAt}</p>
          </CardContent>
        </Card>
      </div>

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
