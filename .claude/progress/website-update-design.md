# Feature Design: Website Content Update & Detail Pages

**Author**: /new-plan
**Created**: 2026-03-25
**Status**: READY FOR IMPLEMENTATION
**Workflow Mode**: standard
**Research**: `.claude/progress/website-state-research.md`, `.claude/progress/github-profile-research.md`

---

## 1. Overview

This feature fills the content gaps identified by the deep-research phase. The portfolio now features exactly 3 projects (claude-workflow, Agentic Desktop Command, Syrnia Tracker). This plan: (1) builds the ProjectDetailPage with real README data from GitHub research, (2) builds the BlogPostPage with article content, (3) adds an ErrorBoundary component and integrates it into the root layout, (4) fixes homepage stats and stale data (repo count, slash command count, avatar URL), and (5) updates the outdated ARCHITECTURE.md.

The demos pages are **out of scope** — no demo content exists yet. Contact form validation is **out of scope** — no backend to submit to.

## 2. Requirements

### Functional Requirements
- ProjectDetailPage (`/projects/$slug`) renders full project details: title, description, tags, tech stack, features list, GitHub link, screenshots/images, and metadata (stars, commits, license)
- BlogPostPage (`/blog/$slug`) renders article content with title, date, category, reading time, and markdown-style body
- ErrorBoundary catches React render errors and shows a friendly fallback UI
- Homepage stats updated: "55+" → "56", "14 Slash Cmds" → "8 Slash Cmds", claude-workflow description fixed
- Avatar URL set to GitHub avatar: `https://avatars.githubusercontent.com/u/67211514?v=4`
- ARCHITECTURE.md page statuses updated to reflect reality

### Non-Functional Requirements
- All pages responsive (mobile-first, matches existing Tailwind breakpoints)
- Follow existing FSD architecture patterns (page/model/ui split)
- Use existing shared UI components (Container, SectionLabel, Card, Badge, etc.)
- TypeScript strict mode compliance
- Pass lint + typecheck + build

### Out of Scope
- Demo pages (no content)
- Contact form validation / backend
- Test suite
- Blog CMS / MDX integration
- Image optimization pipeline

## 3. Architecture

### Selected Approach

Extend the existing data-driven pattern: add rich project detail data as a new JSON file, add article content data, create page components that consume this data via TanStack Query hooks. The ErrorBoundary is a new shared UI primitive following existing component conventions.

### Data Model

**New file: `src/shared/data/project-details.json`**

Extended project data keyed by slug, containing fields the detail page needs beyond what `projects.json` provides:

```typescript
interface ProjectDetail {
  slug: string
  title: string
  tagline: string
  description: string        // Full multi-paragraph description
  tags: string[]
  githubUrl: string
  demoUrl: string
  imageUrl: string
  license: string
  stars: number
  commits: number
  language: string
  created: string            // ISO date
  lastUpdated: string        // ISO date
  features: string[]         // Bullet-point feature list
  techStack: { name: string; role: string }[]
  architecture?: string      // Brief architecture description
  screenshots: string[]      // URLs to screenshot images
  status: string             // "Active" | "Maintained" | "Complete"
}
```

**New file: `src/shared/data/articles.json`**

Article content data (replaces hardcoded arrays in useBlogPage and useHomePage):

```typescript
interface Article {
  slug: string
  title: string
  description: string
  date: string
  category: string
  readTime: string
  content: string[]          // Array of paragraphs (simple string content)
  tags: string[]
}
```

### Integration Points

- `projectApi.ts` gains a `bySlugDetail()` query option that reads from `project-details.json`
- `ProjectDetailPage` uses `useParams()` from TanStack Router to get the slug, then queries detail data
- `BlogPostPage` uses `useParams()` to get the slug, then queries article data
- `ErrorBoundary` wraps `<Outlet />` in `__root.tsx`
- Homepage `useHomePage.ts` stats corrected inline

## 4. Task Breakdown

---

### Task #1: Create extended project detail data and article data

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: MEDIUM
**Context budget**: ~14,000 tokens (files: 6)

**Description**:
Create the extended data files that the detail pages will consume. Use the research findings from `.claude/progress/github-profile-research.md` sections 3.1 (claude-workflow), 3.2 (ADC), and 3.3 (Syrnia Tracker) to populate real project details. Create article data from the existing hardcoded articles in `useBlogPage.ts` and `useHomePage.ts`, adding simple paragraph content for each.

Also extend `projectApi.ts` with a `bySlugDetail()` query option and create a new `articleApi.ts` for article queries.

