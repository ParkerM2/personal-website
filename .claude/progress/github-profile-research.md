# Research Report: GitHub Profile & Projects — Gap Fill

**Author**: /deep-research (5-agent parallel investigation)
**Date**: 2026-03-24
**Status**: COMPLETE
**Research question**: What real data exists on ParkerM2's GitHub profile and pinned projects to fill content gaps in the portfolio site?
**Prior research**: `.claude/progress/website-state-research.md` identified empty `imageUrl` fields, missing project details, and stub detail pages.
**Criteria met**: Yes — profile data, all 9 project repos researched, screenshots/assets catalogued, career timeline mapped.

---

## Executive Summary

Parker Manning (ParkerM2) has **56 public repos**, **25 followers**, and a clear career arc from a 2020 coding bootcamp to building AI agent orchestration tools in 2026. The **6 pinned repos** are: create-claude-workflow (4 stars), Agentic-Desktop-Command (5 stars), claude-workflow-marketplace (1 star), Syrnia-Tracker, Auto-Claude (fork), and Agentic-Terminal-Wrapper (1 star). Key gaps filled: avatar URL found, 9 screenshot URLs from Syrnia Tracker, architecture SVG + social preview from ADC, career timeline spanning 6 years, and accurate repo metadata (stars, languages, commit counts, licenses) for all projects. The site's `projects.json` descriptions are largely accurate but several can be enriched with real data.

---

## 1. Profile Data

| Field | Current in Site | Real Value | Action |
|-------|----------------|------------|--------|
| Name | Parker Manning | Parker Manning | None |
| Title | Full-Stack Developer | Full-stack developer building AI-powered developer tooling | Consider updating |
| Bio | (not shown) | "How many agents is too many..." / "Solvem Probler" | Add to About page |
| Company | EstateSpace | EstateSpace | None |
| Location | Jax Beach, FL | Jax Beach, FL | None |
| GitHub | ParkerM2 | ParkerM2 | None |
| LinkedIn | parkermanning | parkerm2 | **Fix**: LinkedIn URL should be `linkedin.com/in/parkerm2` |
| Twitter | # (placeholder) | Not set on GitHub | Leave placeholder or remove |
| Instagram | (not listed) | parker2m | Consider adding |
| Email | contact@parkermanning.dev | (not public on GitHub) | None |
| Avatar | (none) | `https://avatars.githubusercontent.com/u/67211514?v=4` | **Add to site** |
| Hireable | (not shown) | true | Could add "Open to opportunities" badge |
| Account created | (not shown) | 2020-06-21 | ~6 years on GitHub |
| Public repos | "55+ repos" in site | **56** | Update stat |
| Followers | (not shown) | 25 | Could add to stats |

### Profile README Tech Stack (validated)

The GitHub profile README lists these technologies, cross-referenced against what's actually used in repos:

| Category | Technologies | Validated? |
|----------|-------------|-----------|
| Languages | TypeScript, JavaScript, Python, HTML/CSS | Yes — TS dominates recent repos |
| Frontend | React, Vue 3, React Native, Tailwind CSS | Yes — React in 5+ repos, Vue in 2 |
| Backend | Node.js, Supabase, REST APIs | Yes — Node in ManningSignsV2, GameDar |
| AI/Agent | Claude Code plugins, MCP servers, multi-agent orchestration, JSONL event systems | Yes — 4+ repos |
| Tools | Git, GitHub Actions, Chrome Extensions, Electron | Yes — all confirmed |

---

## 2. Pinned Repos (in display order)

| # | Repo | Stars | Language | Description |
|---|------|-------|----------|-------------|
| 1 | create-claude-workflow | 4 | JavaScript | Multi-agent workflow orchestration plugin for Claude Code |
| 2 | Agentic-Desktop-Command | 5 | TypeScript | Full-stack multi-device workspace with agent teams |
| 3 | claude-workflow-marketplace | 1 | — | Plugin marketplace/distribution for claude-workflow |
| 4 | Syrnia-Tracker | 0 | TypeScript | Chrome extension for gameplay analytics |
| 5 | Auto-Claude | 0 | TypeScript | Fork — contributions to Auto-Claude open source |
| 6 | Agentic-Terminal-Wrapper | 1 | JavaScript | Electron GUI wrapper for Claude Code CLI |

