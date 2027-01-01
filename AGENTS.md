# Personal website

Grok entry for this repo. Claude Code still loads [`CLAUDE.md`](CLAUDE.md).

Parker's Brain is the knowledge store: the brief, refs, tickets, and plans live in `~/Brain/Projects/personal-website/` (`BRAIN_HOME` replaces `~/Brain` when set). This repo keeps only its code and Claude settings.

The brief is `~/Brain/Projects/personal-website/briefs/personal-website.md`. **Before the first edit, run `brain context`.** Session-start hooks do not deliver that brief here: Grok TUI SessionStart ignores hook stdout, and cloud `sessionStart` does not run at true session start.

If `~/Brain` (or `BRAIN_HOME`) is missing, say so and do not invent the brief.

Never add refs, rules, plans, progress files, agents, or skills here.

## Critical warnings

These hold with or without the Brain. The same wording is in `CLAUDE.md`.

- **Never push to `production` or merge to `master`** without Parker's yes in the session. `production` is the live site.
- **Never invent** work history, numbers, projects, demos, or posts.
- **Never commit** employer internals, private repo names, machine paths, session IDs, or anything about job applications.
- Run `npm run verify` before a pull request.

`.cursor/hooks.json` runs `scripts/grok-guard.mjs`, which enforces the same deny list as `.claude/settings.json`.
