import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, act } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from './ThemeToggle'

// Mock next-themes
const mockSetTheme = vi.fn()
let mockTheme = 'dark'

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: mockTheme, setTheme: mockSetTheme }),
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

describe('ThemeToggle', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders Sun icon when theme is "light"', async () => {
    mockTheme = 'light'
    await act(async () => {
      render(<ThemeToggle />)
    })
    // When light, aria-label says "Switch to dark theme"
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
    // The lucide Sun icon renders as an svg
    expect(document.querySelector('svg')).toBeInTheDocument()
  })

  it('renders Moon icon when theme is "dark"', async () => {
    mockTheme = 'dark'
    await act(async () => {
      render(<ThemeToggle />)
    })
    expect(screen.getByRole('button', { name: 'Switch to system theme' })).toBeInTheDocument()
    expect(document.querySelector('svg')).toBeInTheDocument()
  })

  it('renders Monitor icon when theme is "system"', async () => {
    mockTheme = 'system'
    await act(async () => {
      render(<ThemeToggle />)
    })
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
    expect(document.querySelector('svg')).toBeInTheDocument()
  })

  it('clicking toggles theme from dark to system', async () => {
    mockTheme = 'dark'
    const user = userEvent.setup()
    await act(async () => {
      render(<ThemeToggle />)
    })
    const button = screen.getByRole('button', { name: 'Switch to system theme' })
    await user.click(button)
    expect(mockSetTheme).toHaveBeenCalledWith('system')
  })
})
