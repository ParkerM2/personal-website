import { Link } from "@tanstack/react-router"
import { Badge, Container, Separator, Skeleton } from "@/shared/ui"
import { useBlogPostPage } from "../model/useBlogPostPage"

export function BlogPostPage() {
  const { article, isLoading } = useBlogPostPage()

  return (
    <Container size="lg" className="py-16">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg transition-colors mb-10"
        >
          ← Back to Blog
        </Link>

        {isLoading && (
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <div className="flex gap-3">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-16" />
            </div>
            <Skeleton className="h-6 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        )}

        {!isLoading && !article && (
          <div className="text-center py-24">
            <h2 className="text-2xl font-bold text-fg mb-3">Article not found</h2>
            <p className="text-fg-muted mb-8">
              The article you're looking for doesn't exist or may have been moved.
            </p>
            <Link
              to="/blog"
              className="text-sm font-medium text-fg hover:text-fg-muted transition-colors underline underline-offset-4"
            >
              Browse all articles
            </Link>
          </div>
        )}

        {!isLoading && article && (
          <article>
            <header className="mb-10">
              <h1 className="text-4xl font-bold text-fg tracking-tight leading-tight mb-4">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-sm text-fg-muted font-mono">{article.date}</span>
                <span className="text-fg-muted">·</span>
                <Badge variant="accent">{article.category}</Badge>
                <span className="text-fg-muted">·</span>
                <span className="text-sm text-fg-muted font-mono">{article.readTime}</span>
              </div>
              <p className="text-lg text-fg-secondary leading-relaxed">
                {article.description}
              </p>
            </header>

            <Separator className="mb-10" />

            <div className="space-y-6">
              {article.content.map((paragraph, index) => (
                <p key={index} className="text-fg-secondary leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <Separator className="mt-12 mb-8" />

            <footer className="flex items-center gap-3">
              <span className="text-sm text-fg-muted">Filed under</span>
              <Badge variant="accent">{article.category}</Badge>
            </footer>
          </article>
        )}
      </div>
    </Container>
  )
}
