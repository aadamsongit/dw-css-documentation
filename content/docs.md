---
title: "Dreamwidth HTML & CSS: what actually works and why"
subtitle: "What works in Dreamwidth's Custom CSS and in HTML posts and modules and why. Checked against Dreamwidth's source code."
date: "2026-11-30"
---

**The short version:** Dreamwidth's CSS is fine. Most "modern CSS doesn't work on DW" moments come from the **HTML cleaner**, which strips the things CSS hooks into: `<style>` blocks, `id`s, and some inline styles.

---

## 1. Three places your styling can live

| Where | What it is | Can it use `:hover`, `:target`, `:checked`, `::before`? |
|---|---|---|
| **Custom CSS** (journal-wide, in your style settings) | A real stylesheet | Yes |
| **HTML in posts, the Custom Text module, comments** | HTML run through the HTML cleaner | No. Only inline `style="..."` survives, and inline styles can't use pseudoclasses anywhere on the web |
| **Profile bio** | HTML run through the strictest cleaner | No CSS at all. `<style>` tags are deleted and inline `style` attributes are stripped too (`clean_userbio`) |

Rule of thumb: put all your CSS in Custom CSS, and keep the HTML in posts/modules to structure and class names.

## 2. Custom CSS: what throws out your *whole* stylesheet

The CSS cleaner (`cgi-bin/CSS/Cleaner.pm`) doesn't drop the bad line. It discards **all** of your Custom CSS if it finds any of these, anywhere, including inside comments:

- a `<` character (for example writing `<form>` in a comment)
- a backslash hex escape like `\00d7` (use the literal character, `×`)
- `@import` or `@charset`
- `&#`
- scripting words: `javascript`, `expression`, `eval`, `cookie`, `behavior`/`behaviour`, `moz-binding`, `data:`, and the bare words `window`, `parent`, `this`

`>` combinators are fine. Tip: check your CSS for these before saving.

## 3. HTML in posts and modules

- **Profile bios are the most restrictive:** `<style>` tags are deleted, inline `style` attributes are stripped, and ids are removed, so a bio can't carry any CSS (`clean_userbio`: `attrstrip => [style]`, `cleancss => 1`).
- **`<style>` tags are deleted, with their contents.** Posts, Custom Text, bios, subjects, and comments all "eat" `style` (along with `head`, `title`, `layer`, `iframe`, `applet`, `object`, and more). (`CleanHTML.pm`, `$subject_eat`, reused for entries and bios.)
- **Every `id` attribute is removed** from posts and Custom Text (`clean_event` runs with `cleancss`, which strips `id`). So `#anchor` links have no target, and **`:target` can never match**. Comments are stricter: they also remove `class`.
- **Inline `style` is deleted entirely** if it contains `/*`, `[`, or the words `absolute`, `fixed`, `expression`, `eval`, `behavior`, `cookie`, `document`, `window`, `javascript`, `-moz-binding`. Writing `position: absolute` inline silently wipes every style on that element.
- **Form controls only survive inside a `<form>`.** An `<input>`, `<select>`, or `<option>` outside a `<form>` is escaped into visible text. Password inputs lose their type.
- **Custom Text module** accepts HTML (same cleaner as posts), is off by default (turn it on under Modules), and turns line breaks into `<br>`, which can break grid and flex layouts. `br { display: none; }` scoped to your container fixes that.

## 4. Techniques that work

- **Hover swaps (one image into another):** stack two layers in the HTML (e.g. a color `<img>` and a grayscale copy on top), give them classes, and do the hover in **Custom CSS**: `.card:hover .top { opacity: 0; }`. Hover works; it just has to live in Custom CSS.
- **Click to open (tabs, panels, "read more"):** since `:target` can't work, use the radio-button technique (credit: tessisamess). Hidden `<input type="radio" name="x">` elements inside a `<form>`, then in Custom CSS: `.pick-1:checked ~ .panel-1 { display: block; }`. One shared `name` means one open at a time. Works by click or tap, no JavaScript.
- **Shapes:** `clip-path: polygon(...)` works in Custom CSS. If a fading layer escapes its clip in Chrome, give the child layers `clip-path: inherit`.

## 5. What a small fix could look like (proposal, not done)

- Keep user `id`s in posts and Custom Text, perhaps under a fixed prefix, so `:target` and anchor-based CSS work. DW already protects its own ids (it strips user ids starting with `ljs_`), so a prefix scheme fits the existing model.
- Fix the broken links in the S2 / Advanced Customization documentation.

---

Sources: Dreamwidth source on GitHub. `cgi-bin/CSS/Cleaner.pm`; `cgi-bin/LJ/CleanHTML.pm` (eat lists ~line 1611; `cleancss` strips `id` ~line 191; inline style blacklist ~line 839; form controls ~line 515); `cgi-bin/LJ/S2.pm` (`escape_prop_value`, html mode runs `clean_event` and converts newlines to `<br>`, ~line 961). Line numbers as of 2026-11-30.
