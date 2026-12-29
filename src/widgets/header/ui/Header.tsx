import { Link, useLocation } from "@tanstack/react-router"

import { ThemeToggle } from "@/features/theme-toggle"
import { siteConfig } from "@/shared/config"

export function Header() {
  const isHome = useLocation({ select: (location) => location.pathname === "/" })

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-16 items-center justify-between px-5 sm:px-10">
      {/* On the home page the swarm writes the name. */}
      {isHome ? (
        <span />
      ) : (
        <Link
          to="/"
          className="text-lg font-extrabold underline-offset-4 hover:underline"
        >
          {siteConfig.name}
        </Link>
      )}
      <ThemeToggle />
    </header>
  )
}
