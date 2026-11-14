# Portofolio Profesional Oryanda Saputra

Aplikasi portofolio profesional berbasis Next.js dengan panel administrasi privat untuk mengelola profil, pengalaman, proyek, keahlian, pendidikan, sertifikasi, dan media.

## Teknologi

- Next.js 16 dan React 19
- TypeScript
- Tailwind CSS
- Neon PostgreSQL dengan Drizzle ORM
- Vercel Blob untuk penyimpanan media
- SweetAlert2 untuk notifikasi dan konfirmasi tindakan
- Autentikasi Admin privat

## Menjalankan proyek

Persyaratan: Node.js 24 dan npm.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Jika sudah memiliki `.env.local` dari proyek sebelumnya, salin berkas tersebut ke folder proyek ini dan jangan menimpanya dengan contoh. Jika belum ada, salin `.env.example` menjadi `.env.local`, lalu isi kredensial Neon dan penyimpanan media. Untuk produksi, ubah `NEXT_PUBLIC_SITE_URL` menjadi alamat domain resmi website. Jangan membagikan atau memasukkan berkas tersebut ke Git.

Redesign ini tidak mengubah skema Neon sehingga tidak memerlukan migrasi database.

Buka `http://localhost:3000` untuk melihat portofolio.

## Perintah pengembangan

```bash
npm run dev
npm run format
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run check
```

## Rute utama

- `/` — halaman portofolio publik
- `/projects` — katalog proyek yang dipublikasikan
- `/projects/[slug]` — detail proyek
- `/admin` — panel administrasi privat

## Pengelolaan proyek

Semua proyek dengan status **Terbit** dapat tampil di halaman publik. Penanda **Proyek unggulan** hanya memprioritaskan urutan proyek di halaman utama dan tidak menjadi syarat publikasi. Halaman utama menampilkan hingga enam proyek terbaru/unggulan; katalog `/projects` menampilkan seluruh proyek yang diterbitkan. Proyek berstatus Draf atau disembunyikan tidak ditampilkan kepada pengunjung.

## Penyimpanan dan keamanan

- Data portofolio disimpan di Neon PostgreSQL.
- Gambar dan dokumen disimpan melalui Vercel Blob.
- Jangan pernah menambahkan `.env` atau `.env.local` ke repositori.
- Jangan mengekspos token server melalui variabel `NEXT_PUBLIC_*`.

## Catatan

Konten yang dimasukkan melalui Admin tetap mengikuti teks yang dimasukkan pemilik. Antarmuka dan petunjuk sistem menggunakan bahasa Indonesia; nama merek dan teknologi mempertahankan nama resminya.

## SEO dan notifikasi

- `src/app/robots.ts` mengizinkan perayapan halaman publik dan membatasi area administrasi serta API.
- `src/app/sitemap.ts` menyusun sitemap dari halaman publik dan studi proyek yang dapat diakses.
- Metadata Open Graph dan data terstruktur profil tersedia pada halaman utama.
- Notifikasi dan konfirmasi tindakan administrasi menggunakan SweetAlert2 dengan teks berbahasa Indonesia.

## CMS landing page

Panel Admin menyediakan menu tambahan:

- `/admin/landing-page` untuk mengelola teks Hero, judul dan deskripsi setiap section, CTA, serta visibilitas section.
- `/admin/settings` untuk mengelola identitas website, tagline footer, dan metadata SEO halaman utama.

Konten landing page disimpan pada kolom JSONB `site_settings.landing_content`. Sebelum deploy versi ini, jalankan migrasi `npm run db:migrate` menggunakan `DATABASE_URL_DIRECT` yang menunjuk ke database Neon yang sama dengan `DATABASE_URL`.

Panduan pemasangan lengkap tersedia pada `PANDUAN-UPDATE-CMS.md`.