---

## 3. Project Deep Dives

### 3.1 create-claude-workflow

| Field | Value |
|-------|-------|
| Stars | 4 |
| Commits | 156 (136 ParkerES + 20 ParkerM2) |
| License | MIT |
| Created | 2026-02-13 |
| Latest Release | **v3.0.0** "Proof-of-Work Architecture" (2026-03-24 — today) |
| Size | 685 KB |

**What it does**: Multi-agent workflow orchestration for Claude Code. Branch-per-task development with 3 specialist agents (Team Leader, QA Reviewer, Codebase Guardian), 8 slash commands, git worktree isolation, crash-safe JSONL progress tracking, and proof-of-work enforcement.

**Key features for portfolio**:
- 8 slash commands (not 14 as listed in site — **correct this**)
- 3 built-in agent types + extensible custom agents
- 3 workflow modes: Strict, Standard, Fast
- v3.0 rewrote enforcement with unforgeable proof-of-work ledger
- 50% code reduction from v2 (~930 → ~470 lines)

**Screenshots**: None in repo.

**Cross-reference with site data**: Description in `projects.json` says "14 slash commands" — this may refer to the full marketplace plugin set (claude-workflow + pr-review-toolkit combined). The repo README lists 8 commands. Consider clarifying.

---

### 3.2 Agentic Desktop Command (ADC)

| Field | Value |
|-------|-------|
| Stars | 5 (highest of all repos) |
| Commits | 337 |
| License | AGPL-3.0 |
| Created | 2026-02-12 |
| Last push | 2026-02-28 |
| Size | ~13.7 MB |
| Open issues | 1 |

**What it does**: Desktop app for orchestrating AI agent teams across multiple projects. Electron 39 + React 19 with 29 main services, 27 agent definitions, integrated terminals (xterm.js), daily planner, Spotify/Calendar/Discord/GitHub integrations, and a hub server for multi-device sync.

**Key stats for portfolio**:
- 337 commits, 67 merged PRs
- 29 services, 27 agent definitions, 25 feature modules
- 4-layer architecture (Renderer → Preload → Main → External)
- Hub server: Fastify 5 + SQLite for multi-device sync

**Visual assets available**:
- Architecture SVG: `docs/images/architecture.svg`
- Social preview GIF: `social-preview.gif`
- Social preview PNG: `social-preview.png`

**Cross-reference**: Site description matches repo README well. Tags could be expanded to include Fastify, SQLite, xterm.js.

---

### 3.3 Syrnia Tracker

| Field | Value |
|-------|-------|
| Stars | 0 |
| Commits | 56 |
| License | MIT |
| Created | 2025-06-13 |
| Last push | 2026-02-15 |
| Topics | chrome-extension, dashboard, gameplay-analysis, historical-data, historical-tracking, syrnia |

**What it does**: Chrome extension for tracking and analyzing gameplay data in Syrnia (a 21-year-old text-based browser MMORPG). Fully local processing — no external servers. Tracks XP gains, combat stats, loot drops, and provides historical dashboards with CSV export.

**Architecture**: Content Script → Background Worker → Cache + Storage → React Side Panel (TanStack Query, Recharts).

**Chrome Web Store**: **Not published** — README states "ONLY for testing in the PTR Environment until further notice."

**9 Screenshots available** (GitHub user-attachments):

| View | URL |
|------|-----|
| Main Overview | `https://github.com/user-attachments/assets/a26d083b-c502-4af7-a1ba-f736ed707f92` |
| UI Overview | `https://github.com/user-attachments/assets/251a739c-c3d4-4b08-94ec-f4a155004ed9` |
| Month Calendar | `https://github.com/user-attachments/assets/e5ccf6a2-e4db-4cf6-8297-e49c34464509` |
| Day View | `https://github.com/user-attachments/assets/ee876226-4665-422d-ac26-692d8d7e0a83` |
| Player Stats | `https://github.com/user-attachments/assets/7226bb35-21d2-46b7-8039-912a9bcff76f` |
| Combat Performance | `https://github.com/user-attachments/assets/b9fe8cc6-731a-48d6-b9bc-ecbe3d27e20b` |
| Loot Items | `https://github.com/user-attachments/assets/43bb2d42-b1bd-437f-899c-f9d4113f4875` |
| History Stats | `https://github.com/user-attachments/assets/223c7fdb-ee8f-4219-bab1-c497301937f3` |
| History Expanded | `https://github.com/user-attachments/assets/27e3ee96-d885-4260-8a1c-41212bb0dcc0` |
| Data Management | `https://github.com/user-attachments/assets/a3f0353b-38dc-4f70-97f2-5e080440ef3d` |

