# Al-Fauzan Academy Website

Bilingual marketing website and enquiry system for Al-Fauzan Academy, an online Quran, Arabic and Islamic education platform.

Default language: **Bengali**. Alternative language: **English**.

Brand philosophy: **Learn • Understand • Practise** / **শিখুন • বুঝুন • আমল করুন।**

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Local JSON store for development enquiries and content
- Supabase schema for production PostgreSQL, Auth and Storage
- WhatsApp click-to-chat, SEO metadata, sitemap and consent-based analytics

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site redirects to `/bn`.

Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in `.env.local` before signing in.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run typecheck` — generate Next.js route types, then run TypeScript

## GitHub Actions CI

Pushes and pull requests to `main` run `.github/workflows/ci.yml`. The workflow installs dependencies, then lints, generates Next.js route types, typechecks, and builds the app.

1. Commit and push the workflow file to `main`.
2. Open [https://github.com/mohammedazizul/alfauzanacademy/actions](https://github.com/mohammedazizul/alfauzanacademy/actions).
3. If GitHub asks, enable Actions for the repository under **Settings → Actions → General**.

This workflow checks the code. It does not deploy the site. GitHub Pages cannot host the current app, because booking, admin, and enquiry storage need a Next.js server.

## Content and contact configuration

Verified public details live in `src/lib/config.ts`:

- WhatsApp: `+8801768994765`
- Email: `alfauzanfqa@gmail.com`
- Address: Madinat Al-Amal, Nasr City, Egypt, 11855
- Facebook: https://www.facebook.com/people/Al-Fauzan-Academy/61585293699035

Course copy lives in `src/lib/courses.ts` and can be edited in `/admin/content`.

## Enquiry flow

1. A parent, guardian or adult submits `/bn/trial` or `/en/trial`.
2. The server validates the form, rejects honeypot spam, and saves the enquiry.
3. The visitor receives a unique reference such as `AFA-20261224-ABC123`.
4. The confirmation screen states that this is **not** a confirmed class booking.
5. The visitor can continue on WhatsApp with the selected course and reference.

Development storage: `data/store.json`  
Production: apply `supabase/migrations/001_init.sql` and connect Supabase credentials.

## Deployment

1. Set the environment variables from `.env.example` on the host.
2. Use a host with a writable filesystem or complete the Supabase adapter before going live.
3. Run `npm run build` and `npm run start`, or deploy to a Next.js host such as Vercel.
4. Point the production domain at the deployment and set `NEXT_PUBLIC_SITE_URL`.
5. Add Google Analytics and Meta Pixel IDs only after the consent banner is in place.

## Architecture notes

- Public routes are locale-prefixed: `/bn/...` and `/en/...`
- Additional languages can be added in `src/lib/config.ts` and `src/messages`
- Admin routes are outside the locale prefix and protected by an HTTP-only session cookie
- Future student accounts, scheduling, payments and LMS features can sit beside the current enquiry model

## Launch checklist

See [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) for business information that must be verified before production.

© Al-Fauzan Academy. Developer: Mohammed Azizul Hoque Sheikh (https://github.com/mohammedazizul, mohammedazizuhoquesheikh@gmai.com). With credit to Cursor Coding Agent.
