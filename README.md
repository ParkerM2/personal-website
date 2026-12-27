# parkermanning.com

Parker Manning's portfolio: [parkermanning.com](https://parkermanning.com).

Vite, React 19, TypeScript, Tailwind CSS 4, TanStack Router and shadcn/ui. Netlify serves it.

```bash
npm ci
npm run dev      # http://localhost:5173
npm run verify   # lint, format check, tests and build
```

- Pages are in `src/pages`, routes in `src/routes`, and content in `src/shared/data`.
- Each page's title and description are in `src/shared/config/page-meta.ts`. The build writes one HTML file per page, `404.html`
  and the sitemap from it (`scripts/static-pages.ts`).
- Branch from `master`. Only `production` deploys.
