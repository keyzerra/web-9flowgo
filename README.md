<div align="center">

<img src="public/favicon.svg" width="88" height="88" alt="9FlowGo logo">

# 9FlowGo website

The home page and docs of [9FlowGo](https://github.com/keyzerra/9FlowGo), a free and open source AI gateway for Claude Code, Codex, Cursor, and other coding tools.

[![Next.js 16](https://img.shields.io/badge/Next.js-16-1d3c3a?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-1d3c3a?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-1d3c3a?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
![Static export](https://img.shields.io/badge/output-static-2f8f7a)
![English and Indonesian](https://img.shields.io/badge/languages-EN%20%C2%B7%20ID-2f8f7a)

[Run it](#run-it) · [Edit the content](#edit-the-content) · [Project layout](#project-layout) · [Publish](#publish) · [Bahasa Indonesia](README.id.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/home-dark.webp">
  <img src=".github/images/home-light.webp" width="860" alt="The home page: Hit the limit, keep coding, in front of a moving wall of dashboard windows">
</picture>

</div>

> Looking for the program itself? It lives in [keyzerra/9FlowGo](https://github.com/keyzerra/9FlowGo).

## What is inside

- **Home page.** What 9FlowGo does, the 28 tools it connects, and how to install it.
- **Docs.** 21 pages, written in Markdown, with a search that opens with <kbd>Ctrl</kbd> <kbd>K</kbd>.
- **Two languages.** English at `/` and Indonesian at `/id/`, with the same pages in both.
- **Light and dark.** Follows the system, or the visitor's choice.
- **Fully static.** The build is a folder of files: no server, database, or tracking.
- **Ready for search engines.** Titles, descriptions, structured data, a sitemap, and `llms.txt` are made during the build.

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/docs-dark.webp">
  <img src=".github/images/docs-light.webp" width="860" alt="A docs page, with the menu on the left and a dashboard screenshot">
</picture>
</div>

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/keyzerra/web-9flowgo.git
cd web-9flowgo
npm install
npm run dev
```

Open <http://localhost:3200>.

| Command | What it does |
|---|---|
| `npm run dev` | Development server on port 3200 |
| `npm run build` | Writes the finished site to `out/` |
| `npm start` | Serves `out/` to try the build |
| `npm run icons` | Rebuilds `lib/icons.ts` after an icon is added |

## Edit the content

Every text exists in English and Indonesian. Change both.

**A docs page** is one Markdown file per language with the same name, such as `content/docs/en/combos.md` and `content/docs/id/combos.md`. It starts with the title and description for search engines; the build stops if they are missing:

```markdown
---
title: Automatic model fallback with combos
description: Group several AI models under one name. When one hits its limit...
---

# Combos
```

- Leave colons out of `title`. Keep it under about 60 characters, and `description` between 100 and 160.
- Write links as `/docs/name/` in both languages. The `/id` part is added for you.
- Images are only a file name, such as `combos.webp`, taken from `public/docs/en` or `public/docs/id`.
- To add a page, put its name in the menu in `lib/docs.ts` too.

**The home page** keeps its texts at the top of each component, in `TEXT`.

**An icon** comes from [Material Symbols](https://fonts.google.com/icons). Add its name to `scripts/icons.mjs`, then run `npm run icons`.

## Project layout

| Path | Holds |
|---|---|
| `app/(en)`, `app/id` | The routes of each language |
| `app/globals.css` | All styles and colors |
| `app/motion.css` | All animations |
| `components/` | Page sections and their texts |
| `content/docs/` | The docs, one folder per language |
| `lib/site.ts` | Site address, install commands, and the list of tools |
| `lib/docs.ts` | The docs menu and the Markdown renderer |
| `lib/schema.ts` | Structured data for search engines |
| `public/` | Screenshots, tool logos, and link previews |

## Publish

`npm run build` writes everything to `out/`, ready for any static host. The site is made for the root of a domain, `9flowgo.keyzerra.com`. To use another one, change `SITE_URL` in `lib/site.ts`.

## Contributing

Found a mistake or an unclear page? [Open an issue](https://github.com/keyzerra/web-9flowgo/issues) or send a pull request. Problems with the program itself belong in [9FlowGo's issues](https://github.com/keyzerra/9FlowGo/issues).

## Credits

9FlowGo is a rewrite of [9Router](https://github.com/decolua/9router) in Go. Icons are from [Material Symbols](https://fonts.google.com/icons) and [Simple Icons](https://simpleicons.org), and the typeface is [Outfit](https://fonts.google.com/specimen/Outfit). Tool names and logos belong to their makers.

<div align="center">
<br>

Made with ❤️ by [Keyzerra](https://keyzerra.com)

</div>
