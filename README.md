# BitsAarambh — Portfolio & Blog

A fast, SEO-optimized portfolio and blog for **BitsAarambh**, a solo software
development and contracting practice. Built with Astro, TypeScript, Tailwind CSS,
and MDX content collections. Static output, deploys to Cloudflare Pages.

## Stack

- **[Astro](https://astro.build)** (static output) + TypeScript (strict)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **MDX** + Astro **Content Collections** with Zod schemas
- **astro:assets** for image optimization
- Self-hosted variable fonts (Inter + JetBrains Mono) via Fontsource
- `@astrojs/sitemap`, RSS feed, `robots.txt`, JSON-LD structured data

## Getting started

```bash
npm install
npm run dev        # local dev server at http://localhost:4321
npm run build      # type-check (astro check) + static build to ./dist
npm run preview    # preview the production build locally
```

`npm run build` runs `astro check` first, so the build fails on any type error.

## Project structure

```
src/
  components/        Header, Footer, SEO, ThemeToggle, cards, PageHeader
    tools/           Interactive client-side tool islands (JwtDecoder)
  content/
    blog/            Blog posts (.mdx)
    projects/        Case studies (.mdx)
    certifications/  Certifications (.md)
  layouts/           BaseLayout (head, SEO, theme, header/footer)
  lib/               jsonld.ts (structured data), utils.ts
  pages/             Routes (see below)
  styles/            global.css (Tailwind + theme tokens)
  assets/images/     Source images optimized by astro:assets
  consts.ts          ⭐ Site config: URL, author, nav, services, form key
  content.config.ts  Collection schemas
public/              Static files served as-is (favicon, og image, robots, _headers)
```

### Routes

| Route | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/work`, `/work/[slug]` | `projects` collection |
| `/blog`, `/blog/[slug]` | `blog` collection |
| `/blog/tag/[tag]` | tag index pages |
| `/tools` | interactive islands (JWT decoder) |
| `/certifications` | `certifications` collection |
| `/about`, `/contact` | static pages |
| `/rss.xml`, `/sitemap-index.xml`, `/robots.txt` | generated |

## First things to edit

Open **`src/consts.ts`** and update:

- `SITE.url` — your real production domain (used for canonicals, sitemap, OG, JSON-LD)
- `AUTHOR` — founder name, email, and social profiles (powers Person/Organization JSON-LD)
- `WEB3FORMS_ACCESS_KEY` — see [Contact form](#contact-form)

Then replace the **placeholder content** (every seeded entry is marked with a
"Placeholder" note) and the placeholder images in `src/assets/images/` and
`public/og-default.svg` (swap for a 1200×630 PNG/JPG for best social previews).

## Adding content

You can add content two ways: a **visual editor** (Keystatic) or by **hand-editing
the files**. Both write to the same files in `src/content/` — pick whichever you prefer.

### Option A — Keystatic visual editor (recommended)

A local content editor for the **blog** and **case studies** collections.

```bash
npm run dev
# then open http://localhost:4321/keystatic
```

Write your post in the editor (title, body, tags, image upload, draft toggle) and
hit **Save** — Keystatic writes the `.mdx` file to `src/content/` for you. Then:

```bash
git add -A && git commit -m "Add post" && git push
```

Cloudflare Pages rebuilds and deploys automatically. Keystatic only runs during
`npm run dev` — it is **excluded from the production build**, so the live site stays
pure-static with no admin exposed. Configure fields in `keystatic.config.ts`.

### Option B — Hand-edit the files

#### A blog post

Create `src/content/blog/my-post.mdx`:

```mdx
---
title: 'My Post Title'
description: 'One-sentence summary used for SEO and cards.'
pubDate: 2026-06-06
updatedDate: 2026-06-10   # optional
tags: ['Java', 'Cloud']
heroImage: '../../assets/images/my-image.png'   # optional
canonicalUrl: 'https://elsewhere.com/original'  # optional, if cross-posted
draft: false              # true hides it from listings/RSS and adds noindex
---

Your MDX content here.
```

The URL is derived from the filename: `my-post.mdx` → `/blog/my-post/`.
Tag pages are generated automatically from each post's `tags`.

#### A case study

Create `src/content/projects/my-project.mdx`:

```mdx
---
title: 'Project Name'
client: 'Client Name'        # optional
summary: 'Short summary for cards.'
problem: 'What was wrong.'
approach: 'How you solved it.'
stack: ['Java 21', 'Spring Boot', 'AWS']
outcome: 'The measurable result.'
featured: true               # show on the home page
order: 1                     # sort order (ascending)
heroImage: '../../assets/images/my-project.png'   # optional
---

Long-form write-up in MDX.
```

#### A certification

Create `src/content/certifications/my-cert.md`:

```md
---
name: 'Certification Name'
issuer: 'Issuing Body'
issueDate: 2025-09-12
credentialId: 'ABC-123'                  # optional
credentialUrl: 'https://verify.example'  # optional
logo: '../../assets/images/issuer.png'   # optional
---
```

## Contact form

The contact form uses **[Web3Forms](https://web3forms.com)** (free, no backend
required for a static site):

1. Get a free access key at <https://web3forms.com> (it is safe to expose publicly).
2. Paste it into `WEB3FORMS_ACCESS_KEY` in `src/consts.ts`.

If the key is empty, the contact page automatically falls back to a `mailto:`
link to `AUTHOR.email`.

## Theming

- One restrained accent color is defined as `--color-accent-*` in
  `src/styles/global.css`. Change those values to rebrand.
- Dark/light mode is class-based, system-preference aware, and persisted to
  `localStorage`. A small inline script in `BaseLayout.astro` applies the theme
  before first paint, so there is no flash of the wrong theme.

## Deploying to Cloudflare Pages

This site builds to fully static files in `./dist`.

**Via the dashboard:**

1. Push this repo to GitHub/GitLab.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Set the build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to the production branch redeploys automatically.

**Via Wrangler (optional):**

```bash
npm run build
npx wrangler pages deploy dist
```

After deploying, set your custom domain in Cloudflare Pages and update
`SITE.url` in `src/consts.ts` to match (then redeploy so canonicals, the
sitemap, and JSON-LD use the right host).

`public/_headers` adds long-lived caching for hashed assets and a few security
headers — Cloudflare Pages applies it automatically.
