# Feature Design: Production Deployment Pipeline

**Author**: /new-plan
**Created**: 2026-03-03
**Status**: READY FOR IMPLEMENTATION
**Workflow Mode**: standard

---

## 1. Overview

This plan establishes a complete production deployment pipeline for the Personal Website project — a static SPA built with Vite 7.3 + React 19 + TanStack Router + Tailwind CSS 4. The pipeline covers hosting, CI/CD, preview deployments, caching, security headers, SEO, and custom domain configuration.

The project is a **purely static single-page application** (no SSR, no API routes, no database). Build output is a `dist/` folder (~634KB) containing `index.html`, JS chunks, and CSS. TanStack Router handles client-side routing with file-based auto code-splitting. The site is hosted on GitHub at `ParkerM2/personal-website` (public repo, `master` branch).

**Selected hosting: Netlify (Free tier)** — simplest to control via committed config files, automatic deploy previews for every PR, free custom domains with HTTPS, and SPA fallback routing via a single `_redirects` file. The free tier provides 100GB bandwidth and 300 build minutes per month — orders of magnitude more than a portfolio site needs.

---

## 2. Requirements

### Functional Requirements
- Automated production deployment on every push to `master`
- Preview deployment URL generated for every pull request
- CI pipeline that gates deployments (lint, typecheck, build must pass)
- SPA fallback routing — all paths serve `index.html` (TanStack Router handles routing client-side)
- Custom domain with automatic HTTPS
- Asset caching with long-lived cache headers for hashed files
- Security headers (CSP, X-Frame-Options, Referrer-Policy, etc.)

### Non-Functional Requirements
- Zero monthly cost (free tier only)
- Pipeline runs in under 3 minutes end-to-end
- No vendor lock-in — standard static hosting, moveable to any provider
- Developer experience: push code, see it live in minutes
- Rollback capability — one-click revert to any previous deploy

### Out of Scope
- Server-side rendering (SSR) or API routes
- Database or CMS integration
- A/B testing or feature flags
- Analytics integration (can be added later as a separate feature)
- Email/contact form backend (can use Netlify Forms later if needed)

---

## 3. Architecture

### 3a. Hosting Platform Evaluation

| Feature | Netlify (Free) | Cloudflare Pages (Free) | Vercel (Hobby) | GitHub Pages |
|---------|---------------|------------------------|----------------|-------------|
| **Bandwidth** | 100GB/mo | Unlimited | Unlimited | Soft 100GB |
| **Build minutes** | 300/mo | 500 builds/mo | 6000 min/mo | 2000 min/mo |
| **Deploy previews** | Yes (automatic) | Yes | Yes | Manual (Actions) |
| **Custom domain** | Yes + free SSL | Yes + free SSL | Yes + free SSL | Yes + free SSL |
| **SPA fallback** | `_redirects` file | `_redirects` file | `vercel.json` | 404.html hack |
| **Config-as-code** | `netlify.toml` | `wrangler.toml` | `vercel.json` | `.github/workflows` |
| **Complexity** | Very Low | Medium | Low | Medium |
| **Rollbacks** | 1-click in UI | 1-click in UI | 1-click in UI | Manual |
| **Build log access** | Excellent | Good | Excellent | Via Actions |

### Selected Approach: Netlify

**Justification:**
1. **Simplest config** — `netlify.toml` + `_redirects` + `_headers`, all committed to repo
2. **Best DX** — automatic deploy previews, instant rollbacks, build log streaming
3. **SPA routing is trivial** — one line in `_redirects` vs. JSON config or 404 hacks
4. **Free tier is more than sufficient** — portfolio site uses <1GB bandwidth/month, builds take ~3 seconds (300 minutes = ~6,000 builds/month capacity)
5. **No lock-in** — everything is standard static files, can migrate to any other host by changing one config file
6. **Built-in extras** — forms, identity, analytics available if needed later (all free tier)

### 3b. Pipeline Architecture

```
Developer pushes code
        │
        ▼
┌─────────────────────┐
│   GitHub Actions     │  ← CI Gate (runs on every push + PR)
│                      │
│  1. Checkout         │
│  2. Install deps     │
│  3. Lint             │
│  4. Typecheck        │
│  5. Build            │
│  6. (future: test)   │
│  7. (future: LH CI)  │
└─────────┬───────────┘
          │ ✅ All pass
          ▼
┌─────────────────────┐
│   Netlify Deploy     │  ← Auto-triggered by GitHub webhook
│                      │
│  • master push →     │
│    Production deploy │
│                      │
│  • PR branch →       │
│    Preview deploy    │
│    (unique URL)      │
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│   CDN Edge Network   │  ← Netlify's global CDN
│                      │
│  • Hashed assets:    │
│    Cache 1 year      │
│  • index.html:       │
│    No cache (always  │
│    serve latest)     │
│  • Security headers  │
│    applied at edge   │
└─────────────────────┘
```

