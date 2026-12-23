# Oryanda Saputra — Personal Portfolio & Admin CMS

Situs portofolio personal dan Admin CMS internal milik **Oryanda Saputra** (`https://www.oryanda.my.id/`), dibangun dengan **Next.js App Router (Next.js 16)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, **Neon PostgreSQL**, **Drizzle ORM**, dan **Vercel Blob**.

---

## Ringkasan Kapabilitas

### Halaman Publik (`/`, `/projects`, `/projects/[slug]`)

- **Landing Page Editorial & Responsif:** Menampilkan profil, tentang, pengalaman kerja & organisasi (daftar semantik otomatis), pendidikan, keahlian teknis, proyek pilihan, sertifikat & sertifikasi berfilter, serta CTA kontak.
- **Katalog & Studi Kasus Proyek:** Mendukung kategori proyek (`Magang`, `Akademik`, `Pribadi`, `Freelance`), kontrol visibilitas studi kasus (`public`, `limited`, `private`), dan URL kanonis per proyek.
- **SEO & Performa:** `opengraph-image.tsx` dinamis (1200×630), cover proyek pada OpenGraph studi kasus, `sitemap.xml` & `robots.txt` dinamis, JSON-LD (`Person`, `CollectionPage`, `CreativeWork`, `BreadcrumbList`), optimasi AVIF/WebP, serta data cache terpusat (`unstable_cache` + `React.cache`).
- **Aksesibilitas (WCAG 2.1 AA):** _Skip link_ pada seluruh rute publik, navigasi _keyboard_ (`Tab`, `Escape`), indikator `focus-visible`, dan pengumuman filter `aria-live`.

### Admin Dashboard (`/admin/*`)

- **Autentikasi & Keamanan Berlapis:** Hashing password **Argon2id**, sesi _opaque_ di PostgreSQL dengan cookie `__Host-` (`httpOnly`, `secure`, `sameSite: "strict"`), _rate limiting_ login berbasis HMAC-SHA256, guard terpisah (`requireAdmin` untuk halaman/actions & `requireAdminApi` `401` untuk Route Handlers), serta header keamanan (CSP, HSTS, `X-Frame-Options: DENY`, `Cache-Control: no-store`).
- **Manajemen Konten Lengkap:** Profil & tautan sosial, konten landing page, pengalaman kerja, organisasi, pendidikan, keahlian, proyek & teknologi, sertifikat & sertifikasi, media (Vercel Blob _presigned upload_), pengaturan situs, dan **Kotak Masuk Pesan (`/admin/messages`)**.
- **Sinkronisasi Cache Instan:** Mutasi di Admin memicu `revalidatePublicPortfolioCache()` sehingga perubahan konten langsung tampil di situs publik tanpa menunggu TTL cache.

---

## Arsitektur & Struktur Repositori

Proyek ini menerapkan arsitektur **Feature-Based Modular Monolith**:

```text
.github/
  workflows/ci.yml           # Pipeline CI: format, lint, typecheck, test, build
  ISSUE_TEMPLATE/            # Template Bug Report & Feature/Task
  PULL_REQUEST_TEMPLATE.md   # Checklist review Pull Request
  dependabot.yml             # Pembaruan dependensi mingguan terkelompok
drizzle/                     # Migrasi SQL PostgreSQL & metadata Drizzle Kit
docs/
  guides/                    # Panduan instalasi, migrasi DB, dan penggunaan CMS
  archive/                   # Arsip laporan audit & catatan revisi historis
  stages/                    # Spesifikasi & catatan perencanaan awal
scripts/                     # Skrip provisioning admin & seeding konten
src/
  app/
    (public)/                # Rute publik: /, /projects, /projects/[slug]
    admin/                   # Login admin & grup rute terproteksi /admin/(protected)/*
    api/
      admin/media/upload/    # Otorisasi presigned upload Vercel Blob (requireAdminApi)
      health/                # Healthcheck aplikasi & konektivitas database
    global-error.tsx         # Global Error Boundary terintegrasi Sentry
    opengraph-image.tsx      # Dynamic OpenGraph card (1200x630)
    robots.ts & sitemap.ts   # Metadata crawling & indexing dinamis
  components/                # UI primitives (ui/), komponen publik (public/), shared feedback
  features/                  # Domain modular: admin/*, auth/*, public/*
  lib/                       # Utilitas lintas-fitur (alerts, fonts, sentry PII scrubber)
  server/                    # Lapisan server-only: env (Zod), db (lazy Neon), auth, cache, errors
  instrumentation.ts         # Registrasi Sentry server/edge (opsional via DSN)
  instrumentation-client.ts  # Registrasi Sentry browser (opsional via DSN)
tests/
  unit/                      # Unit test validasi Zod, formatters, ActionResult, env, Argon2
  integration/               # Integration test auth guard, upload API, /api/health, PII scrubber
```
