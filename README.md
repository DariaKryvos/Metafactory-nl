# MetaFactory website

The public website of [MetaFactory](https://metafactory.nl), an Amsterdam software-engineering company that combines consultancy with its own AI delivery platform, **OpenJCockpit**.

The site presents MetaFactory's services, cases, blog, vacancies and team, and lets visitors request a conversation or an OpenJCockpit demo. All editable content is managed in **Sanity**, a headless CMS. The Sanity Studio runs inside this same app at `/studio`.

| Page | Route | Content source |
| --- | --- | --- |
| Home | `/` | Sanity – Homepage |
| Consultancy | `/consultancy` | Sanity – Consultancy page |
| OpenJCockpit | `/openjcockpit` | Code (`components/openjcockpit.tsx`) |
| Cases | `/cases`, `/cases/[slug]` | Sanity – Case Studies |
| Blogs | `/blogs`, `/blogs/[slug]` | Sanity – Posts, Authors, Categories |
| Werken bij | `/werken-bij`, `/werken-bij/[slug]` | Sanity – Vacancies |
| Over ons | `/over-ons` | Sanity – Team Members |
| Contact | `/contact` (also a popup on every page) | Code (`components/contact-dialog.tsx`) |
| CMS | `/studio` | Sanity Studio |

---

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components, Turbopack) |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4 |
| CMS | [Sanity 5](https://www.sanity.io) (embedded Studio, GROQ queries, Live Content API via `next-sanity`) |
| Images | `next/image` + Sanity image CDN (`@sanity/image-url`) |
| Testing | Vitest + Testing Library |
| Code quality | ESLint (`eslint-config-next`), TypeScript strict type check |
| CI | GitHub Actions: lint, type check, tests and production build on every pull request; automated PR review (Robin) |

Requirements: **Node.js 22+** (CI uses Node 24) and npm.

---

## Architecture

```
Browser
  │
  ▼
Next.js app (Server Components)
  ├─ app/(site)/…           pages: data fetched on the server, cached with 'use cache'
  │     └─ sanity/lib/data.ts ──► GROQ queries ──► Sanity Content Lake (production dataset)
  ├─ app/studio/…           Sanity Studio (editors work here)
  └─ <SanityLive />         listens for published changes and revalidates cached pages
```

**How data flows**

1. Pages under `app/(site)` are Server Components. They never call Sanity directly. Instead they call typed fetch functions in `sanity/lib/data.ts`, such as `getHomepage()`, `getCases()` or `getPost(slug)`.
2. Each fetch function runs a GROQ query from `sanity/lib/queries.ts` through `sanityFetch` (Live Content API) and is cached with Next.js Cache Components (`'use cache'`, `cacheLife('hours')`, `cacheTag(…)`).
3. When an editor publishes in the Studio, `<SanityLive />` in the site layout revalidates the matching cache tags, so changes appear within seconds without a rebuild. `cacheLife('hours')` is only a safety net.
4. Detail pages (`/blogs/[slug]`, `/cases/[slug]`, `/werken-bij/[slug]`) are prerendered with `generateStaticParams`. New documents published later are rendered on their first request.

**Project structure**

```
app/
  (site)/              public website; its layout adds header, footer, contact popup and SanityLive
  studio/              Sanity Studio mounted at /studio
  globals.css          Tailwind theme: brand colours (primary, secondary, accent)
  icon.png, favicon.ico, apple-icon.png   browser and home-screen icons
components/            UI components (one file per page area, plus shared pieces)
  page-hero.tsx        shared hero for inner pages
  split-cta.tsx        shared closing section (text panel + photo)
  eyebrow.tsx          shared section label ("— OVER ONS")
  site-header.tsx, site-footer.tsx, contact-dialog.tsx
sanity/
  env.ts               reads the Sanity environment variables
  lib/                 client, live, queries, data (fetch functions), types, image helper
  schemaTypes/         content model (documents + reusable objects)
  structure.ts         Studio sidebar (singletons + collections)
public/                static images, logos, video
__tests__/             Vitest tests
.github/workflows/     CI and PR review
```

**Conventions**

- **Server first:** components are Server Components unless they need browser APIs. Client components (popups, the video, the footer photo) are marked `'use client'` and kept small.
- **Shared components:** shared UI is reused rather than copied: `PageHero`, `SplitCta` and `Eyebrow` give every page the same look.
- **One source of truth for data:** query → type → fetch function. When a query's projection changes, update its type in `sanity/lib/types.ts` in the same change.

---

## Local setup

```bash
# 1. Install dependencies
npm ci

# 2. Create your local environment file and fill in the values
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

- Website: <http://localhost:3000>
- Studio: <http://localhost:3000/studio>. Log in with a Sanity account that has access to the project.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | yes | Sanity project ID (`qxwvrvib`). |
| `NEXT_PUBLIC_SANITY_DATASET` | yes | Dataset to read from: `production` (live), or `acceptance` for the acceptance environment (see DTAP). |
| `NEXT_PUBLIC_SANITY_API_VERSION` | no | Sanity API version date. Defaults to `2026-11-19`. |
| `SANITY_API_READ_TOKEN` | no | Read token, only needed for drafts or a private dataset. Never commit it; store it as a secret in CI and hosting. |

`.env*` files are ignored by git, except `.env.example`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload. |
| `npm run build` | Production build (also run in CI). |
| `npm start` | Serve the production build. |
| `npm run lint` | ESLint. |
| `npm run typecheck` | Generates Next.js route types and runs `tsc --noEmit`. |
| `npm test` / `npm run test:watch` | Vitest, once or in watch mode. |
| `npx sanity schema deploy` | Upload the schema in `sanity/schemaTypes` to Sanity (run after schema changes). |

---

## Content model

The schema lives in `sanity/schemaTypes`. The Studio sidebar is configured in `sanity/structure.ts`.

### Singletons (one document each, fixed ID)

| Type | ID | Used for |
| --- | --- | --- |
| `globalSettings` | `globalSettings` | Site name, logo, main navigation (header). |
| `homepage` | `homepage` | Homepage hero, cards, OpenJCockpit section, expertise and closing section. |
| `consultancyPage` | `consultancyPage` | Consultancy hero, expertise cards, approach steps, case cards, closing banner. |

### Collections

| Type | Key fields | Used on |
| --- | --- | --- |
| `post` | title, slug, author → `author`, categories → `category`, coverImage, excerpt, publishedAt, body | `/blogs`, `/blogs/[slug]` |
| `author` | name, slug, photo, bio | Blog posts |
| `category` | title, slug, description | Blog category tabs |
| `caseStudy` | title, client, slug, shortDescription, tags, coverImage, images, challengeTitle/Text, quote (text, name, role, photo), resultTitle/Text, highlights, order | `/cases`, `/cases/[slug]` |
| `vacancy` | title, slug, location, employmentType, shortDescription, body, requirements, applicationUrl, publishedAt, closingDate, isActive | `/werken-bij`, `/werken-bij/[slug]` |
| `teamMember` | name, slug, role, photo (with hotspot/crop), bio, linkedIn, order | `/over-ons` |
| `service` | – | Not used on the website yet. |

### Reusable objects

- `blockContent`: rich text (headings, lists, links, images with alt text and caption). Rendered by `components/rich-text.tsx`.
- `seo`: SEO and social sharing fields per document.

### Editing tips

- **Teal part of a heading:** put it between asterisks, e.g. `Software-expertise voor *complexe uitdagingen.*`
- **Ordering:** team members and cases are shown in their *Display Order*, lowest number first.
- **Hiding a vacancy:** untick *Active Vacancy*. It disappears from the site without being deleted.
- **Image crops:** setting a hotspot or crop on a team photo changes how that photo is cropped on the website.

---

## Deployment: DTAP

The project follows the **DTAP** street (Development → Test → Acceptance → Production). Every change passes all four stages before it reaches visitors.

| Stage | Where | Source | Sanity dataset | Purpose |
| --- | --- | --- | --- | --- |
| **D**evelopment | Developer's machine (`npm run dev`) | Feature branch | `production` (read-only use) or a personal dataset | Build and try out changes. |
| **T**est | Automatic preview deployment per pull request | Pull request → `acceptance` | `acceptance` | CI checks plus a preview URL for each change; reviewed in the PR. |
| **A**cceptance | Fixed acceptance URL | `acceptance` branch | `acceptance` | MetaFactory reviews and approves complete releases on production-like data. |
| **P**roduction | metafactory.nl | `main` branch | `production` | The live site. |

### Workflow

1. **Develop:** create a branch from `acceptance`, e.g. `feat/contact-form-backend`. Commit using [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `docs:`, …).
2. **Test:** open a pull request into `acceptance`. CI must pass (lint, type check, tests, build) and the change is reviewed on its preview deployment.
3. **Accept:** after merging, the acceptance environment updates automatically. MetaFactory checks the release there and gives approval.
4. **Release:** open a pull request from `acceptance` into `main`. Merging it deploys to production. Tag the release (`v1.2.0`) so it can be traced and rolled back.

### Content and schema changes

- **Schema changes:** run `npx sanity schema deploy` against the `acceptance` dataset first, and against `production` when the release goes live.
- **New content structures:** test them in the `acceptance` dataset. Editors publish real content in `production`.
- **Refreshing acceptance content:** to copy production content to acceptance, run `npx sanity dataset copy production acceptance`.

### Hosting configuration

Every environment needs the variables from [Environment variables](#environment-variables), with `NEXT_PUBLIC_SANITY_DATASET` set per stage (`acceptance` or `production`). CI reads the Sanity values from GitHub repository variables and secrets (see `.github/workflows/ci.yml`).

> **Status:** CI on pull requests is in place. Setting up the hosting, the `acceptance` branch and dataset, and branch protection is the next step. Until then, changes go from Development straight to `main`.
# Metafactory-nl
