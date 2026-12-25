# Elite Club — Detailed Engineering Report & Project Summary

> **Project:** Elite (*"Where Leaders Are Made"*) — College Club Portfolio & Management Portal  
> **Workspace:** `d:\club` (Git branch: `main`, greenfield build)  
> **Primary Design Reference:** Stitch project **Elite Design** (`projects/10722045396920709790`)  
> **Date:** December 25, 2026

---

## 1. Executive Summary

A complete, production-ready **Elite** web application has been designed, implemented, tested, and visually verified in `d:\club`. The platform replaces static hand-edited club pages with a **database-backed server-rendered architecture** so authorized administrators can manage all **26 individual member profiles**, **events**, and **contact inquiries** immediately without GitHub commits or Netlify rebuilds.

**Headline verification status:**
- `prettier --check .` → **Pass** (`exit 0`)
- `astro check` (`61` files) → **Pass** (`0` errors, `0` warnings, `0` hints)
- `eslint .` → **Pass** (`0` errors, `0` warnings)
- `vitest run` → **Pass** (`14/14` unit tests across `2` files)
- `astro build` → **Pass** (SSR Netlify function built in `4.05s`)
- `playwright test` → **Pass** (`6/6` E2E tests including `390px` / `768px` / `1280px` overflow checks)
- Bundle secret scan (`dist/_astro/*`) → **Pass** (`0` secret matches)
- Visual QA screenshots → **Verified** across Light/Dark themes and Mobile/Tablet/Desktop viewports (`0` console errors, `0` failed requests)

> [!IMPORTANT]
> **Live Supabase & Deployment Status:** No Supabase credentials, GitHub remote, or Netlify site were connected during this build. All SQL migrations, RLS policies, Storage rules, SSR auth guards, and Netlify configs are ready to connect. Until `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_PUBLISHABLE_KEY` are supplied, public pages render clearly marked **preview placeholder data** and admin sign-in stays strictly disabled (no auth bypass).

---

## 2. Visual Showcase (Captured from Running Build)

````carousel
![Elite Homepage — Desktop Light Mode (full page)](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/home-desktop-light.png)
<!-- slide -->
![Elite Homepage Hero — Desktop Dark Mode](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/home-desktop-hero-dark.png)
<!-- slide -->
![Member Portfolio (/members/member-01) — Light Mode](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/member-01-light.png)
<!-- slide -->
![Member Portfolio (/members/member-01) — Dark Mode](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/member-01-dark.png)
<!-- slide -->
![Members Directory (/members) — 26 Profiles & Filters](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/members-desktop.png)
<!-- slide -->
![Event Detail (/events/sample-upcoming-summit)](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/event-detail.png)
<!-- slide -->
![Protected Admin Sign-In (/admin/login)](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/admin-login.png)
<!-- slide -->
![Responsive Tablet (768px) — Homepage](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/home-tablet-768.png)
<!-- slide -->
![Responsive Mobile (390px) — Homepage](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/home-mobile-390.png)
````

---

## 3. Phase 0 Discovery Findings

### 3.1 Repository & Environment
| Item | Finding |
|---|---|
| Workspace (`d:\club`) | Empty directory prior to build; initialized fresh Git repository on branch `main`. |
| Runtime | Node `v24.12.0`, npm `11.12.1`, Git, Python `3.14`. |
| Global CLIs | `pnpm`, `supabase`, `netlify`, `gh` not globally installed. |
| MCP integrations | `stitch` connected & working; `context7` installed; `supabase`, `netlify`, `coderabbit`, `figma`, `mobbin` installed and awaiting sign-in. |

### 3.2 Brand Logo Asset Analysis

![Cropped original Elite logo (456×246)](C:/Users/gopin/.gemini/antigravity/brain/e28f5ab2-b0e7-4a8b-ad8f-917840a21130/report-assets/elite-logo.png)

