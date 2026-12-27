import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@/test/test-utils"
import { ErrorBoundary } from "./error-boundary"

// Suppress console.error for expected error boundary output
const consoleError = vi.spyOn(console, "error")

// Component that throws on render
function ThrowingComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Test render error")
  }
  return <div>Child content rendered successfully</div>
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    consoleError.mockImplementation(() => {})
  })

  it("renders children when no error occurs", () => {
    render(
      <ErrorBoundary>
        <div>Normal content</div>
      </ErrorBoundary>,
    )
    expect(screen.getByText("Normal content")).toBeInTheDocument()
  })

  it("renders custom fallback when a child throws", () => {
    render(
      <ErrorBoundary fallback={<div>Custom error fallback</div>}>
        <ThrowingComponent shouldThrow={true} />
      </ErrorBoundary>,
    )
    expect(screen.getByText("Custom error fallback")).toBeInTheDocument()
    expect(screen.queryByText("Child content rendered successfully")).not.toBeInTheDocument()
  })

  it("renders default error UI when child throws and no fallback provided", () => {
    render(
      <ErrorBoundary>
        <ThrowingComponent shouldThrow={true} />
      </ErrorBoundary>,
    )
    expect(screen.getByText("Something went wrong")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Try Again" })).toBeInTheDocument()
  })

  it("catches rendering errors from child components", () => {
    render(
      <ErrorBoundary>
        <ThrowingComponent shouldThrow={true} />
      </ErrorBoundary>,
    )
    expect(screen.queryByText("Child content rendered successfully")).not.toBeInTheDocument()
    expect(screen.getByText("Something went wrong")).toBeInTheDocument()
  })
})
