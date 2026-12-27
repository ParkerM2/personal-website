import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { QueryProvider } from "@/app/providers"
import { ThemeProvider } from "@/app/providers"
import { router } from "@/app/router"
import "@/app/styles/index.css"

// The build puts this page's title and tags in its HTML; from here on the router owns them.
document.querySelectorAll("[data-static-head]").forEach((tag) => tag.remove())

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <QueryProvider>
        <RouterProvider router={router} />
      </QueryProvider>
    </ThemeProvider>
  </StrictMode>,
)
