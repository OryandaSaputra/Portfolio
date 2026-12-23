# Oryanda Personal Website

Personal portfolio website built with Next.js App Router, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle ORM, and Vercel Blob.

## Main capabilities

- Public portfolio with responsive sections for profile, experience, organizations, education, skills, projects, certifications, and contact.
- Project catalog and project case-study pages.
- Public interface in Bahasa Indonesia without a language switcher.
- CMS-managed hero headline and introduction.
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

| Variable                | Purpose                                                         | Required                 |
| ----------------------- | --------------------------------------------------------------- | ------------------------ |
| `NEXT_PUBLIC_SITE_URL`  | Canonical public website URL                                    | Yes                      |
| `DATABASE_URL`          | Pooled Neon connection for runtime queries                      | Yes                      |
| `DATABASE_URL_DIRECT`   | Direct Neon connection for migrations and admin provisioning    | For database maintenance |
| `AUTH_SESSION_SECRET`   | HMAC secret for session tokens and login-throttling identifiers | Yes                      |
| `BLOB_READ_WRITE_TOKEN` | Server-side Vercel Blob upload and cleanup                      | For media operations     |

Never commit `.env.local`, database URLs, tokens, or passwords.

## Useful scripts

| Command                  | Description                                                     |
| ------------------------ | --------------------------------------------------------------- |
| `npm run dev`            | Start the local development server                              |
| `npm run build`          | Create a production build                                       |
| `npm run start`          | Start the production server locally                             |
| `npm run check`          | Run formatting, ESLint, TypeScript, and production build checks |
| `npm run db:check`       | Check the Drizzle migration journal                             |
| `npm run db:migrate`     | Apply pending database migrations                               |
| `npm run db:verify`      | Verify basic Neon connectivity and Drizzle query execution      |
| `npm run auth:provision` | Create the single admin account if one does not exist           |

## Documentation

- [Concept B implementation notes](./REDESIGN_IMPLEMENTATION.md)
- [Approved homepage reference — Concept B, Image 1](./docs/design-reference/concept-b-image-1.png)
- [UI/UX implementation report](./UI-UX-IMPLEMENTATION-REPORT.md)
- [Full audit and implementation report](./AUDIT-REPORT.md)
- [Installation and deployment guide](./INSTALLATION.md)
- [Database and migration safety guide](./DATABASE-MIGRATION.md)
- [UI/UX implementation notes](./UI-UX-IMPLEMENTATION-REPORT.md)
- [CMS usage guide](./PANDUAN-UPDATE-CMS.md)
- [Portfolio content update guide](./CONTENT-UPDATE-GUIDE.md)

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

- Bahasa antarmuka publik ditetapkan ke Bahasa Indonesia. Tidak ada language toggle pada website publik. Sebagian label dan pesan Admin CMS masih menggunakan bahasa Inggris.
- Konten portofolio disimpan sebagai data CMS. Perubahan konten publik dilakukan melalui panel administrasi.
- The Messages inbox is not implemented yet. The corresponding admin navigation item remains disabled. The existing `contact_messages` table is retained for a future implementation.
- Migration `0003_project_and_credential_categories.sql` adds project and credential categories and changes the website language default to Indonesian. No new runtime dependency is required.

## Penyesuaian Portofolio Terbaru

- Bahasa website publik menggunakan Bahasa Indonesia tanpa language toggle.
- Kartu proyek menggunakan grid compact dan filter kategori/teknologi.
- Kategori proyek: Magang, Akademik, Pribadi, dan Freelance.
- Bagian kredensial ditampilkan sebagai Sertifikat & Sertifikasi, dengan filter Sertifikat dan Sertifikasi.
- Terapkan migrasi database `0003_project_and_credential_categories.sql` sebelum menjalankan versi ini terhadap database yang sudah ada.
