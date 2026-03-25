import { Link } from "@tanstack/react-router"
import {
  Badge,
  Card,
  CardContent,
  Container,
  SectionLabel,
  Separator,
  Skeleton,
} from "@/shared/ui"
import { useDemoDetailPage } from "../model/useDemoDetailPage"

export function DemoDetailPage() {
  const { demo, isLoading } = useDemoDetailPage()

  if (isLoading) {
    return (
      <Container size="lg" className="py-16">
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
            <Skeleton key={i} className="h-16 rounded-lg" />
          ))}
        </div>
        <Separator className="my-10" />
        <Skeleton className="h-24 w-full" />
        <Separator className="my-10" />
        <Skeleton className="h-40 w-full" />
      </Container>
    )
  }

  if (!demo) {
    return (
      <Container size="lg" className="py-16">
        <Link
          to="/demos"
          className="mb-8 inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg"
        >
          ← Back to Demos
        </Link>
        <div className="mt-12 text-center">
          <p className="text-lg font-semibold text-fg">Demo not found</p>
          <p className="mt-2 text-fg-secondary">
            This demo does not exist or may have been removed.
          </p>
          <Link
            to="/demos"
            className="mt-6 inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            ← Back to Demos
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container size="lg" className="py-16">
      {/* Back link */}
      <Link
        to="/demos"
        className="mb-8 inline-flex items-center gap-1 text-sm text-fg-secondary hover:text-fg"
      >
        ← Back to Demos
      </Link>

      {/* Hero */}
      <div className="mt-2">
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          {demo.title}
        </h1>
        <p className="mt-2 text-lg text-fg-secondary">{demo.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="accent">{demo.status}</Badge>
          <Badge variant="muted">{demo.category}</Badge>
        </div>
      </div>

      <Separator className="my-10" />

      {/* Metadata row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">Status</p>
            <p className="mt-1 text-xl font-semibold text-fg">{demo.status}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">
              Category
            </p>
            <p className="mt-1 text-base font-semibold text-fg">
              {demo.category}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">
              Created
            </p>
            <p className="mt-1 text-base font-semibold text-fg">
              {demo.createdAt}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="font-mono text-xs uppercase text-fg-muted">Tags</p>
            <p className="mt-1 text-base font-semibold text-fg">
              {demo.tags.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-10" />

      {/* Description */}
      <SectionLabel label="ABOUT" title="Overview" />
      <p className="mt-6 text-fg-secondary leading-relaxed">
        {demo.longDescription}
      </p>

      <Separator className="my-10" />

      {/* Features */}
      <SectionLabel label="FEATURES" title="What It Does" />
      <ul className="mt-6 flex flex-col gap-2">
        {demo.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-fg-secondary">
            <span className="mt-1 text-accent">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Separator className="my-10" />

      {/* Tech Stack */}
      <SectionLabel label="STACK" title="Technologies Used" />
      <div className="mt-6 flex flex-wrap gap-2">
        {demo.techStack.map((tech) => (
          <Badge key={tech} variant="muted">
            {tech}
          </Badge>
        ))}
      </div>

      {/* Tags */}
      {demo.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {demo.tags.map((tag) => (
            <Badge key={tag} variant="accent">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Screenshots */}
      {demo.screenshots.length > 0 && (
        <>
          <Separator className="my-10" />
          <SectionLabel label="SCREENSHOTS" title="In Action" />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {demo.screenshots.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`${demo.title} screenshot ${idx + 1}`}
                className="w-full rounded-lg border border-border object-cover"
              />
            ))}
          </div>
        </>
      )}

      <Separator className="my-10" />

      {/* Action buttons */}
      <div className="flex flex-wrap gap-4">
        <a
          href={demo.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-bg hover:bg-accent/90 transition-colors"
        >
          Live Demo →
        </a>
        <a
          href={demo.githubUrl}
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
