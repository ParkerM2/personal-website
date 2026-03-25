# Project Hub — Parker Manning

> Living document for tracking projects, roadmaps, ideas, and drafting content for blog posts and LinkedIn.
> Updated: 2026-03-03

---

## Completed Work

### 1. Design System (M2-UI.pen)
**Status**: Complete | **Date**: Feb 2026

Built a 122-component design system in Pencil with dark/light theming:
- **Primitives**: Button (6 variants), Input (3 states), Textarea, Badge (5 types), Tag, Card, Separator, SectionLabel, IconContainer (3 sizes)
- **Navigation**: NavLink (default/active), Nav/Default, Sidebar/Default, Breadcrumb, Pagination, Menubar, Tabs (2 styles)
- **Data Display**: Table, Chart/Bar, Calendar, Avatar (3 variants), Carousel, ScrollArea, AspectRatio (3 ratios)
- **Forms**: Checkbox (3 states), Radio (3 states), Select (2 states), Switch (3 states), Slider, Combobox, InputOTP, InputGroup, ButtonGroup, Field (default/error), Form
- **Feedback**: Alert (4 types), Progress (2), Toast (3), Tooltip (2), HoverCard, Skeleton (3), Spinner (2), EmptyState
- **Overlays**: Dialog, AlertDialog, Drawer, Sheet, DropdownMenu, ContextMenu, Popover, Collapsible (2), Resizable
- **Utility**: Kbd (3), CommandPalette, Accordion
- **Page Sections**: Hero/Home, Hero/Content, Section/FeaturedProjects, Section/TechBento, Section/Contact, Section/User, Footer, ProjectCard, ArticleCard, BentoCard, DemoCard, FeaturedPost, TimelineEntry, FilterChip (2), HeroTag
- All responsive breakpoints: Mobile (375) / Tablet (768) / 1080p / 1440p / 4K
- CSS custom properties with `color-mix()` for theme adaptation
- Token system: colors, typography, spacing, shadows, radii

**Content angle**: "How I built a 122-component design system with AI-native tooling" — covers the Pencil + Claude workflow, token architecture, and responsive design decisions.

---

### 2. Component Library Buildout
**Status**: In Progress | **Branch**: `feature/component-library-buildout`

Implementing the design system in code (React 19 + Tailwind v4):
- shadcn/ui primitives as base (Button, Input, Badge, Card, Skeleton, etc.)
- Shared UI layout primitives: Container, Section, Stack, Grid
- Feature Slice Design architecture: entities/, features/, widgets/, pages/
- TanStack Router with file-based routing (6 routes: /, /about, /projects, /blog, /demos, /contact)
- React Query for server state, Zustand for UI state
- Path aliases: `@/` pointing to `src/`

**Content angle**: "From design tokens to React components — bridging the gap between design and code"

---

### 3. Personal Dev Site — Layout & Code
**Status**: Complete | **Branch**: `feature/component-library-buildout`

Full bento-grid HomePage matching the Pencil design (node BpmLc, 1440p/Bento Dark variant):
- **Hero zone**: Name, title, badge, about items, social links, stats (55+ repos, 14 slash cmds)
- **Bento cards**: CURRENTLY (3 items), INTERESTS (3 items), GitHub Activity heatmap
- **Tech stack marquee**: 14 technologies with brand colors, infinite scroll animation
- **Featured projects**: 3 cards (claude-workflow, ADC, Syrnia Tracker)
- **Timeline**: 8 blog article previews in 2 rows
- **Contact section**: Email + socials + response note
- **Background**: 80+ decorative SVG circles with layered opacity
- **Responsive**: `min-[1700px]` breakpoint for hero row layout, horizontal scroll for narrower viewports
- **Animations**: marquee, heatmap pulse, glow effects, fade-in

All content populated from real GitHub data:
- 9 projects from GitHub repos
- 20 skills matching README tech stack
- Real company (EstateSpace), location (Jax Beach, FL), GitHub handle (@ParkerM2)

**Content angle**: "Building a developer portfolio with bento-grid design — from Pencil mockup to production React"

---

### 4. Hosting & Pipeline with Branching Strategy
**Status**: Complete | **Branch**: `feature/production-pipeline`

Full production deployment pipeline:
- **Netlify**: Free tier hosting, auto-deploy from `production` branch
- **GitHub Actions CI**: Lint + typecheck + build on push/PR to master and production
- **Branching**: `master` (dev trunk) -> `feature/*` (dev) -> `production` (triggers deploy)
- **SPA routing**: `_redirects` with catch-all fallback for TanStack Router
- **Security headers**: CSP, X-Frame-Options, HSTS, Referrer-Policy, Permissions-Policy
- **Cache strategy**: Immutable hashed assets (1yr), must-revalidate HTML
- **SEO**: robots.txt, sitemap.xml (6 routes), OG tags, Twitter Cards, canonical URL
- **Fix**: `process.env.NODE_ENV` -> `import.meta.env.PROD` for Vite compatibility

**Content angle**: "Zero to deployed — setting up a modern frontend pipeline for free with Netlify + GitHub Actions"

---

## Active Roadmap

### Near-term (This week)
- [ ] Connect Netlify to GitHub repo and set custom domain
- [ ] Merge `feature/production-pipeline` into master
- [ ] Merge `feature/component-library-buildout` into master
- [ ] Push master to production branch for first deploy
- [ ] Add project screenshot images to `/public/projects/`
- [ ] Add avatar photo to `/public/avatar.jpg`

### Short-term (This month)
- [ ] Build out About page (bio, experience timeline, philosophy)
- [ ] Build out Projects page (full listing with filtering)
- [ ] Build out Contact page (form + social links)
- [ ] Write first blog post (pick from content angles above)
- [ ] Add LinkedIn URL to siteConfig (currently `#` placeholder)
- [ ] Consider adding Twitter/X handle

