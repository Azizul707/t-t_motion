# T&T Motion website: agent rules

## Read first, in this order
1. docs/01-BRIEF.md
2. docs/02-PAGES.md
3. docs/03-DESIGN.md
4. docs/04-CONTENT.md
5. docs/05-TECH.md
6. docs/06-TASKS.md

## Hard rules
- Use the copy in docs/04-CONTENT.md word for word. Do not write new marketing text.
- Never add fake clients, logos, testimonials, reviews, ratings, numbers or results.
- Every portfolio video shows a visible "SAMPLE" label and "Not client work".
- No hype words: best, guaranteed, viral, boost sales, 10x, world class.
- Do not add pages, a database, a CMS, popups or chat widgets. (Exception approved by owner: contact form on `/contact` using a Google Sheets Apps Script Web App.)
- Do not invent prices, delivery times, payment methods, phone numbers or emails.
- If information is missing, ask. Do not guess.

## Working style
- Work one phase at a time (docs/06-TASKS.md). Stop after each phase and wait for approval.
- Mobile first. Check 360px width before desktop.
- Run `npm run build` before you say a phase is done. Fix all errors.
- Keep the code small. Explain any new dependency before adding it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
