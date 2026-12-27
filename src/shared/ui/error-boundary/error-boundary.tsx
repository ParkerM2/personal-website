import { Component } from "react"
import type { ErrorInfo, ReactNode } from "react"
import { Button } from "@/shared/ui/button"
import { Container } from "@/shared/ui/container"

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("ErrorBoundary caught an error:", error, info)
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null })
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback != null) {
        return this.props.fallback
      }

      return (
        <Container size="sm">
          <div className="flex min-h-[40vh] flex-col items-center justify-center py-12 text-center">
            <h2 className="font-display text-xl font-semibold text-fg">Something went wrong</h2>
            <p className="mt-2 text-sm text-fg-secondary max-w-sm">
              An unexpected error occurred. You can try again or refresh the page.
            </p>
            <div className="mt-6">
              <Button
                variant="primary"
                size="md"
                onClick={this.handleReset}
              >
                Try Again
              </Button>
            </div>
          </div>
        </Container>
      )
    }

    return this.props.children
  }
}

export { ErrorBoundary }
export type { ErrorBoundaryProps }
