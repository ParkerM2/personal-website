# Architecture — Personal Website

## Stack

- **Framework**: React 19 + TypeScript
- **Build**: Vite
- **Routing**: TanStack Router (file-based)
- **Styling**: Tailwind CSS v4 with CSS custom properties
- **UI Primitives**: shadcn/ui (Radix-based) in `src/shared/ui/`
- **State**: Zustand (UI state), React Query (server state)
- **Deploy**: Netlify (auto-deploy from `production` branch)
- **CI**: GitHub Actions (lint + typecheck + build on push/PR)

## Architecture Pattern — Feature Slice Design

```
src/
├── app/              # App-level providers, styles, entry config
│   ├── providers/    # React context providers
│   └── styles/       # Global CSS, Tailwind theme
├── entities/         # Domain models (project, skill)
│   └── <entity>/
│       ├── api/      # Data fetching
│       ├── model/    # Types, stores, constants
│       └── ui/       # Entity-specific components
├── features/         # User-facing features (theme-toggle)
│   └── <feature>/
│       ├── model/
│       └── ui/
├── lib/              # Shared utilities (cn, formatters)
├── pages/            # Page-level components
│   └── <page>/
│       ├── model/    # Page data, constants
│       └── ui/       # Page UI components
├── routes/           # TanStack Router route definitions
├── shared/
│   ├── config/       # Site config (siteConfig, nav items)
│   ├── data/         # Static data (projects, skills, articles)
│   └── ui/           # 50+ shadcn/ui primitives
└── widgets/          # Composite UI blocks (hero, header, footer, cards)
    └── <widget>/
        ├── model/    # Widget-specific logic
        └── ui/       # Widget components
```

## Key Conventions

- **Imports**: Use `@/` path alias (maps to `src/`)
- **Components**: Named exports, one component per file
- **Styling**: Tailwind utility classes + `cn()` helper for conditional classes
- **Data flow**: Static data in `shared/data/` → page models → widget props
- **Routing**: File-based routes in `src/routes/`, generated tree in `routeTree.gen.ts`

## Branching

- `master` — development trunk
- `production` — triggers Netlify deploy
- `feature/*` — feature branches off master

## Pages

| Route | Page | Status |
|-------|------|--------|
| `/` | Home (bento grid) | Complete |
| `/about` | About | Scaffold |
| `/projects` | Projects listing | Scaffold |
| `/projects/$slug` | Project detail | Scaffold |
| `/blog` | Blog listing | Scaffold |
| `/blog/$slug` | Blog post | Scaffold |
| `/demos` | Demos listing | Scaffold |
| `/demos/$slug` | Demo detail | Scaffold |
| `/contact` | Contact | Scaffold |