### 3c. Branch → Deploy Mapping

```
master          → parkermanning.dev (production)
feature/*       → deploy-preview-{n}--parkermanning.netlify.app
PR #N           → deploy-preview-{n}--parkermanning.netlify.app
```

### 3d. File Structure (New Files)

```
personal-website/
├── netlify.toml                    ← Build config, redirects, headers
├── public/
│   ├── _redirects                  ← SPA catch-all fallback
│   ├── _headers                    ← Security + caching headers
│   ├── robots.txt                  ← SEO crawling rules
│   ├── sitemap.xml                 ← SEO sitemap (static for now)
│   └── vite.svg                    ← (existing favicon)
├── .github/
│   └── workflows/
│       └── ci.yml                  ← GitHub Actions CI pipeline
└── src/                            ← (existing source)
```

---

## 4. Task Breakdown

### Task #1: Netlify Build Configuration

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: LOW
**Context budget**: ~12,000 tokens (files: 3)

**Description**:
Create the `netlify.toml` configuration file at the project root. This is the primary config file that tells Netlify how to build and deploy the site. It defines the build command, publish directory, Node.js version, and environment settings.

**Files to Create**:
- `netlify.toml` — Netlify build and deploy configuration

**Files to Read for Context**:
- `package.json` — to confirm build command and node version
- `vite.config.ts` — to confirm build output directory

**Acceptance Criteria**:
- [ ] `netlify.toml` exists at project root
- [ ] Build command set to `npm run build` (which runs `tsc -b && vite build`)
- [ ] Publish directory set to `dist`
- [ ] Node.js version pinned to 22 (LTS, matches dev environment)
- [ ] Environment variable `NODE_ENV=production` set for builds

**Implementation Notes**:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"
  NODE_ENV = "production"

# Deploy context overrides
[context.production]
  command = "npm run build"

[context.deploy-preview]
  command = "npm run build"

[context.branch-deploy]
  command = "npm run build"
