# Archive — React + Vite site

This repository is a static, monochrome website for an anonymous archive of security research notes and writeups. It is designed to feel quiet, minimal, and archival rather than promotional.

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## Adding a new article

Place a Markdown file in `content/writeups/` and include YAML frontmatter like this:

```md
---
title: HTB Lame
date: 2026-07-11
category: HackTheBox
summary: Initial foothold through an SMB vulnerability.
tags:
  - SMB
  - Enumeration
slug: htb-lame
---

# Content begins here
```

The site automatically discovers every Markdown file in `content/writeups/` during build. No React component edits are required when a new file is added.

## Notes

- The site uses a hash-based router for GitHub Pages compatibility.
- The vault supports instant local search across titles, tags, categories, and article content.
- Static SEO files are generated in `public/robots.txt` and `public/sitemap.xml`.
