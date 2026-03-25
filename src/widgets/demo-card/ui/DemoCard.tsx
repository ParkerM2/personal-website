import { Link } from "@tanstack/react-router"
import { Badge, Card, CardContent } from "@/shared/ui"
import { cn } from "@/lib/utils"

interface DemoCardProps {
  title: string
  description: string
  category: string
  tags: string[]
  slug: string
  imageUrl: string
  className?: string
}

export function DemoCard({
  title,
  description,
  category,
  tags,
  slug,
  imageUrl,
  className,
}: DemoCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="relative h-48 bg-bg-elevated">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-bg-elevated" />
        <div className="absolute left-3 top-3">
          <Badge variant="accent">{category}</Badge>
        </div>
      </div>
      <CardContent className="pt-4">
        <Link
          to="/demos/$demoSlug"
          params={{ demoSlug: slug }}
          className="block text-lg font-semibold text-fg transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {title}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-fg-secondary">
          {description}
        </p>
        {tags.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} variant="muted">
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
