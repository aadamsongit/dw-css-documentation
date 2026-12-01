# SPEC: dw-css-documentation

Read this before any change. If a request seems to conflict with it, ask before building.

## Intent (her words, 2026-11-30)
- "just a Wiki of my findings on Dreamwidth HTML/CSS."
- "change it to dw-css-documentation, drop the narrative. this is documentation"
- Documentation is the least objectionable contribution to DW ("start with documentation. that's the least objectionable thing").

## Constraints
1. **Documentation, not narrative.** Reference-style; no story of her build, no personal framing.
2. **Clean, centered reading layout** (Medium-like). Nothing from the old hackathon blog's look.
3. **Every claim checked against Dreamwidth's source** (github.com/dreamwidth/dreamwidth), with file and line references.
4. **Privacy:** no identifying info: no journal name, username, character names, or screenshots of her journal. (Naming Dreamwidth itself is the subject of the docs. Confirm with her if in doubt.)

## Structure
- Content: `content/docs.md` (frontmatter `title`, `subtitle`, `date`; each `## ` heading is a chapter). Rendered at `/`.
- Stack: Next.js 15, Tailwind 3, pnpm, `remark` + `remark-gfm` + `remark-html` (`sanitize: false`).
- Live: Vercel project `dw-css-documentation`. Redeploy: `pnpm dlx vercel@latest deploy --prod --yes`.

## Acceptance checks
- `pnpm build` passes; the page renders with no 500s.
- Privacy grep: no journal name/username/character names in the repo.
- Every new claim has a source reference.

## Process
- One slice per step, her go before the next. Record decisions here.

## Decisions
- 2026-11-30: started as a story site; she dropped the narrative and made it documentation only. Old Vercel project `story-of-a-website` is superseded.
