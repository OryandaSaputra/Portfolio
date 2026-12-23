# Panduan Instalasi dan Deployment

Panduan ini ditujukan untuk instalasi bersih dari ZIP hasil audit. Gunakan Node.js 24.x karena versi tersebut ditetapkan pada `package.json` dan `.nvmrc`.

## 1. Persyaratan

- Node.js 24.x
- npm
- Neon PostgreSQL
- Vercel Blob untuk fitur upload gambar dan dokumen
- Git (opsional, untuk workflow GitHub/Vercel)

Periksa versi runtime:

```powershell
node -v
npm -v
```

Pastikan Node menampilkan `v24.x.x`. Jika menggunakan NVM for Windows:

```powershell
nvm install 24
nvm use 24
```

Jika `nvm` tidak tersedia, instal Node.js 24.x melalui installer resmi Node.js, lalu buka ulang PowerShell.

## 2. Ekstrak ZIP

1. Ekstrak ZIP ke folder kerja baru, misalnya `D:\Personal Web\PersonalWeb-redesign`.
2. Buka PowerShell pada folder tersebut.
3. Pastikan `package.json`, `package-lock.json`, `drizzle.config.ts`, dan folder `src` berada di root folder project.
4. Jangan menyalin `node_modules` dari project lama. Dependency akan diinstal ulang dari lockfile.

Jika Anda mengganti source code pada repository lama, buat backup folder terlebih dahulu dan pertahankan `.git` serta `.env.local` lama. ZIP ini tidak menyertakan kedua file tersebut maupun folder `.vercel`. Hubungkan ulang project melalui `vercel link` jika diperlukan.

## 3. Instal dependency

```powershell
npm ci
```

Perintah ini menginstal dependency sesuai `package-lock.json`. Jangan gunakan `npm install` untuk instalasi rutin jika lockfile sudah tersedia.

## 4. Siapkan environment variables

Salin contoh konfigurasi:

```powershell
Copy-Item .env.example .env.local
```

Isi `.env.local`:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL=postgresql://...
DATABASE_URL_DIRECT=postgresql://...
AUTH_SESSION_SECRET=...
BLOB_READ_WRITE_TOKEN=...
```

Keterangan:

- `DATABASE_URL`: connection string Neon pooled untuk query runtime.
- `DATABASE_URL_DIRECT`: connection string Neon direct untuk migration dan provisioning admin.
- Kedua URL harus menunjuk database/branch Neon yang sama.
- `AUTH_SESSION_SECRET`: buat secret acak minimal 32 byte. Contoh PowerShell:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

- `BLOB_READ_WRITE_TOKEN`: token Vercel Blob. Variabel ini hanya digunakan di server.
- Untuk lokal, gunakan `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.

Jangan pernah mengirim atau meng-commit `.env.local`.

## 5. Backup database sebelum migrasi

Sebelum menjalankan migration yang masih tertunda, buat backup dari database Neon yang benar.

Jika PostgreSQL client tools tersedia:

```powershell
pg_dump "$env:DATABASE_URL_DIRECT" --format=custom --file="personalweb-before-migration.dump"
```

Pastikan file backup terbentuk dan ukurannya tidak nol. Untuk database produksi, gunakan juga fitur backup/restore point atau branch restore Neon sebelum perubahan.

## 6. Periksa dan jalankan migration

```powershell
npm run db:check
npm run db:migrate
npm run db:verify
```

`db:migrate` hanya menerapkan migration yang belum tercatat pada tabel migration Drizzle. Jangan menjalankan ulang SQL migration secara manual jika migration tersebut sudah diterapkan.

Migration yang tersedia di repository:

- `0000_initial_portfolio_schema.sql`: schema awal portfolio dan CMS.
- `0001_overjoyed_tattoo.sql`: tabel login failure untuk throttling autentikasi.
- `0002_landing_page_content.sql`: kolom JSONB `landing_content` pada `site_settings`.
- `0003_project_and_credential_categories.sql`: kategori proyek, kategori sertifikat/sertifikasi, dan default bahasa Indonesia.

## 7. Buat akun admin

Jika database belum memiliki akun admin, jalankan:

```powershell
npm run auth:provision
```

Masukkan email, password, dan konfirmasi password ketika diminta. Password disimpan dalam bentuk hash, bukan plaintext. Script akan berhenti jika akun admin sudah tersedia.

## 8. Jalankan website secara lokal

```powershell
npm run dev
```

Buka:

- Public website: `http://localhost:3000`
- Admin sign-in: `http://localhost:3000/admin`
- Admin dashboard: `http://localhost:3000/admin/dashboard` setelah login

## 9. Jalankan pemeriksaan sebelum production

```powershell
npm run check
```

Perintah tersebut menjalankan:

1. Prettier check
2. ESLint
3. Next.js type generation dan TypeScript check
4. Production build

Lanjutkan ke deployment hanya jika seluruh pemeriksaan berhasil. Setelah perubahan ini, lakukan uji manual untuk login, CRUD, upload media, bahasa Indonesia tanpa language toggle, filter kategori proyek, project catalog, project case study, dan responsive layout.

## 10. Deployment ke Vercel

1. Hubungkan repository Git ke project Vercel yang benar.
2. Atur Production Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` = URL domain produksi, misalnya `https://your-domain.com`
   - `DATABASE_URL` = Neon pooled connection string
   - `AUTH_SESSION_SECRET` = secret produksi yang kuat dan stabil
   - `BLOB_READ_WRITE_TOKEN` = token Vercel Blob
3. `DATABASE_URL_DIRECT` diperlukan untuk menjalankan migration/provisioning. Simpan sebagai environment variable hanya jika workflow maintenance/deployment Anda memang memerlukannya.
4. Pastikan migration database yang diperlukan sudah diterapkan sebelum source code yang bergantung padanya di-deploy.
5. Push ke branch deployment Vercel.
6. Tunggu deployment selesai dan periksa deployment logs.
7. Uji domain publik dan `/admin` setelah deployment.

Contoh Git workflow:

```powershell
git status
git add .
git commit -m "chore: audit and optimize personal website"
git push
```

## 11. Jika instalasi atau deployment gagal

- `next: not found`: dependency belum terinstal; jalankan `npm ci`.
- Node engine mismatch: pastikan Node.js 24.x aktif.
- Database connection error: periksa `DATABASE_URL`, akses Neon, dan branch database.
- Migration error: periksa `DATABASE_URL_DIRECT`; jangan deploy sampai migration yang diperlukan selesai.
- Upload gagal: periksa `BLOB_READ_WRITE_TOKEN` dan konfigurasi Vercel Blob.
- Login gagal: pastikan akun admin sudah dibuat dan `AUTH_SESSION_SECRET` tersedia.
- Jika deployment baru gagal, gunakan rollback deployment Vercel atau source backup. Jangan menghapus tabel database untuk mengatasi error aplikasi.