### Medium-term
- [ ] Blog system (MDX or markdown files with frontmatter)
- [ ] Demos page (interactive showcases of projects)
- [ ] Dark/light theme toggle
- [ ] Analytics (Plausible or Umami — privacy-friendly, free tier)
- [ ] RSS feed for blog
- [ ] Project detail pages with full descriptions + screenshots

### Long-term / Ideas
- [ ] CLI portfolio viewer (`npx parkermanning`)
- [ ] Interactive agent orchestration demo
- [ ] Design system documentation site (Storybook or custom)
- [ ] Resume/CV page with PDF export
- [ ] Testimonials section

---

## Writing Workspace

### Blog Post Drafts

#### Draft 1: "Building a 122-Component Design System with AI"
**Target**: Blog + LinkedIn
**Hook**: Most design systems take months. With AI-native tooling, I built 122 production-ready components in weeks.
**Key points**:
- Pencil as AI-native design tool vs Figma
- Token architecture: CSS custom properties + color-mix() + Tailwind v4 @theme
- Component hierarchy: primitives -> composites -> page sections
- Dark/light theming with zero color duplication
- 5 responsive breakpoints from a single source of truth
**Status**: Outline

#### Draft 2: "Multi-Agent Workflow Orchestration for Claude Code"
**Target**: Blog + LinkedIn + Dev.to
**Hook**: What if your CI/CD pipeline included AI agents that review code, enforce architecture, and recover from crashes?
**Key points**:
- claude-workflow plugin architecture: team-leader, QA reviewer, codebase guardian
- Branch-per-task isolation with git worktrees
- JSONL event tracking for crash recovery
- 14 slash commands for structured development
- Real results: complex multi-file features shipped with automated QA
**Status**: Outline

#### Draft 3: "From Zero to Deployed — Free Frontend Pipeline"
**Target**: Blog + LinkedIn (tutorial-style)
**Hook**: A complete production pipeline for a React SPA — Netlify + GitHub Actions + security headers — total cost: $0/month.
**Key points**:
- Why Netlify over Vercel/Cloudflare/GitHub Pages
- Branching strategy: master (dev) -> production (deploy)
- Security headers that actually matter
- SPA routing gotchas with Netlify _redirects
- Cache strategy: immutable hashed assets vs must-revalidate HTML
**Status**: Outline

#### Draft 4: "Bento Grid Portfolio Design — From Mockup to React"
**Target**: Blog + LinkedIn
**Hook**: The bento grid trend isn't just aesthetic — it's a layout system that scales from mobile to 4K.
**Key points**:
- Pencil design mockup workflow
- Custom `min-[1700px]` breakpoint rationale
- SVG circle background generation (80+ elements)
- Tech stack marquee animation (CSS only)
- GitHub activity heatmap visualization
**Status**: Outline

---

### LinkedIn Post Ideas

- "Just shipped my personal portfolio — bento-grid design, 122-component design system, and zero-cost hosting. Here's the stack..." (launch announcement)
- "I built a Claude Code plugin that orchestrates multiple AI agents for feature development. 14 slash commands, crash recovery, automated QA. It's called claude-workflow." (project spotlight)
- "The difference between a good AI coding agent and a great one? Structure. Planning gates. QA cycles. Scope enforcement." (thought leadership)
- "My portfolio site costs $12/year total (domain only). Here's how I set up a production pipeline with Netlify + GitHub Actions for $0/month." (tutorial hook)
- "Solvem Probler" (bio tagline — keep it or expand?)

---

## Project Index

| Project | Stack | Status | GitHub | Live |
|---------|-------|--------|--------|------|
| claude-workflow | TS, Claude Code | Active | [repo](https://github.com/ParkerM2/create-claude-workflow) | [marketplace](https://github.com/ParkerM2/claude-workflow-marketplace) |
| Agentic Desktop Command | Electron, React, TS, Zustand | Active | [repo](https://github.com/ParkerM2/Agentic-Desktop-Command) | — |
| Personal Website | React 19, TanStack, Tailwind v4, Vite | Active | [repo](https://github.com/ParkerM2/personal-website) | parkermanning.dev (pending) |
| Syrnia Tracker | TS, Chrome Extension | Maintained | [repo](https://github.com/ParkerM2/Syrnia-Tracker) | Chrome Web Store |
| PR Review Toolkit | TS, Claude Code | Active | [repo](https://github.com/ParkerM2/pr-review-toolkit) | — |
| Agentic Terminal Wrapper | JS, Electron | Maintained | [repo](https://github.com/ParkerM2/Agentic-Terminal-Wrapper) | — |
| Manning Signs V2 | JS | Complete | [repo](https://github.com/ParkerM2/ManningSignsV2) | [manningsigns.org](https://www.manningsigns.org) |
| GameDar | JS | Complete | [repo](https://github.com/ParkerM2/GameDar) | [gamedar.netlify.app](https://gamedar.netlify.app/) |

---

## Job Search Notes

**Target roles**: Full-stack developer, frontend engineer, developer tools engineer
**Differentiators**:
- AI developer tooling experience (not just using AI — building tools for AI agents)
- Multi-agent orchestration (unique niche, growing market)
- Design system experience (design-to-code bridge)
- Production Electron desktop app experience
- Chrome extension development

**Portfolio highlights to emphasize**:
1. claude-workflow — shows systems thinking, plugin architecture, open source
2. ADC — shows full-stack scope, Electron, React, real-time integrations
3. This portfolio site — shows design sense, modern stack, attention to detail
