## Ringkasan Perubahan

<!-- Jelaskan secara singkat apa yang diubah dan masalah apa yang diselesaikan. -->

**Terkait Issue / Tiket:** Closes #

## Tipe Perubahan

- [ ] `feat` — Fitur baru
- [ ] `fix` — Perbaikan bug atau keamanan
- [ ] `refactor` — Perbaikan struktur kode tanpa mengubah perilaku utama
- [ ] `perf` — Optimasi performa (DB, query, bundle, Core Web Vitals)
- [ ] `chore` — Konfigurasi, dependensi, cleanup, atau tooling
- [ ] `docs` — Perubahan dokumentasi
- [ ] `test` — Penambahan atau perbaikan automated test
- [ ] `ci` — Perubahan pipeline CI/CD atau workflow GitHub

## Dampak Area

- [ ] Landing Page / Halaman Publik (`src/app/(public)/`)
- [ ] Admin Dashboard (`src/app/admin/(protected)/`)
- [ ] API / Server Actions / Auth (`src/app/api/`, `src/server/`, `src/features/`)
- [ ] Database / Drizzle Migration (`drizzle/`, `src/server/db/schema/`)
- [ ] Environment Variables (`.env.example` sudah diperbarui)

## Checklist Teknis (Wajib Sebelum Merge)

- [ ] `npm run lint` lulus tanpa error
- [ ] `npx tsc --noEmit` lulus tanpa error
- [ ] `npm run test --if-present` lulus (bila ada test terkait)
- [ ] `npm run build` berhasil secara lokal
- [ ] Tidak ada secret, kredensial, atau data pribadi yang ikut ter-commit
- [ ] Jika mengubah skema Drizzle, file migrasi baru ikut di-commit dan diberi nama deskriptif
- [ ] Jika mengubah UI publik/admin, sudah dicek di tampilan desktop dan mobile (termasuk Loading/Empty/Error state)

## Bukti Pengujian / Screenshot

<!-- Tempelkan screenshot atau rekaman singkat untuk perubahan UI, atau log hasil uji untuk perubahan backend. -->

## Catatan Deployment / Rollback

<!-- Contoh: perlu menjalankan migrasi database, tambah env var baru di hosting, atau langkah rollback jika gagal. -->