**Cross-reference**: Site says "Chrome Web Store" in project-hub — this is inaccurate, not yet published.

---

### 3.4 PR Review Toolkit

| Field | Value |
|-------|-------|
| Stars | 0 |
| Commits | 1 (initial scaffold) |
| License | MIT |
| Created | 2026-02-24 |
| Language | JavaScript |

**What it does**: Claude Code plugin for GitHub PR management. 6 specialized review agents (code-reviewer, code-simplifier, pr-test-analyzer, silent-failure-hunter, type-design-analyzer, comment-analyzer) + 6 slash commands + pre-configured review teams (quick/standard/thorough).

**Cross-reference**: Site description is accurate. Tags could add "Code Review", "PR Management".

---

### 3.5 Agentic Terminal Wrapper

| Field | Value |
|-------|-------|
| Stars | 1 |
| Commits | 6 |
| License | MIT |
| Created | 2026-02-15 |
| Language | JavaScript (76.8%), CSS (22.7%) |

**What it does**: Electron wrapper for Claude Code CLI with GUI — file explorer with live fs.watch, split panes, project tabs, image paste support, CodeMirror 6 code editor, Tokyo Night Storm theme. Built because terminal emulators lack real UI widget APIs.

**Tech**: Electron 34, xterm.js 5.5, node-pty, React 19, CodeMirror 6.

**Cross-reference**: Site description accurate. This was the predecessor to ADC — simpler scope, fewer features.

---

### 3.6 claude-workflow Marketplace

| Field | Value |
|-------|-------|
| Stars | 1 |
| License | MIT |
| Created | 2026-02-15 |
| Size | 11 KB |

**What it does**: Distribution/registry for the claude-workflow plugin. Users add as a marketplace source in Claude Code and install/update the plugin from it.

**Cross-reference**: Site description accurate.

---

### 3.7 GameDar

| Field | Value |
|-------|-------|
| Stars | 3 |
| Forks | 1 |
| Language | JavaScript |
| Created | 2020-12-09 |
| Last commit | 2021-03-13 |
| Homepage | https://gamedar.netlify.app/ |
| Team | 4 developers (Parker + 3 others) |

**What it does**: Full-stack video game lookup and personal list app. Search games, save favorites, each user gets a Pokemon. React + MySQL + Node.js.

**Screenshot in repo**: `client/public/images/homepage.PNG`

**Cross-reference**: Site describes it as solo project — it was actually a **4-person team project**. Consider noting this.

---

### 3.8 ManningSignsV2

| Field | Value |
|-------|-------|
| Stars | 0 |
| Language | JavaScript |
| Created | 2021-08-20 |
| Homepage | https://www.manningsigns.org |

**What it does**: Business website + digital quotation platform for Manning Signs Inc. (real sign company). Admin panel, quote form, gallery. Node.js + Material UI + Firebase.

**Screenshots in repo**: Overview.gif, about.PNG, gallery.PNG, home.PNG

**Live site**: **Offline** — DNS not resolving. manningsigns.org appears to have lapsed.

**Cross-reference**: Site says "Full production site at manningsigns.org" — **this is stale, the site is down.**

---

### 3.9 Personal Website

| Field | Value |
|-------|-------|
| Stars | 0 |
| Commits | 30 |
| Created | 2026-02-26 |

This is the current repo being researched. No additional findings beyond the first research session.

---

## 4. Career Timeline (from repo history)

| Period | Phase | Key Activity |
|--------|-------|-------------|
| Mid 2020 | Bootcamp | Coding bootcamp projects (Class-Repo, homework assignments) |
| Late 2020 | First projects | GameDar (team), GamesList (4 stars, 1 fork) |
| 2021 | Client work + learning | ManningSignsV2 (real business), portfolio iterations, Vue.js exploration |
| Early 2022 | Broadening | React Native, Redux, social media app |
| 2025 | Chrome extension | Syrnia-Tracker (56 commits, sophisticated architecture) |
| Jan 2026 | AI pivot | Claude-Auto, fitness-website |
| Feb 2026 | AI agent explosion | ADC (337 commits), claude-workflow, Terminal Wrapper, PR Review Toolkit, Marketplace, Personal Website |
| Mar 2026 | Refinement | claude-workflow v3.0, claude-agent-manager, personal site polish |

