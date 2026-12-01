# SPEC: story-of-a-website

Read this before any change. If a request seems to conflict with it, ask before building.

## Intent (her words, 2026-11-30)
- "I'm trying to do a solo site writeup about this experience." The experience is building the Shigaraki HSR eidolon journal.
- "A nice centralized blog like Medium." / "I'm annoyed with Substack/Medium, too restrictive."
- "a simple, clean, visual blog that tells the story with images/video. i can write the text. i mainly need the blog/assets."
- "prettier, sleeker blog. but still a clean BLOG."

## Constraints
1. **One standalone long-form writeup**, not a multi-post blog or feed.
2. **Clean and centered**: Medium-like reading column. No sidebar, no "Amber Builds," nothing from the old hackathon blog's look.
3. **She writes the text.** Claude does the site and the assets, and never drafts her prose unless asked.
4. **Media without platform limits**: full-width images, video, GIFs, before/afters. Raw HTML in the story must keep working (`remark-html` with `sanitize: false`).
5. **Privacy**: no Dreamwidth references, usernames, journal names, or DW branding in any text or asset. Scrub every screenshot before it goes in. "DW wants privacy."
6. **No .dev name needed.**
7. **Not the eidolon/gacha structure.** That work is saved separately (`shigaraki-journal-blog`, tag `eidolon-structure-saved`) for a later idea of hers.

## Structure
- Content: `content/story.md`. Frontmatter `title`, `subtitle`, `date`. Each `## ` heading is a chapter and gets an anchor and a chapter-list entry.
- Media: `public/media/`, used via `<figure class="wide">` blocks with `<img>` or `<video>` and a `<figcaption>`.
- Stack: Next.js 15, Tailwind 3, pnpm. Files: `src/lib/story.ts`, `src/app/page.tsx`, `src/app/globals.css` (`.story` styles).

## Acceptance checks (run before reporting a change done)
- `pnpm build` passes.
- The page renders with no 500s (restart the dev server after deleting files; kill whatever holds the port).
- No identifying DW info anywhere: grep the repo for "dreamwidth", the journal username, and "DW"; visually check every new asset.
- A change touched only what was asked.

## Process
- One slice per step, her go before the next. Show the result; don't stack extras.
- Design questions go to her with one recommendation, not a menu.
- Record new decisions in this file as they're made.

## Decisions
- 2026-11-30: the Dreamwidth HTML/CSS findings wiki lives on this site as its own page, `/dreamwidth-html-css`, from `content/dreamwidth-html-css.md` (her call: "the new story *obviously*" / "use the MD"). The story stays at `/`. Tables via `remark-gfm`.

- 2026-11-30: deployed to Vercel production at https://story-of-a-website.vercel.app (wiki: /dreamwidth-html-css). Redeploy: `pnpm dlx vercel@latest deploy --prod --yes`.

## Open
- Visual polish beyond the clean shell (she said "prettier, sleeker"): not started; propose before building.
- Assets: none yet besides placeholders.
