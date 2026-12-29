import path from "path"
import { mediaVersions } from "./scripts/media-versions"
import { staticPages } from "./scripts/static-pages"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { tanstackRouter } from "@tanstack/router-plugin/vite"

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      routesDirectory: "./src/routes",
      generatedRouteTree: "./src/routeTree.gen.ts",
    }),
    tailwindcss(),
    react(),
    staticPages(),
  ],
  define: { __MEDIA_VERSIONS__: JSON.stringify(mediaVersions()) },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react/"))
            return "vendor-react"
          if (id.includes("@tanstack/react-router")) return "vendor-router"
          if (id.includes("@tanstack/react-query")) return "vendor-query"
          if (id.includes("@radix-ui")) return "vendor-radix"
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