```

---

### Task #2: SPA Routing Redirects

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: LOW
**Context budget**: ~11,000 tokens (files: 2)

**Description**:
Create the `public/_redirects` file to handle SPA client-side routing. Without this, navigating directly to `/about` or `/blog/some-post` would return a 404 because Netlify looks for a physical file at that path. The redirect rule tells Netlify to serve `index.html` for ALL paths, letting TanStack Router handle routing client-side.

**Files to Create**:
- `public/_redirects` — SPA fallback routing rule

**Files to Read for Context**:
- `src/routes/__root.tsx` — to confirm client-side routing structure

**Acceptance Criteria**:
- [ ] `public/_redirects` exists
- [ ] Contains the SPA catch-all rule: `/* /index.html 200`
- [ ] File is copied to `dist/` during build (Vite copies `public/` contents to `dist/`)
- [ ] Navigating to `/about`, `/blog/some-slug`, `/projects/adc-desktop` etc. all serve the app (not 404)

**Implementation Notes**:

```
# SPA Fallback — serve index.html for all routes
# TanStack Router handles client-side routing
/*    /index.html   200
```

This is the simplest and most reliable approach. The `200` status code (not `301` or `302`) means Netlify serves `index.html` content while preserving the original URL path in the browser.

---

### Task #3: Security & Caching Headers

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: LOW
**Context budget**: ~12,000 tokens (files: 3)

**Description**:
Create the `public/_headers` file to configure HTTP security headers and caching policies. This file is deployed alongside the site and Netlify applies these headers to matching paths at the CDN edge.

Two key concerns:
1. **Security headers** — protect against XSS, clickjacking, MIME sniffing, etc.
2. **Cache headers** — Vite produces hashed filenames for JS/CSS (`index-Sxj4Mr_L.js`), so these can be cached forever. `index.html` must NEVER be cached (it references the latest hashed assets).

**Files to Create**:
- `public/_headers` — HTTP response headers for security and caching

**Files to Read for Context**:
- `dist/index.html` — to see hashed asset references
- `dist/assets/` — to confirm asset filename patterns

**Acceptance Criteria**:
- [ ] `public/_headers` exists
- [ ] All pages get security headers (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Content-Security-Policy)
- [ ] `/assets/*` paths get `Cache-Control: public, max-age=31536000, immutable` (1 year, immutable — safe because filenames are hashed)
- [ ] `index.html` gets `Cache-Control: public, max-age=0, must-revalidate` (always fetch latest)
- [ ] `/*.svg`, `/*.ico` get reasonable cache (1 day)

**Implementation Notes**:

```
# Global security headers — applied to ALL paths
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:;

# Hashed assets — cache forever (filename changes on content change)
/assets/*
  Cache-Control: public, max-age=31536000, immutable

# HTML — never cache (must always get latest to pick up new hashed assets)
/index.html
  Cache-Control: public, max-age=0, must-revalidate

# Static assets in public/ — cache for 1 day
/*.svg
  Cache-Control: public, max-age=86400
/*.ico
  Cache-Control: public, max-age=86400
```

---

### Task #4: SEO Files (robots.txt + sitemap.xml)

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: LOW
**Context budget**: ~12,000 tokens (files: 3)

**Description**:
Create basic SEO files that allow search engines to discover and index the site. For a portfolio site, we want all pages indexed.

**Files to Create**:
- `public/robots.txt` — search engine crawling rules
- `public/sitemap.xml` — page listing for search engines

**Files to Read for Context**:
- Route files in `src/routes/` — to enumerate all public URLs

**Acceptance Criteria**:
- [ ] `public/robots.txt` allows all crawlers, references sitemap
- [ ] `public/sitemap.xml` lists all static routes with correct URLs
- [ ] Both files are valid and well-formed

**Implementation Notes**:

`robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://parkermanning.dev/sitemap.xml
```

`sitemap.xml` (static for now — can be auto-generated later):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://parkermanning.dev/</loc><priority>1.0</priority></url>
  <url><loc>https://parkermanning.dev/about</loc><priority>0.8</priority></url>
  <url><loc>https://parkermanning.dev/projects</loc><priority>0.8</priority></url>
  <url><loc>https://parkermanning.dev/blog</loc><priority>0.7</priority></url>
  <url><loc>https://parkermanning.dev/demos</loc><priority>0.6</priority></url>
  <url><loc>https://parkermanning.dev/contact</loc><priority>0.7</priority></url>
</urlset>
```

**Note**: Replace `parkermanning.dev` with the actual domain once chosen. If no custom domain yet, use the Netlify subdomain.

---

### Task #5: GitHub Actions CI Pipeline

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: MEDIUM
**Context budget**: ~14,000 tokens (files: 5)

**Description**:
Create a GitHub Actions workflow that runs on every push to `master` and every pull request targeting `master`. This CI pipeline is the quality gate — if any step fails, the developer knows before Netlify deploys.

The pipeline runs: install → lint → typecheck → build. It also caches `node_modules` for faster subsequent runs.

**Why GitHub Actions AND Netlify?** Netlify only runs the build command. It doesn't lint or typecheck. If there's a type error that doesn't prevent compilation (e.g., strict mode violations), Netlify would happily deploy broken code. GitHub Actions catches these problems before deploy.

**Files to Create**:
- `.github/workflows/ci.yml` — CI pipeline definition

**Files to Read for Context**:
- `package.json` — to confirm exact script names and Node version
- `.gitignore` — to ensure `.github/` is not ignored

**Acceptance Criteria**:
- [ ] `.github/workflows/ci.yml` exists
- [ ] Triggers on push to `master` and on PRs targeting `master`
- [ ] Uses Node.js 22 (LTS, matching Netlify build)
- [ ] Caches `node_modules` based on `package-lock.json` hash
- [ ] Runs `npm ci` (clean install from lockfile)
- [ ] Runs `npm run lint` (ESLint)
- [ ] Runs `npm run build` (which includes `tsc -b` typecheck + Vite build)
- [ ] Steps run sequentially and fail fast
- [ ] Total runtime under 2 minutes on GitHub's free runners
- [ ] Includes a Lighthouse CI step (commented out, ready to enable)

**Implementation Notes**:

```yaml
name: CI

on:
  push:
    branches: [master]
  pull_request:
    branches: [master]

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  ci:
    name: Lint, Typecheck & Build
    runs-on: ubuntu-latest
    timeout-minutes: 10

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Build (includes typecheck via tsc -b)
        run: npm run build

      - name: Upload build artifact
        if: github.ref == 'refs/heads/master'
        uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist/
          retention-days: 7

      # Uncomment to enable Lighthouse CI
      # - name: Lighthouse CI
      #   uses: treosh/lighthouse-ci-action@v12
      #   with:
      #     uploadArtifacts: true
      #     temporaryPublicStorage: true
      #     configPath: ./lighthouserc.json
```

**Key design decisions:**
- `concurrency` with `cancel-in-progress: true` — if you push twice quickly, the first run is cancelled (saves minutes)
- `npm ci` instead of `npm install` — faster, deterministic, uses lockfile exactly
- `actions/setup-node@v4` with `cache: 'npm'` — caches `~/.npm` based on lockfile hash
- `tsc -b` is embedded in `npm run build` already, so we don't need a separate typecheck step
- Build artifact uploaded only on `master` push (for debugging/audit trail)
- Lighthouse CI commented out but ready — just uncomment when you want performance budgets

---

### Task #6: Update .gitignore for Pipeline Files

**Agent**: general-purpose
**Wave**: 1
**Blocked by**: none
**Estimated complexity**: LOW
**Context budget**: ~11,000 tokens (files: 1)

**Description**:
Ensure the `.gitignore` doesn't accidentally exclude any pipeline files and add entries for Netlify's local development files.

**Files to Modify**:
- `.gitignore` — add Netlify local dev entries

**Acceptance Criteria**:
- [ ] `.netlify/` is in `.gitignore` (Netlify CLI local state)
- [ ] `.github/` is NOT in `.gitignore` (CI workflows must be committed)
- [ ] `netlify.toml` is NOT in `.gitignore` (build config must be committed)
- [ ] `public/_redirects`, `public/_headers` are NOT ignored

**Implementation Notes**:
Add to `.gitignore`:
```
# Netlify local development
.netlify
```

---

### Task #7: HTML Meta Tags & Favicon Enhancement

**Agent**: general-purpose
**Wave**: 2
**Blocked by**: Task #1 (netlify.toml must exist)
**Estimated complexity**: LOW
**Context budget**: ~12,000 tokens (files: 2)

**Description**:
Enhance the `index.html` with proper meta tags for social sharing (Open Graph, Twitter Cards), a proper favicon setup, and performance hints. This ensures the site looks good when shared on Twitter, LinkedIn, Slack, etc.

**Files to Modify**:
- `index.html` — add OG tags, Twitter cards, preconnect hints, favicon references

**Files to Read for Context**:
- `dist/index.html` — current state of the HTML

**Acceptance Criteria**:
- [ ] Open Graph meta tags present (og:title, og:description, og:image, og:url, og:type)
- [ ] Twitter Card meta tags present (twitter:card, twitter:title, twitter:description, twitter:image)
- [ ] `<link rel="canonical">` tag pointing to production URL
- [ ] `<meta name="theme-color">` set to match site's dark background
- [ ] Proper charset and viewport tags (already exist, verify)

**Implementation Notes**:

Add to `<head>` in `index.html`:
```html
<!-- Open Graph -->
<meta property="og:type" content="website" />
<meta property="og:title" content="Parker Manning — Software Developer" />
<meta property="og:description" content="Full-Stack Developer & Design Engineer. Building design systems, AI-first dev workflows, and open source tooling." />
<meta property="og:url" content="https://parkermanning.dev" />
<meta property="og:image" content="https://parkermanning.dev/og-image.png" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Parker Manning — Software Developer" />
<meta name="twitter:description" content="Full-Stack Developer & Design Engineer." />
<meta name="twitter:image" content="https://parkermanning.dev/og-image.png" />

<!-- Theme -->
<meta name="theme-color" content="#0A0A0A" />
<link rel="canonical" href="https://parkermanning.dev" />
```

**Note**: The `og:image` references `/og-image.png` which should be a 1200x630 image placed in `public/`. This can be created later — the meta tag should be present now to be ready.

---

## 5. Wave Plan

### Wave 1: All Configuration Files (no blockers — all independent)
- **Task #1**: Netlify build configuration (`netlify.toml`)
- **Task #2**: SPA routing redirects (`public/_redirects`)
- **Task #3**: Security & caching headers (`public/_headers`)
- **Task #4**: SEO files (`public/robots.txt`, `public/sitemap.xml`)
- **Task #5**: GitHub Actions CI pipeline (`.github/workflows/ci.yml`)
- **Task #6**: Update `.gitignore`

*All 6 tasks touch completely different files. All can run in parallel.*

### Wave 2: HTML Enhancements (blocked by Wave 1)
- **Task #7**: HTML meta tags & favicon enhancement (`index.html`)

*Runs after Wave 1 to ensure the build pipeline is in place before modifying the entry point.*

### Dependency Graph

```
#1 netlify.toml ──────────┐
#2 _redirects ─────────────┤
#3 _headers ───────────────┤
#4 robots.txt + sitemap ───┼──▶  #7 index.html meta tags
#5 ci.yml ─────────────────┤
#6 .gitignore ─────────────┘

Wave 1 (all parallel)     Wave 2
```

### Parallel Opportunities

**Wave 1**: All 6 tasks create different files with zero overlap. Maximum parallelism.
**Wave 2**: Single task, no parallelism needed.

---

## 6. File Ownership Matrix

| File | Task | Agent |
|------|------|-------|
| `netlify.toml` | Task #1 | general-purpose |
| `public/_redirects` | Task #2 | general-purpose |
| `public/_headers` | Task #3 | general-purpose |
| `public/robots.txt` | Task #4 | general-purpose |
| `public/sitemap.xml` | Task #4 | general-purpose |
| `.github/workflows/ci.yml` | Task #5 | general-purpose |
| `.gitignore` | Task #6 | general-purpose |
| `index.html` | Task #7 | general-purpose |

**Conflicts: NONE** — every file is owned by exactly one task.

---

## 7. Context Budget

| Task | Calculation | Estimate |
|------|------------|----------|
| #1 netlify.toml | 8,000 + 3×1,000 + 3,000 | ~14,000 |
| #2 _redirects | 8,000 + 2×1,000 + 3,000 | ~13,000 |
| #3 _headers | 8,000 + 3×1,000 + 3,000 | ~14,000 |
| #4 SEO files | 8,000 + 3×1,000 + 3,000 | ~14,000 |
| #5 CI pipeline | 8,000 + 5×1,000 + 3,000 | ~16,000 |
| #6 .gitignore | 8,000 + 1×1,000 + 3,000 | ~12,000 |
| #7 HTML meta | 8,000 + 2×1,000 + 3,000 | ~13,000 |

All tasks are well under the ~18,000 token threshold. No splitting needed.

---

## 8. Risk Assessment

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Netlify build fails due to Node version mismatch | Low | Medium | Pin Node 22 in both `netlify.toml` and CI |
| SPA redirect conflicts with static assets | Low | High | `_redirects` catch-all only fires when no physical file matches — Netlify checks files first |
| CSP headers block external resources | Medium | Medium | CSP allows `self`, `data:`, and `https:` for images/connections — covers all current usage |
| GitHub Actions minutes exhausted | Very Low | Low | Free tier gives 2,000 min/month; builds take ~1 min; would need 2,000+ pushes to exhaust |
| Netlify free tier bandwidth exceeded | Very Low | Medium | Portfolio site uses <1GB/month; 100GB limit is 100x headroom |

### Scope Risks

| Risk | Mitigation |
|------|----------|
| Custom domain not yet purchased | Plan works with Netlify subdomain first; custom domain is additive, not blocking |
| OG image not yet created | Meta tag references it; site works fine without it (no broken page, just no social preview) |
| No tests to run in CI | CI runs lint + build (which includes typecheck); test step can be added when tests exist |

### Integration Risks

| Risk | Mitigation |
|------|----------|
| Netlify auto-deploy conflicts with GitHub Actions | They're independent — Actions is a quality gate, Netlify deploys separately. If Actions fails, Netlify still deploys (by design — Netlify's own build ensures deployability) |
| Branch naming doesn't trigger preview deploys | Netlify deploys all branches by default; can restrict in UI later |

---

## 9. QA Strategy

### Per-Task QA
Each task is a config file creation — QA validates:
- File exists at correct path
- File content matches specification
- `npm run build` still passes after changes
- `npm run lint` still passes after changes

### Feature-Specific QA Checks (Post-Deploy)
- [ ] Push to `master` triggers Netlify production deploy
- [ ] Open a PR → Netlify generates a deploy preview URL
- [ ] Deploy preview URL loads the site correctly
- [ ] Navigate directly to `/about` on the deploy preview (SPA routing works, not 404)
- [ ] Navigate directly to `/blog/some-slug` (dynamic route works)
- [ ] Check response headers with `curl -I` — security headers present
- [ ] Check `/assets/*.js` response — has `Cache-Control: immutable` header
- [ ] Check `index.html` response — has `Cache-Control: must-revalidate`
- [ ] `robots.txt` accessible at root URL
- [ ] `sitemap.xml` accessible and valid
- [ ] GitHub Actions CI pipeline passes on the PR
- [ ] View page source — OG tags present in `<head>`

### Guardian Focus Areas
- No changes to existing source code (all new config files)
- `.gitignore` modification is additive only
- `index.html` modification is additive only (new `<meta>` tags)

---

## 10. Implementation Notes

### Post-Implementation Manual Steps (One-Time Setup)

After all config files are committed and pushed to `master`, the developer needs to do these **one-time manual steps** in the browser:

#### Step 1: Connect Netlify to GitHub (5 minutes)

1. Go to [app.netlify.com](https://app.netlify.com) → Sign up with GitHub
2. Click "Add new site" → "Import an existing project"
3. Select GitHub → Authorize Netlify → Select `ParkerM2/personal-website`
4. Netlify auto-detects settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Branch: `master`
5. Click "Deploy site"
6. Wait ~30 seconds for first build
7. Site is live at `<random-name>.netlify.app`

#### Step 2: Set Custom Subdomain (1 minute)

1. In Netlify dashboard → Site configuration → Site information → Change site name
2. Set to `parkermanning` → site becomes `parkermanning.netlify.app`

#### Step 3: Configure Custom Domain (10 minutes)

Option A — **Netlify DNS (Recommended, simplest)**:
1. Netlify dashboard → Domain management → Add custom domain
2. Enter your domain (e.g., `parkermanning.dev`)
3. Netlify offers to manage DNS → Click "Set up Netlify DNS"
4. Netlify provides 4 nameservers (e.g., `dns1.p06.nsone.net`)
5. Go to your domain registrar → Change nameservers to Netlify's 4
6. Wait for DNS propagation (usually 15-60 minutes)
7. Netlify automatically provisions HTTPS certificate via Let's Encrypt

Option B — **External DNS (if you want to keep your current DNS provider)**:
1. Netlify dashboard → Domain management → Add custom domain
2. Add a CNAME record at your DNS provider:
   - `www` → `parkermanning.netlify.app`
3. For apex domain (no `www`), add an ALIAS/ANAME record or use Netlify DNS
4. Netlify automatically provisions HTTPS once DNS resolves

#### Step 4: Verify Deploy Previews (2 minutes)

1. Create a test PR from any branch
2. Push to it
3. Netlify bot comments on the PR with a preview URL
4. Click the preview URL → verify the site loads
5. Merge or close the PR

#### Step 5: Configure Netlify Build Notifications (Optional, 2 minutes)

1. Netlify dashboard → Site configuration → Build & deploy → Deploy notifications
2. Add "GitHub commit status" → enables ✅/❌ status checks on commits
3. Add "GitHub PR comment" → Netlify posts deploy preview URL on PRs

### Estimated Costs

| Service | Monthly Cost | Annual Cost |
|---------|-------------|-------------|
| Netlify hosting (Free tier) | $0 | $0 |
| GitHub Actions (Free tier) | $0 | $0 |
| Custom domain (`.dev`) | ~$1/mo | ~$12/yr |
| SSL Certificate | $0 (Let's Encrypt) | $0 |
| **Total** | **~$1/mo** | **~$12/yr** |

The only cost is the domain name itself. Everything else is free.

### Future Enhancements (Not in Scope, But Ready)

1. **Lighthouse CI** — Uncomment the step in `ci.yml`, add `lighthouserc.json` with performance budgets
2. **Netlify Forms** — Add `netlify` attribute to the contact form HTML for free form submissions
3. **Netlify Analytics** — $9/mo server-side analytics (no cookies, no JS)
4. **Branch protection** — Require CI status check to pass before merge (GitHub → Settings → Branches → Branch protection rules)
5. **Dependency updates** — Add Dependabot config (`.github/dependabot.yml`)
6. **Sitemap generation** — Auto-generate `sitemap.xml` from route files during build

### Domain Name Recommendations

If you haven't purchased a domain yet, here are good options for portfolio sites:

| Domain | Registrar | Annual Cost |
|--------|-----------|-------------|
| `parkermanning.dev` | Google Domains / Cloudflare | ~$12/yr |
| `parkermanning.com` | Cloudflare Registrar | ~$10/yr |
| `parkerdev.com` | Cloudflare Registrar | ~$10/yr |
| `parkermanning.io` | Cloudflare Registrar | ~$35/yr |

**Recommendation**: Cloudflare Registrar — at-cost pricing (no markup), free WHOIS privacy, and excellent DNS management.