| Property | Original Upload | Processed Output |
|---|---|---|
| Format / Size | JPEG RGB, `640 × 640` px (`18,311` bytes) | Lossless crop [elite-logo.png](file:///d:/club/public/logo/elite-logo.png) (`456 × 246`, ratio `1.854:1`) |
| Background | Solid near-black (`#010101`), opaque | Framed cleanly in a rounded `#010101` pill container via [BrandLogo.astro](file:///d:/club/src/components/common/BrandLogo.astro) |
| Defect handled | Faint gray vertical scan/compression strip at `x=0..7` (RGB `110–121`) | Cleanly cropped outside the mark (`x=72..528, y=174..420`) without redrawing or recoloring |
| Extracted brand colors | `#FFFFFF` lettering, **`#6E0174`** magenta-purple block, `#010101` ground | Original preserved untouched; UI chrome follows Stitch's royal violet palette |
| Icons generated | — | [favicon.png](file:///d:/club/public/logo/favicon.png) (`64×64`), [apple-touch-icon.png](file:///d:/club/public/logo/apple-touch-icon.png) (`180×180`), original backup [elite-logo-original.jpg](file:///d:/club/public/logo/elite-logo-original.jpg) |

### 3.3 Stitch Design Inventory (`Elite Design`)
Inspected `1` design system (`Elite Club — Design System`) and `15` screens (`5` desktop `1280px`, `5` tablet `768px`, `5` mobile `390px`):
- `Elite Club — Responsive Website` (Desktop / Tablet / Mobile)
- `Elite Club — Member Portfolio` (Desktop / Tablet / Mobile)
- `Elite Club — Style Guide` (Desktop / Tablet / Mobile)
- `Elite Club — Component Library` (Desktop / Tablet / Mobile)
- `Elite Club — Animation States` (Desktop / Tablet / Mobile)

**Key discrepancies identified & resolved:**
1. **Missing screens in Stitch:** `/about`, `/activities`, `/members` (standalone directory), `/events` (standalone listing), `/events/[slug]`, `/contact`, and the entire `/admin/**` interface were not in Stitch. All were built cohesively using the exact Elite Design System tokens.
2. **Member count mismatch:** Stitch showed `4` executives + `4 × 6 = 24` club team members, whereas project requirements specify **26 individual member profiles**. Implemented exactly **26** unique seeded profiles (`4` Executives + `6` Events + `6` Tech & AI + `5` Design & Media + `5` Operations & PR).
3. **Stitch CSS token omissions fixed:** Registered `font-mono` properly to `Spline Sans Mono` in [global.css](file:///d:/club/src/styles/global.css), replaced CDN Tailwind with build-time Tailwind CSS v4, and mapped semantic CSS variables for clean Light/Dark parity.
4. **Image optimization:** Extracted `10` embedded Stitch placeholder images (`8.8 MB` total) and compressed them to WebP in `d:\club\public\images\` (`~735 KB` total — over **91% size reduction**; e.g., `avatar_exec_1_cutout.png` `1,920 KB → 76 KB`, `event_brochure.jpg` `570 KB → 7 KB`).

---

## 4. Architecture & Tech Stack

```mermaid
flowchart LR
    Visitor["Public Visitor"] --> Netlify["Netlify Edge + SSR<br/>(Astro 7)"]
    Admin["Authorized Admin<br/>(2–3 accounts)"] --> Netlify
    Netlify --> MW["src/middleware.ts<br/>Session + Admin Allowlist"]
    MW --> Public["Public SSR Pages<br/>/, /members, /events, /sitemap.xml"]
    MW --> AdminUI["Protected Admin UI<br/>/admin/**"]
    MW --> API["Server API Routes<br/>/api/auth/*, /api/contact, /api/admin/*"]
    Public --> DB[("Supabase PostgreSQL<br/>RLS Enabled")]
    AdminUI --> DB
    API --> DB
    API --> Auth["Supabase Auth<br/>(@supabase/ssr cookies)"]
    API --> Storage["Supabase Storage<br/>elite-media bucket"]
```

### Dependencies & Justification ([package.json](file:///d:/club/package.json))
| Package | Version | Role |
|---|---|---|
| `astro` | `^7.5.3` | Core SSR framework, file-based routing, zero-JS-by-default output |
| `@astrojs/netlify` | `^8.3.0` | Netlify SSR adapter & `_redirects` generation |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.5` | Build-time utility styling bound to Stitch CSS variables |
| `@supabase/supabase-js` | `^2.121.0` | PostgreSQL, Auth, and Storage SDK |
| `@supabase/ssr` | `^0.12.7` | Secure cookie-based SSR session management |
| `zod` | `^4.6.7` | Runtime validation for API payloads, URLs, slugs, and forms |
| `@astrojs/check`, `typescript` | `^0.9.12` / `^5.7.3` | Strict TypeScript & Astro diagnostics |
| `eslint`, `eslint-plugin-astro`, `prettier`, `prettier-plugin-astro` | dev | Code quality and formatting |
| `vitest`, `@playwright/test` | `^3.0.0` / `^1.50.0` | Unit & browser E2E testing |

### Folder Structure
```text
d:\club\
├── public/
│   ├── logo/                 # elite-logo.png, elite-logo-original.jpg, favicon.png, apple-touch-icon.png
│   ├── images/               # 10 optimized WebP placeholder assets
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── admin/            # ConfirmDialog, EventForm, MemberForm
│   │   ├── common/           # BrandLogo, ContactForm, Footer, Header, SEOHead, ThemeToggle
│   │   └── home/             # EventsDeck, GalleryMarquee, HeroDeck, TeamSection
│   ├── layouts/              # MainLayout.astro, AdminLayout.astro
│   ├── lib/
│   │   ├── data/             # placeholders.ts (26 starter members + 3 sample events)
│   │   ├── queries/          # content.ts (Supabase reads with placeholder fallback)
│   │   ├── supabase/         # config.ts, server.ts (SSR cookies), browser.ts
│   │   ├── utils/            # security.ts (slugify, safeUrl, detectImageMime, safeJsonLd)
│   │   └── validation/       # schemas.ts (Zod v4 schemas)
│   ├── pages/
│   │   ├── admin/            # login, index, events/*, members/*, messages
│   │   ├── api/              # auth/*, contact, admin/upload, admin/events/*, admin/members/*, admin/messages/*
│   │   ├── events/           # index.astro, [slug].astro
│   │   ├── members/          # index.astro, [slug].astro
│   │   ├── index.astro, about.astro, activities.astro, contact.astro, 404.astro
│   │   └── sitemap.xml.ts
│   ├── styles/global.css
│   ├── env.d.ts
│   └── middleware.ts
├── supabase/
│   ├── migrations/0001_initial_schema.sql
│   └── seed.sql
├── tests/
│   ├── unit/                 # security.test.ts, schemas.test.ts
│   └── e2e/                  # public-and-auth.spec.ts
├── astro.config.mjs, netlify.toml, eslint.config.mjs, .prettierrc.json, tsconfig.json
├── vitest.config.ts, playwright.config.ts, .env.example, .gitignore, README.md
```

---

## 5. Complete Route & API Inventory

### Public Pages
| Route | File | Key Capabilities |
|---|---|---|
| `/` | [index.astro](file:///d:/club/src/pages/index.astro) | Hero fanned card deck, Mission/Vision/Areas of Interest, Gallery marquee + zoom modal, Events stacked deck + status filter pills, Team (Faculty, Executives, Club Teams marquee w/ tabs, Mentors), Contact form, `Organization` JSON-LD |
| `/about` | [about.astro](file:///d:/club/src/pages/about.astro) | Club mission, vision, 4 core objectives, History & Achievements placeholder cards, Faculty Coordinators |
| `/activities` | [activities.astro](file:///d:/club/src/pages/activities.astro) | Activity gallery grid with zoom lightbox & 4 focus tracks |
| `/members` | [members/index.astro](file:///d:/club/src/pages/members/index.astro) | Searchable & team-filterable directory of all 26 published member profiles |
| `/members/[slug]` | [members/[slug].astro](file:///d:/club/src/pages/members/[slug].astro) | Editorial 3D depth portrait stage, vertical depth name/role text, `01 Impact`, `02 Person`, `03 Arsenal`, Copy Link button, member switcher, `Person` JSON-LD, HTTP `404` on missing/unpublished |
| `/events` | [events/index.astro](file:///d:/club/src/pages/events/index.astro) | Filterable event catalog (`all`, `upcoming`, `ongoing`, `completed`) |
| `/events/[slug]` | [events/[slug].astro](file:///d:/club/src/pages/events/[slug].astro) | Stacked royal-violet poster card, date/venue, safe external registration link, full description, `Event` JSON-LD, HTTP `404` on draft/missing |
| `/contact` | [contact.astro](file:///d:/club/src/pages/contact.astro) | Club contact cards + validated `ContactForm` |
| `/sitemap.xml` | [sitemap.xml.ts](file:///d:/club/src/pages/sitemap.xml.ts) | Dynamic XML sitemap including static pages + every published member & event URL |
| `/robots.txt` | [robots.txt](file:///d:/club/public/robots.txt) | Allows public indexing; disallows `/admin/` and `/api/` |
| `/404` | [404.astro](file:///d:/club/src/pages/404.astro) | Branded error page |

### Protected Admin Pages (`noindex, nofollow`, `no-store`)
| Route | File | Purpose |
|---|---|---|
| `/admin/login` | [login.astro](file:///d:/club/src/pages/admin/login.astro) | Email/password sign-in (no signup; shows config notice if Supabase unset) |
| `/admin` | [admin/index.astro](file:///d:/club/src/pages/admin/index.astro) | Overview metrics (published members, upcoming/draft events, messages) |
| `/admin/events` | [admin/events/index.astro](file:///d:/club/src/pages/admin/events/index.astro) | Table with View, Edit, Publish, Complete, Unpublish, Delete (w/ `alertdialog`) |
| `/admin/events/new` | [admin/events/new.astro](file:///d:/club/src/pages/admin/events/new.astro) | Create event with auto-slug & validated image upload |
| `/admin/events/[id]/edit` | [admin/events/[id]/edit.astro](file:///d:/club/src/pages/admin/events/[id]/edit.astro) | Edit existing event |
| `/admin/members` | [admin/members/index.astro](file:///d:/club/src/pages/admin/members/index.astro) | Directory table with View, Edit, Publish/Unpublish, Delete (w/ `alertdialog`) |
| `/admin/members/new` | [admin/members/new.astro](file:///d:/club/src/pages/admin/members/new.astro) | Create member profile with photo & optional cutout upload |
| `/admin/members/[id]/edit` | [admin/members/[id]/edit.astro](file:///d:/club/src/pages/admin/members/[id]/edit.astro) | Edit existing member profile |
| `/admin/messages` | [admin/messages.astro](file:///d:/club/src/pages/admin/messages.astro) | View & delete contact form submissions |

### Server API Routes
| Endpoint | Method(s) | Auth | Validation / Behavior |
|---|---|---|---|
| `/api/auth/login` | `POST` | Public (same-origin) | Zod check, Supabase password sign-in, checks `admin_users` allowlist; signs out & returns `403` if not allowlisted |
| `/api/auth/logout` | `POST` | Any | Signs out, clears SSR cookies, `303` redirect to `/admin/login` |
| `/api/contact` | `POST` | Public (same-origin) | Honeypot + per-IP rate limit (`5` req / `10 min`) + Zod check; returns honest `503` if DB unconfigured |
| `/api/admin/upload` | `POST` | Admin only | `5 MB` cap, **magic-byte MIME check** (`JPEG/PNG/WebP`), random UUID path in `elite-media` bucket |
| `/api/admin/events` | `POST` | Admin only | Zod validation, unique slug handling (`409`) |
| `/api/admin/events/[id]` | `PATCH`, `DELETE` | Admin only | UUID check, full edit or lightweight status toggle (`draft`/`upcoming`/`ongoing`/`completed`) |
| `/api/admin/members` | `POST` | Admin only | Zod validation, comma-separated skills parsing, unique slug (`409`) |
| `/api/admin/members/[id]` | `PATCH`, `DELETE` | Admin only | UUID check, full edit or lightweight `is_published` toggle |
| `/api/admin/messages/[id]` | `DELETE` | Admin only | UUID check, delete contact message |

---

## 6. Database Schema, RLS & Storage ([0001_initial_schema.sql](file:///d:/club/supabase/migrations/0001_initial_schema.sql))

```mermaid
erDiagram
    AUTH_USERS ||--o| ADMIN_USERS : "allowlisted via user_id"
    ADMIN_USERS {
        uuid user_id PK
        timestamptz created_at
    }
    MEMBERS {
        uuid id PK
        text name
        text slug UK
        text role
        text team_group
        text tenure
        text department
        text academic_year
        int display_order
        text image_url
        text cutout_image_url
        text[] skills
        jsonb social_links
        jsonb stats
        boolean is_published
        boolean is_featured
        timestamptz created_at
        timestamptz updated_at
    }
    EVENTS {
        uuid id PK
        text title
        text slug UK
        text summary
        text description
        timestamptz event_date
        timestamptz end_date
        text location
        text image_url
        text registration_url
        text seats_label
        text status
        boolean is_featured
        timestamptz created_at
        timestamptz updated_at
    }
    CONTACT_MESSAGES {
        uuid id PK
        text full_name
        text email
        text message
        timestamptz created_at
    }
```

| Table / Bucket | Public (`anon`) | Authenticated Non-Admin | Allowlisted Admin (`public.is_admin()`) |
|---|---|---|---|
| `admin_users` | Denied | `SELECT` own row only | `SELECT` own row only (managed via SQL Editor) |
| `members` | `SELECT` where `is_published = true` | `SELECT` where `is_published = true` | Full `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `events` | `SELECT` where `status IN ('upcoming','ongoing','completed')` | Published only (`draft` hidden) | Full `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `contact_messages` | `INSERT` only | `INSERT` only | `SELECT`, `DELETE` |
| Storage `elite-media` | `SELECT` (public read URLs) | `SELECT` only | `INSERT`, `UPDATE`, `DELETE` (`5 MB`, `jpeg`/`png`/`webp`) |

- **`public.is_admin()`:** `SECURITY DEFINER` SQL helper with pinned `search_path = public`.
- **Triggers:** `handle_updated_at()` auto-updates `updated_at` on `members` and `events`.
- **Indexes:** `(is_published, display_order, name)`, `(team_group, tenure)`, `(status, event_date DESC)`, plus unique `slug` constraints.
- **Seed:** [seed.sql](file:///d:/club/supabase/seed.sql) is idempotent (`ON CONFLICT (slug) DO NOTHING`) and creates **26 placeholder member records** + **3 sample events**.

---

## 7. Design System & Accessibility

| Token Category | Light Mode | Dark Mode |
|---|---|---|
| Canvas / Background | `#FFF7FE` | `#16121A` |
| Surface Lowest (cards) | `#FFFFFF` | `#110C14` |
| Surface Container | `#F5EBF7` | `#231E26` |
| Ink / On-Surface | `#1F1A22` | `#E9DFEB` |
| Primary Accent | `#570095` (on `#FFFFFF`) | `#DDB7FF` (on `#490080`) |
| Primary Container | `#7125B4` | `#7125B4` |
| Secondary Container | `#DFBBFE` | `#593C75` |
| Outline Variant | `#CFC2D5` | `#4C4453` |
| Error | `#BA1A1A` | `#FFB4AB` |

- **Typography:** `Bitter` (`700` display/headings), `Poppins` (`400`/`600` body & UI), `Spline Sans Mono` (`500` dates/indices/codes), `Material Symbols Outlined`.
- **Accessibility (WCAG 2.2 AA practices):** Semantic landmarks, skip-to-content link, visible `:focus-visible` outlines, accessible labels on switches/dialogs/forms, `alt` text on images (`aria-hidden` on marquee duplicates), native `<dialog>` lightbox & `alertdialog` confirmations, `@media (prefers-reduced-motion: reduce)` disabling marquees/glow/transitions.

---

## 8. Security Summary

**Controls implemented:**
1. Server-side middleware guard on every `/admin/**` page and `/api/admin/**` endpoint.
2. PostgreSQL RLS enforced on all 4 tables and the `elite-media` Storage bucket.
3. No public signup; `admin_users` allowlist check immediately signs out unauthorized users.
4. No `service_role` key used anywhere; `dist/_astro/*` secret scan confirmed `0` hits.
5. `astro.config.mjs` enables `security.checkOrigin: true`; API handlers also check `Origin` via `isSameOrigin()`.
6. Strict URL sanitization (`safeUrl` rejects `javascript:`, `data:`, and `//...`), open-redirect defense (`safeInternalPath`), JSON-LD script-breakout escaping (`safeJsonLd`), and magic-byte image inspection (`detectImageMime`).
7. HTTP headers in [netlify.toml](file:///d:/club/netlify.toml): `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, and a strict `Content-Security-Policy` allowing only self, Google Fonts, and `*.supabase.co`/`*.supabase.in`.

> [!NOTE]
> **Dependency Audit Note (`npm audit --omit=dev`):** Reported `15` transitive advisories (`12` moderate, `3` high) nested inside `@astrojs/netlify` → `@netlify/vite-plugin` → `@netlify/dev` (`tar`, `minimatch`, `css-what`). These sit in build/local-dev adapter tooling rather than app runtime code. Do **not** run `npm audit fix --force` because it downgrades `@astrojs/netlify` to a breaking major (`7.0.2`). Track upstream `@astrojs/netlify` patch releases.

---

## 9. QA, Testing & Visual Verification

### Final Verification Matrix
| Check | Result | Details |
|---|---|---|
| Formatting (`npm run format:check`) | **Pass** | All matched files follow Prettier style (`exit 0`) |
| Linting (`npm run lint`) | **Pass** | `0` errors, `0` warnings (`exit 0`) |
| Type Checking (`npm run check`) | **Pass** | `61` files: `0` errors, `0` warnings, `0` hints |
| Production Build (`npm run build`) | **Pass** | SSR Netlify bundle built in `4.05s` |
| Unit Tests (`npm test`) | **Pass** | `14/14` passed (`security.test.ts`: 9, `schemas.test.ts`: 5) |
| Integration Tests (live Supabase) | **Pending** | Awaits live Supabase project credentials |
| E2E Tests (`npm run test:e2e`) | **Pass** | `6/6` passed on Chromium (`26.6s` in batch / `6.0s` standalone) |
| Security Review | **Pass** | Static review + RLS/API checks + `0` secret matches in client bundle |
| Accessibility | **Partial** | Manual semantic/ARIA/focus/reduced-motion audit done; `axe` CLI not installed |
| Responsive UI | **Pass** | `390px`, `768px`, `1280px` screenshots inspected — `0` overflow, `0` console/network errors |

### Issues Found & Resolved During Build/QA
1. **TypeScript indexing error (`TeamSection.astro`):** Typed `teamGroups` as `Array<Exclude<TeamGroup, 'executive'>>` instead of `TeamGroup[]`.
2. **Zod v4 deprecations:** Replaced `.email()` / `.uuid()` with `z.string().trim().max(180).pipe(z.email(...))` and `z.uuid()`.
3. **ESLint config & unused catch vars:** Added Node globals for config/test files and converted `catch (_)` to optional catch binding.
4. **Prettier Astro JSX fragment comments:** Converted HTML comments inside JSX fragments in `src/pages/members/[slug].astro` to `{/* ... */}`.
5. **Playwright strict-mode selector:** Changed `TEAM` heading assertion to `{ exact: true }` so it doesn't match `CLUB TEAMS`.
6. **Below-the-fold scroll-reveal visibility bug (caught via visual QA):** Removed `.is-pending { opacity: 0 }` so sections are never stranded invisible on full-page captures or anchor jumps.
7. **`/admin/login` unconfigured alert contrast:** Updated muted amber tint to cohesive lavender tonal container (`bg-secondary-container/45`).

---

## 10. Setup & Deployment Runbook

1. **Create Supabase project** (free tier).
2. **Apply schema:** Run [0001_initial_schema.sql](file:///d:/club/supabase/migrations/0001_initial_schema.sql) in the Supabase SQL Editor.
3. **Seed starter records (optional):** Run [seed.sql](file:///d:/club/supabase/seed.sql) for 26 placeholder members & 3 sample events.
4. **Disable public sign-ups:** *Authentication → Providers → Email → turn off "Allow new users to sign up"*.
5. **Create 2–3 admins:** *Authentication → Users → Add user*, then copy their UUIDs and run:
   ```sql
   INSERT INTO public.admin_users (user_id)
   VALUES
     ('<ADMIN_1_UUID>'),
     ('<ADMIN_2_UUID>');
   ```
6. **Configure local `.env`** (copied from [.env.example](file:///d:/club/.env.example), never committed):
   ```env
   PUBLIC_SUPABASE_URL=https://<PROJECT_REF>.supabase.co
   PUBLIC_SUPABASE_PUBLISHABLE_KEY=<PUBLISHABLE_OR_ANON_KEY>
   SITE_URL=http://localhost:4321
   ```
7. **Deploy to Netlify:** Push `d:\club` to GitHub → import in Netlify (`npm run build`, publish `dist`) → add the 3 env vars above (set `SITE_URL` to your `https://<site>.netlify.app` URL) → update `Sitemap:` in [robots.txt](file:///d:/club/public/robots.txt) if attaching a custom domain.
8. **Verify live RLS:** Test anonymous read (no drafts/hidden members/messages), non-admin auth login (`403` blocked), and admin CRUD + image upload.

---

## 11. Known Limitations & Next Steps

- **Live Supabase connection pending:** Connect credentials to activate persistent CRUD, image uploads, contact inbox storage, and admin sign-in.
- **Placeholder content:** Replace placeholder member names, biographies, coordinator names, mentor names, event copy, contact email (`contact@eliteclub.example`), and social links with verified club information.
- **Stitch cutout artifact:** `avatar_exec_1_cutout.webp` exhibits slight semi-transparency around the shirt collar in Dark Mode (inherited from the Stitch source PNG); uploading real member photography eliminates it.
- **Benign local dev warning:** `@netlify/edge-functions-dev` prints an `--allow-scripts` Deno warning during `astro dev` under Playwright; SSR routes and `astro build` work normally.
- **Rate limiter scope:** `/api/contact` uses an in-memory per-instance limiter (`5` requests / `10 min`) plus honeypot. Add Upstash/Turnstile if high public traffic is expected.
- **Optional upgrades:** Supply a transparent SVG/PNG master of the Elite logo for header rendering without the `#010101` pill container, and run an automated Lighthouse/axe audit after deployment.

---

## 12. Git Review

All files in `d:\club` sit cleanly on branch `main` as an uncommitted greenfield project ready for your initial commit:
- `.env.example`, `.gitignore`, `.prettierrc.json`, `.prettierignore`, `eslint.config.mjs`, `tsconfig.json`, `astro.config.mjs`, `netlify.toml`, `vitest.config.ts`, `playwright.config.ts`, `package.json`, `package-lock.json`, `README.md`
- `public/` (logo assets, 10 WebP placeholders, `robots.txt`)
- `src/` (layouts, components, pages, APIs, middleware, queries, validation, styles, utils)
- `supabase/` (`migrations/0001_initial_schema.sql`, `seed.sql`)
- `tests/` (`unit/`, `e2e/`)
- Ignored cleanly via `.gitignore`: `node_modules/`, `dist/`, `.astro/`, `.env`, `test-results/`, `playwright-report/`.
