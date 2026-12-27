import { lazy, Suspense } from "react"
import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router"
import { NotFoundPage } from "@/pages/not-found"
import { Header } from "@/widgets/header"
import { Footer } from "@/widgets/footer"
import { ErrorBoundary, SkipNav } from "@/shared/ui"

const TanStackRouterDevtools = import.meta.env.PROD
  ? () => null
  : lazy(() =>
      import("@tanstack/react-router-devtools").then((res) => ({
        default: res.TanStackRouterDevtools,
      })),
    )

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  return (
    <>
      <HeadContent />
      <div className="flex min-h-screen flex-col bg-bg">
        <SkipNav />
        <Header />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1"
        >
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
        <Footer />
        <Suspense>
          <TanStackRouterDevtools />
        </Suspense>
      </div>
    </>
  )
}
