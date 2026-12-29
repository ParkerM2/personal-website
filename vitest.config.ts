import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"

import { mediaVersions } from "./scripts/media-versions"

export default defineConfig({
  plugins: [react()],
  define: { __MEDIA_VERSIONS__: JSON.stringify(mediaVersions()) },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globals: true,
    css: false,
    passWithNoTests: true,
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
})