**Files to Create**:
- `src/shared/data/project-details.json` — Rich detail data for 3 projects (from GitHub research)
- `src/shared/data/articles.json` — Article data with content paragraphs
- `src/entities/article/model/types.ts` — Article type definition
- `src/entities/article/api/articleApi.ts` — TanStack Query options for articles (all, bySlug)
- `src/entities/article/index.ts` — Barrel export

**Files to Modify**:
- `src/entities/project/model/types.ts` — Add `ProjectDetail` interface
- `src/entities/project/api/projectApi.ts` — Add `bySlugDetail()` query option reading from project-details.json
- `src/shared/data/index.ts` — Export new data files if needed

**Files to Read for Context**:
- `src/entities/project/api/projectApi.ts` — Existing query pattern to follow
- `src/entities/project/model/types.ts` — Existing Project interface
- `src/shared/data/projects.json` — Current project data (3 projects)
- `src/pages/blog/model/useBlogPage.ts` — Existing article structure to match
- `src/pages/home/model/useHomePage.ts` — Timeline articles to align with
- `.claude/progress/github-profile-research.md` — Real project data source

**Acceptance Criteria**:
- [ ] `project-details.json` has entries for all 3 projects with real data from research
- [ ] `articles.json` has 8 articles matching the existing timeline articles from useHomePage
- [ ] `projectApi.bySlugDetail(slug)` returns a ProjectDetail for a valid slug
- [ ] `articleApi.bySlug(slug)` returns an Article for a valid slug
- [ ] All new types are properly exported
- [ ] Automated checks pass (lint, typecheck, build)

**Implementation Notes**:
- Follow the exact pattern in `projectApi.ts`: use `queryOptions()` with `staleTime: Infinity`
- claude-workflow: 4 stars, 156 commits, MIT, JavaScript, v3.0.0, 8 slash commands, 3 agent types
- ADC: 5 stars, 337 commits, AGPL-3.0, TypeScript, 29 services, 27 agents, Electron 39
- Syrnia Tracker: 0 stars, 56 commits, MIT, TypeScript, Chrome Extension, 9 screenshots available
- Screenshot URLs for Syrnia Tracker are in the research report section 3.3
- Article content should be 3-5 paragraphs of placeholder text per article (real blog content will come later)

---

### Task #2: Create ErrorBoundary shared component

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: LOW
**Context budget**: ~12,000 tokens (files: 4)

**Description**:
Create a reusable React ErrorBoundary component following the existing shared/ui conventions. Should catch render errors, display a friendly fallback with the site's design tokens, and offer a "Try Again" button that resets the error state.

**Files to Create**:
- `src/shared/ui/error-boundary/error-boundary.tsx` — ErrorBoundary class component
- `src/shared/ui/error-boundary/index.ts` — Barrel export

**Files to Modify**:
- `src/shared/ui/index.ts` — Add ErrorBoundary to shared UI exports

**Files to Read for Context**:
- `src/shared/ui/empty-state/empty-state.tsx` — Similar fallback UI pattern
- `src/shared/ui/button/button.tsx` — Button component for "Try Again"
- `src/shared/ui/container/container.tsx` — Container for layout
- `src/app/styles/index.css` — Design tokens (colors, spacing)

**Acceptance Criteria**:
- [ ] ErrorBoundary is a class component with `componentDidCatch` and `getDerivedStateFromError`
- [ ] Fallback shows centered message with heading, description, and retry button
- [ ] Accepts optional `fallback` prop for custom fallback UI
- [ ] Uses existing design tokens (`text-fg`, `bg-bg`, `text-accent`)
- [ ] Exported from `@/shared/ui`
- [ ] Automated checks pass (lint, typecheck, build)

