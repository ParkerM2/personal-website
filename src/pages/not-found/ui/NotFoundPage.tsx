import { Link } from "@tanstack/react-router"

import { notFoundMeta } from "@/shared/config/page-meta"
import { Container } from "@/shared/ui"

export function NotFoundPage() {
  return (
    <Container
      size="md"
      className="py-24 text-center"
    >
      <title>{notFoundMeta.title}</title>
      <meta
        name="robots"
        content="noindex"
      />
      <p className="font-mono text-sm text-fg-secondary">404</p>
      <h1 className="mt-2 text-3xl font-bold text-fg">Page not found</h1>
      <p className="mt-4 text-fg-secondary">There is nothing at this address.</p>
      <Link
        to="/"
        className="mt-8 inline-block text-accent underline underline-offset-4"
      >
        Go to the home page
      </Link>
    </Container>
  )
}
