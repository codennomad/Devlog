<div align="center">

# Devlog

### The build log of the codennomad fleet — the story behind the projects: decisions, mistakes, and evolution.

<br />

[![Stars](https://img.shields.io/github/stars/codennomad/Devlog?style=for-the-badge)](https://github.com/codennomad/Devlog/stargazers)
[![Forks](https://img.shields.io/github/forks/codennomad/Devlog?style=for-the-badge)](https://github.com/codennomad/Devlog/network/members)
[![License](https://img.shields.io/github/license/codennomad/Devlog?style=for-the-badge)](./LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/codennomad/Devlog?style=for-the-badge)](https://github.com/codennomad/Devlog/commits)
[![Top language](https://img.shields.io/github/languages/top/codennomad/Devlog?style=for-the-badge)](https://github.com/codennomad/Devlog)

<br />

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Markdown](https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

<sub>🚧 Deploy coming soon — intended home: <code>devlog.codennomad.com</code></sub>

</div>

---

## 📖 What & Why

A **status page** tells you whether a system is up *right now*. A **devlog** tells you *how it got there*.

Devlog is a static site that publishes the narrative of the codennomad fleet — the decisions, the mistakes, the fixes, and the evolution of each project over time. It's the counterpart to [Helm](https://helm.codennomad.com), the fleet's live ops dashboard: Helm answers *"is it working?"*, Devlog answers *"why is it built this way?"*.

It exists for three reasons:

1. **Portfolio** — it shows *how the work is thought through*, not just the finished result. Finished code hides the decisions; here they stay in the open.
2. **External memory** — durable history that doesn't live only in one person's head.
3. **A pretext to document** — once there's a place to write, the habit follows.

No database, no heavy build. One entry = one Markdown file. Documentation the way it should be.

---

## ✨ Features

- 📝 **Content collections** — each entry is a plain Markdown file with a typed frontmatter schema (Astro + Zod validation).
- 🖤 **Mono + red theme** — terminal-inspired "ship's log" aesthetic; monospace for identity (headers, dates, titles, code), serif for the reading body.
- 🗂️ **Per-project pages** — entries are tagged with project codenames and grouped into dedicated project views.
- 🕓 **Timeline by year** — the index groups entries chronologically, newest first.
- 📡 **RSS feed** — auto-generated at `/rss.xml`.
- 🏷️ **Tags & drafts** — filter by topic; drafts stay out of the published build.
- ⚡ **Fully static** — no runtime, no database; ships as plain HTML.

---

## 🛠️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Astro 5](https://astro.build) (static output) |
| Language | TypeScript (strict) |
| Content | Markdown via Astro Content Collections + Zod schema |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/vite`, `@theme` block — no config file) |
| Feed | `@astrojs/rss` |

---

## 🏗️ Architecture

The whole site is a thin static layer over a Markdown corpus:

```
src/content/entries/*.md          ← the source of truth (one file = one entry)
        │
        ▼
src/content.config.ts             ← glob loader + Zod schema (title, date, summary, projects, tags, draft)
        │
        ▼  getCollection("entries")
        ├── src/pages/index.astro              → home timeline (grouped by year)
        ├── src/pages/entries/[...id].astro    → individual entry pages
        ├── src/pages/projects/[project].astro → per-project entry lists
        └── src/pages/rss.xml.ts               → RSS feed
        │
        ▼  astro build
      dist/                        ← static HTML, ready to serve
```

Entries with `draft: true` are filtered out of every published view. Project pages are generated from the union of all `projects` codenames referenced across entries.

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# install dependencies
npm install

# start the dev server → http://localhost:4321
npm run dev

# build the static site → dist/
npm run build

# preview the production build locally
npm run preview
```

---

## 📁 Project Structure

```
Devlog/
├── astro.config.mjs          # Astro + Tailwind (Vite plugin) config
├── tsconfig.json             # extends astro/tsconfigs/strict
├── public/
│   └── favicon.svg
└── src/
    ├── content.config.ts     # entries collection + Zod schema
    ├── content/
    │   └── entries/          # ← the devlog posts (Markdown)
    ├── components/
    │   └── EntryCard.astro   # entry teaser card
    ├── layouts/
    │   └── Base.astro        # shared page shell (header/footer)
    ├── pages/
    │   ├── index.astro       # home timeline
    │   ├── entries/[...id].astro
    │   ├── projects/[project].astro
    │   └── rss.xml.ts        # RSS feed
    └── styles/
        └── global.css        # Tailwind @theme (mono + red tokens)
```

---

## ✍️ Adding an Entry

Create a new Markdown file in `src/content/entries/`. The filename (slug) becomes the entry URL: `entries/<slug>`.

```markdown
---
title: "Your entry title"
date: 2026-08-13
summary: "One or two sentences that show up on cards and in the RSS feed."
projects: ["reaper", "nexus"]   # project codenames this entry touches (optional)
tags: ["backend", "decision"]   # topic tags (optional)
draft: false                    # true = hidden from the published build
---

Your story in Markdown. Explain the decision, the mistake, the fix — the *why*.
```

The frontmatter is validated against the Zod schema in `src/content.config.ts`:

| Field | Type | Required | Default |
|---|---|---|---|
| `title` | string | ✅ | — |
| `date` | date | ✅ | — |
| `summary` | string | ✅ | — |
| `projects` | string[] | — | `[]` |
| `tags` | string[] | — | `[]` |
| `draft` | boolean | — | `false` |

A build will fail loudly if the frontmatter doesn't match — that's the schema doing its job.

---

## 📸 Screenshots

> Screenshots coming soon.

---

## 📝 License

Released under the [MIT License](./LICENSE). © 2026 codennomad.