**Implementation Notes**:
- Must be a class component (React error boundaries don't support hooks)
- Follow the exact folder/file naming convention: `error-boundary/error-boundary.tsx` + `index.ts`
- Keep it simple — no logging service integration needed

---

### Task #3: Build ProjectDetailPage

**Agent**: general-purpose
**Wave**: 2
**Blocked by**: Task #1
**Estimated complexity**: MEDIUM
**Context budget**: ~16,000 tokens (files: 8)

**Description**:
Replace the ProjectDetailPage stub with a full detail page. Uses the route param `$projectSlug` to load project detail data via TanStack Query. Layout: hero section with gradient + title, metadata row (stars, commits, language, license), full description, features list, tech stack badges, screenshot gallery (if available), and GitHub/demo links.

**Files to Modify**:
- `src/pages/project-detail/ui/ProjectDetailPage.tsx` — Full page implementation
- `src/pages/project-detail/model/useProjectDetailPage.ts` — Hook that fetches project detail by slug from route params
- `src/pages/project-detail/index.ts` — Ensure proper exports
- `src/routes/projects/$projectSlug.tsx` — May need route loader or param extraction

**Files to Read for Context**:
- `src/pages/about/ui/AboutPage.tsx` — Page layout pattern (Container + SectionLabel + Cards)
- `src/entities/project/ui/ProjectCard.tsx` — Existing project card styling
- `src/pages/projects/model/useProjectsPage.ts` — TanStack Query usage pattern
- `src/shared/ui/card/card.tsx` — Card compound component
- `src/shared/ui/badge/badge.tsx` — Badge component for tags
- `src/shared/ui/container/container.tsx` — Container wrapper
- `src/entities/project/model/types.ts` — ProjectDetail type (from Task #1)
- `src/entities/project/api/projectApi.ts` — bySlugDetail query (from Task #1)

**Acceptance Criteria**:
- [ ] Page renders full project details for all 3 slugs: `create-claude-workflow`, `agentic-desktop-command`, `syrnia-tracker`
- [ ] Route param extraction works correctly via `useParams()`
- [ ] Shows loading skeleton while data loads
- [ ] Shows friendly message if slug not found
- [ ] Layout uses Container, SectionLabel, Card, Badge components
- [ ] Fully responsive (mobile stack, desktop side-by-side where appropriate)
- [ ] "Back to Projects" navigation link at top
- [ ] GitHub button links to correct repo URL
- [ ] Automated checks pass (lint, typecheck, build)

**Implementation Notes**:
- Use `Route.useParams()` from TanStack Router (not React Router's useParams)
- Pattern: `const { projectSlug } = Route.useParams()` in the route file, pass to page
- Or access params inside the page model hook
- Follow AboutPage layout: Container size="lg", SectionLabel for each section
- Use existing Badge component for tags and tech stack
- Use Card components for feature sections
- Reference `useProjectsPage.ts` for TanStack Query pattern

---

### Task #4: Build BlogPostPage

**Agent**: general-purpose
**Wave**: 2
**Blocked by**: Task #1
**Estimated complexity**: MEDIUM
**Context budget**: ~14,000 tokens (files: 7)

**Description**:
Replace the BlogPostPage stub with an article reader page. Uses the route param `$postSlug` to load article data. Layout: article header (title, date, category, read time), content body (rendered paragraphs), tag list, and "Back to Blog" link.

**Files to Modify**:
- `src/pages/blog-post/ui/BlogPostPage.tsx` — Full page implementation
- `src/pages/blog-post/model/useBlogPostPage.ts` — Hook that fetches article by slug
- `src/pages/blog-post/index.ts` — Ensure proper exports
- `src/routes/blog/$postSlug.tsx` — May need param extraction

**Files to Read for Context**:
- `src/pages/blog/ui/BlogPage.tsx` — Blog list page pattern
- `src/pages/blog/model/useBlogPage.ts` — Article data structure
- `src/widgets/article-card/ui/ArticleCard.tsx` — Article card styling
- `src/pages/about/ui/AboutPage.tsx` — Page layout pattern
- `src/entities/article/api/articleApi.ts` — Article query (from Task #1)
- `src/entities/article/model/types.ts` — Article type (from Task #1)

**Acceptance Criteria**:
- [ ] Page renders article content for valid slugs
- [ ] Shows loading state while data loads
- [ ] Shows friendly message if slug not found
- [ ] Article header: title, date, category badge, reading time
- [ ] Content body: paragraphs with proper typography
- [ ] "Back to Blog" link at top
- [ ] Responsive layout
- [ ] Automated checks pass (lint, typecheck, build)

**Implementation Notes**:
- Use `Route.useParams()` pattern from TanStack Router
- Content is string[] of paragraphs — render each as a `<p>` with `text-fg-secondary` styling
- Use `prose`-like typography: max-width, line-height, paragraph spacing
- Match ArticleCard styling for consistency (same category badge, date format)

---

### Task #5: Fix homepage data + integrate ErrorBoundary + update ARCHITECTURE.md

**Agent**: general-purpose
**Wave**: 3
**Blocked by**: Task #2
**Estimated complexity**: LOW
**Context budget**: ~14,000 tokens (files: 6)

**Description**:
Fix stale data on the homepage, integrate the ErrorBoundary into the root layout, and update ARCHITECTURE.md to reflect current page statuses.

**Specific fixes in `useHomePage.ts`**:
- Stats: `"55+"` → `"56"`, `"14"` (Slash Cmds) → `"8"`
- Project description: remove "14 slash commands" → "8 slash commands"
- Avatar URL: keep `/avatar.jpg` but also note the GitHub fallback URL as a comment

**Root layout integration**:
- Wrap `<Outlet />` in the ErrorBoundary in `__root.tsx`

**ARCHITECTURE.md updates**:
- About: Scaffold → Built
- Projects listing: Scaffold → Built
- Blog listing: Scaffold → Built
- Contact: Scaffold → Built
- Project detail: Scaffold → Built (after this feature)
- Blog post: Scaffold → Built (after this feature)
- Demos: keep as Scaffold

**Files to Modify**:
- `src/pages/home/model/useHomePage.ts` — Fix stats, project description, avatar URL comment
- `src/routes/__root.tsx` — Wrap Outlet with ErrorBoundary
- `.claude/docs/ARCHITECTURE.md` — Update page status table

**Files to Read for Context**:
- `src/pages/home/model/useHomePage.ts` — Current data to fix
- `src/routes/__root.tsx` — Current root layout
- `.claude/docs/ARCHITECTURE.md` — Current stale content
- `src/shared/ui/error-boundary/error-boundary.tsx` — ErrorBoundary component (from Task #2)

**Acceptance Criteria**:
- [ ] Homepage stats show "56" repos and "8" slash commands
- [ ] Project card description no longer mentions "14"
- [ ] ErrorBoundary wraps the Outlet in root layout
- [ ] ARCHITECTURE.md page statuses match reality
- [ ] Automated checks pass (lint, typecheck, build)

**Implementation Notes**:
- Import ErrorBoundary from `@/shared/ui` in __root.tsx
- Wrap just `<Outlet />`, not the Header/Footer (so navigation works even on error)
- In ARCHITECTURE.md, update the table AND the "State" mention if Zustand is incorrect (research shows React Query only, no Zustand used)

---

## 5. Wave Plan

### Wave 1: Foundation (no blockers)
- **Task #1**: Extended project detail data + article data + API hooks
- **Task #2**: ErrorBoundary shared component

*Tasks #1 and #2 touch completely different files — run in parallel.*

### Wave 2: Detail Pages (blocked by Wave 1)
- **Task #3**: ProjectDetailPage (blocked by Task #1)
- **Task #4**: BlogPostPage (blocked by Task #1)

*Tasks #3 and #4 touch completely different page directories — run in parallel.*

### Wave 3: Polish (blocked by Wave 2 for ErrorBoundary)
- **Task #5**: Homepage fixes + ErrorBoundary integration + ARCHITECTURE.md

*Single task — runs alone. Blocked by Task #2 (needs ErrorBoundary component).*

### Dependency Graph

```
#1 Data Layer ──────┬──> #3 ProjectDetailPage ──┐
                    │                            ├──> #5 Polish & Integration
#2 ErrorBoundary ──┬┴──> #4 BlogPostPage ───────┘
                   └────────────────────────────────> #5 (ErrorBoundary in root)
```

### Parallel Opportunities

| Wave | Parallel Tasks | Why Safe |
|------|---------------|----------|
| Wave 1 | #1 + #2 | Zero file overlap (data layer vs UI component) |
| Wave 2 | #3 + #4 | Zero file overlap (project-detail/ vs blog-post/) |

## 6. File Ownership Matrix

| File | Task |
|------|------|
| `src/shared/data/project-details.json` | #1 (create) |
| `src/shared/data/articles.json` | #1 (create) |
| `src/entities/article/model/types.ts` | #1 (create) |
| `src/entities/article/api/articleApi.ts` | #1 (create) |
| `src/entities/article/index.ts` | #1 (create) |
| `src/entities/project/model/types.ts` | #1 (modify) |
| `src/entities/project/api/projectApi.ts` | #1 (modify) |
| `src/shared/ui/error-boundary/error-boundary.tsx` | #2 (create) |
| `src/shared/ui/error-boundary/index.ts` | #2 (create) |
| `src/shared/ui/index.ts` | #2 (modify) |
| `src/pages/project-detail/ui/ProjectDetailPage.tsx` | #3 (modify) |
| `src/pages/project-detail/model/useProjectDetailPage.ts` | #3 (modify) |
| `src/routes/projects/$projectSlug.tsx` | #3 (modify) |
| `src/pages/blog-post/ui/BlogPostPage.tsx` | #4 (modify) |
| `src/pages/blog-post/model/useBlogPostPage.ts` | #4 (modify) |
| `src/routes/blog/$postSlug.tsx` | #4 (modify) |
| `src/pages/home/model/useHomePage.ts` | #5 (modify) |
| `src/routes/__root.tsx` | #5 (modify) |
| `.claude/docs/ARCHITECTURE.md` | #5 (modify) |

**Conflicts: NONE** — every file is owned by exactly one task.

## 7. Context Budget

| Task | Formula | Estimate |
|------|---------|----------|
| #1 Data + APIs | 8,000 + 6×1,000 + 3,000 | ~17,000 tokens |
| #2 ErrorBoundary | 8,000 + 4×1,000 + 3,000 | ~15,000 tokens |
| #3 ProjectDetailPage | 8,000 + 8×1,000 + 3,000 | ~19,000 tokens |
| #4 BlogPostPage | 8,000 + 7×1,000 + 3,000 | ~18,000 tokens |
| #5 Polish | 8,000 + 6×1,000 + 3,000 | ~17,000 tokens |

All tasks under the ~20,000 threshold. Task #3 is close but acceptable.

## 8. Risk Assessment

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| TanStack Router param extraction differs from expected | Low | Medium | Agent reads existing route files for pattern |
| Project detail data too large for JSON | Low | Low | 3 projects is minimal data |
| ErrorBoundary doesn't catch async errors | Medium | Low | Document limitation — only catches render errors |

### Scope Risks

| Risk | Mitigation |
|------|----------|
| Blog content is placeholder (not real articles) | Acceptance criteria explicitly allows placeholder paragraphs |
| Screenshot URLs may break (GitHub user-attachments) | Use as-is, can be replaced later with local assets |

### Integration Risks

| Risk | Mitigation |
|------|----------|
| Task #3/#4 depend on Task #1 types | Wave ordering enforces this — Wave 2 blocked by Wave 1 |
| ErrorBoundary integration may break lazy imports | Keep ErrorBoundary above Outlet, below Suspense |

## 9. QA Strategy

### Per-Task Checks
- All tasks: lint, typecheck, build must pass
- Page tasks (#3, #4): verify route navigation works for all valid slugs
- Data task (#1): verify all query options return expected data shapes
- ErrorBoundary (#2): verify fallback renders when error is thrown

### Feature-Specific Checks
- [ ] Navigate to `/projects/create-claude-workflow` — renders full detail
- [ ] Navigate to `/projects/agentic-desktop-command` — renders full detail
- [ ] Navigate to `/projects/syrnia-tracker` — renders full detail
- [ ] Navigate to `/projects/nonexistent` — shows not-found message
- [ ] Navigate to `/blog/building-design-system` — renders article
- [ ] Navigate to `/blog/nonexistent` — shows not-found message
- [ ] Homepage shows "56" repos and "8" slash commands
- [ ] ErrorBoundary catches errors without breaking header/footer
- [ ] All pages responsive at 375px, 768px, 1024px, 1440px

### Guardian Focus Areas
- No new dependencies added (all using existing packages)
- File ownership clean (no cross-task file modifications)
- Import paths use `@/` alias consistently
- No `any` types in new code

## 10. Implementation Notes

**Patterns to follow**:
- Page hook pattern: `useXxxPage()` returns all data, page component is pure render
- Query pattern: `queryOptions({ queryKey: [...], queryFn: () => ..., staleTime: Infinity })`
- Layout pattern: `<Container size="lg" className="py-16">` → `<SectionLabel>` → content
- Card pattern: Card → CardContent → title/description/tags
- Badge pattern: `<Badge variant="accent">` for categories, `<Badge variant="muted">` for tags
- Navigation: `<Link to="/projects" className="...">← Back to Projects</Link>` (TanStack Link)
- Route params: `const { projectSlug } = Route.useParams()` inside the route component, or pass as prop to page

**Data from research to use**:
- claude-workflow: 4 stars, 156 commits, MIT, 8 slash commands, 3 agents, v3.0.0, created 2026-02-13
- ADC: 5 stars, 337 commits, AGPL-3.0, 29 services, 27 agents, Electron 39 + React 19, created 2026-02-12
- Syrnia Tracker: 56 commits, MIT, Chrome Extension, React 19, TanStack Query, Recharts, 9 screenshots, created 2025-06-13
- Syrnia screenshot URLs listed in `.claude/progress/github-profile-research.md` section 3.3
