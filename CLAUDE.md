# Personal website

Parker's portfolio, live at parkermanning.com. **This repo and the site are public:** anything committed is published, history
included.

## The Brain is the source

This repo's brief, refs, tickets and plans live in Parker's Brain, `~/Brain/Projects/personal-website/` (`BRAIN_HOME` replaces
`~/Brain` when set). The repo keeps only its code, `.claude/settings.json` and `.claude/launch.json`.

- **Brief:** `briefs/personal-website.md`. The `brain` plugin loads it into every session; if it is not in your context, read it
  first.
- **Refs:** `brain ref for <path>` names what governs a file. Read it before editing, and update it in the same piece of work.
- **Work:** `brain track list --project personal-website`.

Never add refs, rules, plans, progress files, agents or skills here.

## Critical warnings

These hold with or without the Brain.

- **Never push to `production` or merge to `master`** without Parker's yes in the session. `production` is the live site.
- **Never invent** work history, numbers, projects, demos or posts. A claim with no source does not go on the site.
- **Never commit** employer internals, private repo names, machine paths, session IDs or anything about job applications.
- Run `npm run verify` before a pull request.
