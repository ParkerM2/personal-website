import { createRouter } from "@tanstack/react-router"
import { routeTree } from "@/routeTree.gen"

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  // The pages scroll smoothly to their own links; a new page opens where it should be.
  scrollRestorationBehavior: "instant",
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