**Key insight**: The jump from 2022→2025 shows a period of likely professional work (at EstateSpace) that doesn't show in public repos. The 2026 output is extraordinary — 500+ commits across 6+ repos in under 2 months.

---

## 5. Gaps Filled from First Research

| Gap | Status | Data Found |
|-----|--------|-----------|
| Empty `imageUrl` fields | **Partially filled** | Syrnia: 9 screenshots. ADC: architecture SVG + social preview. ManningSignsV2: overview GIF + screenshots. GameDar: homepage screenshot. Others: no screenshots. |
| Avatar photo | **Found** | `https://avatars.githubusercontent.com/u/67211514?v=4` |
| Project detail content | **Filled** | Full README data for all 9 projects with features, tech stacks, architectures |
| Blog content ideas | **Confirmed** | 4 blog outlines already in project-hub.md, well-aligned with actual project data |
| LinkedIn URL | **Corrected** | Should be `linkedin.com/in/parkerm2` not `linkedin.com/in/parkermanning` |
| Star counts | **Current** | ADC: 5, claude-workflow: 4, GameDar: 3, Marketplace: 1, Terminal Wrapper: 1 |
| Repo count | **Updated** | 56 total (site says "55+") |
| Commit velocity | **Mapped** | 500+ commits in Feb-Mar 2026 across AI agent repos |

---

## 6. Data Corrections Needed in Site

| File | Field | Current Value | Correct Value | Priority |
|------|-------|--------------|---------------|----------|
| `site.ts` | linkedin | `linkedin.com/in/parkermanning` | `linkedin.com/in/parkerm2` | High |
| `projects.json` | claude-workflow description | "14 slash commands" | "8 slash commands" (or clarify combined count) | Medium |
| `projects.json` | all imageUrl fields | `""` | Add real URLs where available | High |
| `project-hub.md` | Syrnia status | "Chrome Web Store" mention | Not published yet — PTR testing only | Low |
| `project-hub.md` | ManningSignsV2 | "manningsigns.org" live | Site is offline | Low |
| ARCHITECTURE.md | Page statuses | Most listed as "Scaffold" | About, Projects, Blog, Contact are Built | Medium |

---

## 7. Recommended Image Strategy

Since most repos don't have screenshots, here's what's available vs what needs creating:

| Project | Available Assets | Needs |
|---------|-----------------|-------|
| claude-workflow | None | Screenshot of terminal running `/new-feature`, or workflow diagram |
| ADC | architecture.svg, social-preview.gif/png | Good — use social preview |
| Syrnia Tracker | 9 detailed screenshots | Excellent — pick 2-3 best |
| PR Review Toolkit | None | Screenshot of PR review output |
| Terminal Wrapper | None | Screenshot of the app |
| Marketplace | None | Could use claude-workflow screenshot |
| GameDar | homepage.PNG in repo | Use it (may need updating) |
| ManningSignsV2 | Overview.gif, 3 PNGs | Use overview GIF (note site is down) |
| Personal Website | None | Screenshot of the live site itself |

---

## 8. Notable Additional Repo: claude-agent-manager

Not in the portfolio yet but created 2026-03-22 (2 days ago):
- **Description**: "Claude Code marketplace plugin: browser dashboard for .claude folder contents, agent activity, and workflow tracking"
- Language: TypeScript
- Could be added to projects list as it matures.

---

## Sources

All findings from 5 parallel research agents:
1. **github-profile** — GitHub API, profile page, repos list, events, profile README (12 tool calls)
2. **research-claude-workflow** — Repo page, README, API, marketplace companion (8 tool calls)
3. **research-adc** — Repo page, README, API, releases, languages (10 tool calls)
4. **research-syrnia** — Repo page, README, API, Chrome Web Store search (14 tool calls)
5. **research-other-projects** — 5 repos + 2 live sites (30 tool calls)
