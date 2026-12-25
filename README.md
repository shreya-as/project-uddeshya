# Project Uddeshya — website + admin panel

A Next.js 16 rebuild of [projectuddeshya.org](https://www.projectuddeshya.org/) (previously a Google Site), with a password-protected admin panel for editing all of its content.

## Quick start

```bash
npm install
cp .env.example .env.local      # then set ADMIN_PASSWORD and SESSION_SECRET
npm run db:setup                # creates data/uddeshya.db and seeds it with the scraped site content
npm run dev                     # http://localhost:3000   admin: http://localhost:3000/admin
```

`SESSION_SECRET` must be 32+ characters: `openssl rand -base64 48`.

## What's where

| Path | Purpose |
| --- | --- |
| `src/app/(site)/` | Public pages: Home, Artist Portfolio, Activities, Art & Soul, Team Members |
| `src/app/admin/` | Admin panel (login, dashboard, site content, CRUD for each content type, contact messages) |
| `src/lib/resources.ts` | **Single config for admin CRUD.** Add a field or a new content type here and the admin forms follow. |
| `src/lib/content.ts` | Cached reads for the public site (`"use cache"` + `cacheTag("content")`) |
| `src/app/admin/actions.ts` | Server actions: every write calls `updateTag("content")`, so edits appear on the site immediately |
| `src/db/schema.ts` | Drizzle schema |
| `scripts/seed.ts` | Content scraped from the original site |
| `src/proxy.ts` | Redirects unauthenticated `/admin/*` requests to the login page |

Old Google Sites URLs (`/home`, `/artist-portfoloi`) redirect to the new pages.

## Content model

- **settings**: key/value site copy (tagline, mission, email, socials, hero banners, Art & Soul page text)
- **team_members**, **activities**, **events**, **artworks** (Artist Portfolio)
- **highlights**: image cards; `section = home` (Achievements / Sponsorship / Grants) or `focus` (Team page)
- **messages**: contact-form submissions (shown in Admin › Messages)

## Database: recommendation

The code uses **Drizzle ORM + libSQL (SQLite)**:

- **Local dev**: a plain SQLite file (`data/uddeshya.db`). There's nothing to install.
- **Production**: **[Turso](https://turso.tech)**, which is hosted libSQL. The free tier is more than enough for this site. Only env vars change:
  ```
  DATABASE_URL=libsql://<db-name>-<org>.turso.io
  DATABASE_AUTH_TOKEN=<token>
  ```
  Then run `npm run db:setup` once against it.

Why this fits: the site is small, read-heavy and edited by a few people. Public pages are prerendered and cached, so the DB is hit almost only when an admin saves. SQLite and Turso keep it free and simple.

**When to use Postgres instead** (Neon or Supabase): if you later add member accounts, donations or other relational, write-heavy features. Switching is mechanical: change `sqliteTable` to `pgTable` in `schema.ts`, swap the driver in `src/db/index.ts` and `dialect` in `drizzle.config.ts`. Queries stay the same.

**Avoid** using a SQLite *file* on Vercel or other serverless hosts, because the filesystem there is ephemeral and the data is lost. Use Turso there, or keep the file DB only on a VPS with a persistent disk.

**Backups**: Turso has point-in-time restore. On a VPS, cron `sqlite3 data/uddeshya.db ".backup backups/$(date +%F).db"`.

## Image uploads

Uploads currently go to `./uploads` on local disk, served by `/uploads/[file]` (max 5 MB; jpg/png/webp/gif/avif). That works on a VPS. **On Vercel or serverless hosts**, swap `saveUpload()` in `src/lib/uploads.ts` for Cloudinary, Cloudflare R2/S3 or Vercel Blob. Nothing else needs to change. Any image field also accepts a pasted URL.

## Deploy options

1. **Vercel + Turso + Cloudinary/Vercel Blob** (zero servers): set env vars and replace `saveUpload()`.
2. **Single VPS** (Hetzner/DigitalOcean, ~$5/mo): `npm run build && npm start` behind Caddy or Nginx. The SQLite file and `uploads/` live on disk. Back up both.

## Notes on the migrated content

- 9 images on the original site are blocked by Google (HTTP 403) and could not be downloaded: the Achievement certificate, Grants, Activities banner and Covid image, Art & Soul program image, Team highlight and community images, and the Activities and Portfolio banners. Placeholders show until you upload replacements in the admin.
- Activity descriptions on the original were empty ("Description"), so they are blank here. Fill them in under Admin › Activities.
- The original Team page listed Susmita Pokharel twice with different roles. Only one entry is kept, and obvious typos were fixed (e.g. "Psycologist", "Indegenious", "Su Nita"). Check them in Admin › Team members.
- The Artist Portfolio page was empty on the original. Add artworks under Admin › Artist portfolio.

## Security notes

- Single shared admin password (`ADMIN_PASSWORD`), compared in constant time. The session is an 8-hour signed HTTP-only cookie (`jose`, HS256).
- Every admin page **and** server action calls `requireAdmin()`. `proxy.ts` is only an optimistic redirect.
- If several people need their own logins, add an `admin_users` table with hashed passwords, or use Auth.js / Clerk.
- The contact form has a honeypot field. Add rate limiting or Turnstile if spam appears.
