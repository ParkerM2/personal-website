import { Monitor, Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

import { useThemeToggle } from "../model/useThemeToggle"

const ARIA_LABELS: Record<string, string> = {
  light: "Switch to dark theme",
  dark: "Switch to system theme",
  system: "Switch to light theme",
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeToggle()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) return null

  const activeTheme = theme ?? "system"
  const ariaLabel = ARIA_LABELS[activeTheme] ?? "Toggle theme"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-2 text-fg-secondary transition-opacity hover:opacity-70"
      aria-label={ariaLabel}
    >
      {activeTheme === "light" && <Sun size={18} />}
      {activeTheme === "dark" && <Moon size={18} />}
      {activeTheme === "system" && <Monitor size={18} />}
    </button>
  )
}
