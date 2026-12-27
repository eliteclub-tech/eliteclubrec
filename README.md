# Elite Club — Portfolio & Management Portal 1

Official web platform for **Elite** (_"Where Leaders Are Made"_), built with **Astro**, **TypeScript**, **Tailwind CSS v4**, **Supabase** (PostgreSQL, Auth, Storage, RLS), and **Netlify**.

## Features

- **Public website** matching the Stitch **Elite Design** system (Light & Dark modes, Bitter / Poppins / Spline Sans Mono typography, motion respecting `prefers-reduced-motion`).
- **Home page (`/`)** with interactive hero fanned card deck, mission/vision/areas of interest, gallery marquee with zoom lightbox, stacked event deck with status filters, team showcase (faculty coordinators, executives, team marquee, mentors), and contact form.
- **Club overview (`/about`)**, **Activities (`/activities`)**, and **Contact (`/contact`)**.
- **Members Directory (`/members`)** with search & team filtering across **26 permanent, shareable member URLs (`/members/[slug]`)** rendered with the editorial 3D depth portrait template.
- **Events (`/events` & `/events/[slug]`)** supporting `upcoming`, `ongoing`, and `completed` statuses directly from Supabase — zero rebuild required when updating events.
- **Protected Admin Dashboard (`/admin`)** for 2–3 authorized administrators (no public registration):
  - Events CRUD (`create`, `edit`, `publish`, `unpublish`, `complete`, `delete` with confirmation dialog).
  - Members CRUD (`create`, `edit`, `photo upload`, `publish`, `unpublish`, `delete`).
  - Contact inbox message viewer & deletion.
- **Technical SEO:** Server-rendered HTML, canonical URLs, Open Graph/Twitter tags, `Organization` / `Person` / `Event` JSON-LD, `robots.txt`, and dynamic `/sitemap.xml`.

## Architecture

- **Frontend / SSR:** Astro 7 (`output: 'server'`, `@astrojs/netlify`), Tailwind CSS v4, lightweight vanilla TypeScript islands.
- **Backend / Database:** Supabase PostgreSQL with Row Level Security (`public.is_admin()` allowlist check).
- **Auth:** Supabase Auth with `@supabase/ssr` `HttpOnly` / `SameSite=Lax` cookie sessions verified server-side in `src/middleware.ts`.
- **Storage:** Supabase Storage bucket `elite-media` (public read, admin-only write, server-side magic-byte MIME verification, 5 MB limit, randomized UUID object names).
- **Preview Fallback:** If Supabase env vars are omitted locally, public pages display clearly labeled placeholder records so UI/navigation can be previewed. Admin sign-in remains strictly disabled until Supabase is configured.

## Folder Structure

```text
├── public/
│   ├── logo/                 # Cropped original Elite logo + icons
│   ├── images/               # Optimized WebP placeholder photography
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── admin/            # ConfirmDialog, EventForm, MemberForm
│   │   ├── common/           # BrandLogo, ContactForm, Footer, Header, SEOHead, ThemeToggle
│   │   └── home/             # EventsDeck, GalleryMarquee, HeroDeck, TeamSection
│   ├── layouts/              # MainLayout, AdminLayout
│   ├── lib/
│   │   ├── data/             # Clearly marked placeholder preview dataset
│   │   ├── queries/          # Typed Supabase read/write query helpers
│   │   ├── supabase/         # config, server (SSR cookies), browser client
│   │   ├── utils/            # slugify, safeUrl, detectImageMime, safeJsonLd
│   │   └── validation/       # Zod schemas
│   ├── pages/
│   │   ├── admin/            # login, dashboard, events CRUD, members CRUD, messages
│   │   ├── api/              # auth, contact, admin CRUD & validated upload
│   │   ├── events/           # listing & /events/[slug]
│   │   ├── members/          # directory & /members/[slug]
│   │   └── sitemap.xml.ts
│   ├── styles/global.css
│   └── middleware.ts
├── supabase/
│   ├── migrations/0001_initial_schema.sql
│   └── seed.sql
├── tests/
│   ├── unit/                 # Vitest
│   └── e2e/                  # Playwright
├── astro.config.mjs
├── netlify.toml
└── .env.example
```

## Local Setup

### Prerequisites

- Node.js 20+ (tested on Node `v24.12.0`)
- npm 10+
- A Supabase project (free tier works great)

### Installation

```bash
npm install
cp .env.example .env
```

Fill in `.env` (never commit `.env`):

```env
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
SITE_URL=http://localhost:4321
```

> **Security:** Never place a Supabase `service_role` key in `.env` or client code.

### Local Development

```bash
npm run dev
```

## Supabase Database & Admin Setup

1. Open your Supabase project → **SQL Editor**.
2. Run [`supabase/migrations/0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql) to create tables (`admin_users`, `members`, `events`, `contact_messages`), triggers, indexes, RLS policies, and the `elite-media` Storage bucket.
3. Optional starter data: run [`supabase/seed.sql`](./supabase/seed.sql) to insert 26 clearly labeled placeholder member profiles and 3 sample events.
4. Disable public sign-ups in **Authentication → Providers → Email** (turn off **"Allow new users to sign up"**).
5. Create 2–3 authorized administrator accounts manually under **Authentication → Users → Add user**.
6. Grant admin access by inserting their Auth User UUIDs into `public.admin_users`:

```sql
INSERT INTO public.admin_users (user_id)
VALUES
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002');
```

## Quality Checks & Testing

```bash
npm run format:check   # Prettier
npm run lint           # ESLint (TS + Astro)
npm run check          # Astro / TypeScript check
npm run test           # Vitest unit tests
npm run build          # Production build
npm run test:e2e       # Playwright browser tests
```

## Deployment (Netlify + GitHub)

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project** and select the repo.
3. Configure **Build settings** (also defined in `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables in **Site configuration → Environment variables**:
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SITE_URL` (your deployed `https://<site>.netlify.app` URL)
5. Deploy. After deployment, update `Sitemap:` in `public/robots.txt` if using a custom domain.

## Security Notes

- Every table (`admin_users`, `members`, `events`, `contact_messages`) enforces **PostgreSQL Row Level Security**.
- Draft events and unpublished members are hidden by RLS and return HTTP `404` on direct URL requests.
- Even an authenticated non-admin user cannot read drafts/messages or modify records/storage.
- All mutating API routes verify same-origin headers, validate payloads with Zod, and verify magic bytes on image uploads.
- `netlify.toml` adds `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, and a strict `Content-Security-Policy`.
- **Note on contact rate limiting:** `/api/contact` uses an in-memory per-instance rate limiter plus a honeypot field. For high-traffic production sites, pair it with an edge/persistent store (e.g., Upstash/Cloudflare Turnstile).
