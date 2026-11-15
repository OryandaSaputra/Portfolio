# Oryanda Personal Website

Personal portfolio website built with Next.js App Router, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle ORM, and Vercel Blob.

## Main capabilities

- Public portfolio with responsive sections for profile, experience, organizations, education, skills, projects, certifications, and contact.
- Project catalog and project case-study pages.
- English-first public interface with an explicit ID/EN language switcher.
- English-only admin interface for portfolio content, landing-page content, settings, and media.
- Private admin authentication with Argon2 password hashing, signed session tokens, secure cookies, and login throttling.
- Server-side database access through Neon; the browser does not connect directly to PostgreSQL.
- Media upload and management through Vercel Blob.

## Requirements

- Node.js `24.x` (see `.nvmrc` and `package.json`).
- npm compatible with Node.js 24.
- Neon PostgreSQL database.
- Vercel Blob store for media upload functionality.

## Quick start

```powershell
# From the project root
node -v
npm ci
Copy-Item .env.example .env.local
# Fill in the environment variables in .env.local
npm run dev
```

Open `http://localhost:3000` for the public website and `http://localhost:3000/admin` for the admin sign-in page.

Before running migrations or provisioning an admin account, configure `DATABASE_URL_DIRECT` in `.env.local`. Back up the database before applying any pending migration.

## Environment variables

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical public website URL | Yes |
| `DATABASE_URL` | Pooled Neon connection for runtime queries | Yes |
| `DATABASE_URL_DIRECT` | Direct Neon connection for migrations and admin provisioning | For database maintenance |
| `AUTH_SESSION_SECRET` | HMAC secret for session tokens and login-throttling identifiers | Yes |
| `BLOB_READ_WRITE_TOKEN` | Server-side Vercel Blob upload and cleanup | For media operations |

Never commit `.env.local`, database URLs, tokens, or passwords.

## Useful scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server locally |
| `npm run check` | Run formatting, ESLint, TypeScript, and production build checks |
| `npm run db:check` | Check the Drizzle migration journal |
| `npm run db:migrate` | Apply pending database migrations |
| `npm run db:verify` | Verify basic Neon connectivity and Drizzle query execution |
| `npm run auth:provision` | Create the single admin account if one does not exist |

## Documentation

- [Full audit and implementation report](./AUDIT-REPORT.md)
- [Installation and deployment guide](./INSTALLATION.md)
- [Database and migration safety guide](./DATABASE-MIGRATION.md)
- [UI/UX implementation notes](./UI-UX-IMPLEMENTATION-REPORT.md)
- [CMS usage guide](./PANDUAN-UPDATE-CMS.md)

## Project structure

```text
src/
  app/                 Next.js routes, layouts, metadata, and API routes
  components/          Shared UI and public-facing components
  features/            Feature-specific pages, forms, queries, actions, and validation
  server/              Database, authentication, and server-only utilities
  lib/                 Shared utilities
scripts/               Admin provisioning and maintenance scripts
drizzle/               PostgreSQL schema migrations and snapshots
```

## Notes

- Public interface language defaults to English. Visitors can deliberately switch to Indonesian using the language control. Admin UI labels, validation messages, and action feedback are in English.
- Portfolio content is stored as CMS data. Custom content written in Indonesian is not silently rewritten in the database; add an English translation in the public translation dictionary when the same content should appear in English.
- The Messages inbox is not implemented yet. The corresponding admin navigation item remains disabled. The existing `contact_messages` table is retained for a future implementation.
- The current audit did not change the database schema and did not add dependencies.
