# Panduan Pembaruan CMS Personal Web

Dokumen ini menjelaskan cara memasang pembaruan CMS yang menambahkan pengelolaan konten landing page dan pengaturan SEO.

## 1. Fitur yang ditambahkan

### Menu Konten Landing Page

Menu baru `/admin/landing-page` memungkinkan Admin mengubah:

- Teks tombol utama dan tombol CV/email pada Hero.
- Judul, label, deskripsi, dan visibilitas bagian Tentang Saya.
- Judul, deskripsi, pesan kosong, dan tautan katalog Proyek.
- Judul dan deskripsi bagian Pengalaman dan Organisasi.
- Judul dan deskripsi bagian Keahlian.
- Judul bagian Pendidikan.
- Judul dan deskripsi bagian Sertifikasi.
- Judul, deskripsi, tombol, dan label media sosial pada bagian Kontak.
- Visibilitas bagian Tentang, Proyek, Pengalaman, Keahlian, Pendidikan, Sertifikasi, dan Kontak.\n- Urutan tampil section setelah Hero, menggunakan angka 1 sampai 7 yang tidak boleh berulang.

Mengubah visibilitas hanya menyembunyikan bagian dari halaman publik. Data pengalaman, proyek, pendidikan, dan lainnya tidak dihapus.

### Menu Pengaturan Website

Menu `/admin/settings` memungkinkan Admin mengubah:

- Nama website.
- Tagline footer.
- Judul SEO halaman utama.
- Deskripsi SEO halaman utama.

Metadata SEO halaman utama dibaca langsung dari pengaturan ini.

## 2. Cadangkan proyek

Sebelum mengganti source code, buat salinan folder proyek yang sedang digunakan.

Contoh PowerShell:

```powershell
$project = "D:\Personal Web\PersonalWeb-redesign"
$backup = "D:\Personal Web\PersonalWeb-redesign-backup"

Copy-Item -LiteralPath $project -Destination $backup -Recurse -Force
```

Pastikan salinan backup berhasil dibuat.

## 3. Terapkan source code baru

1. Unduh file `PersonalWeb-redesign-CMS-update.zip`.
2. Ekstrak isi ZIP.
3. Salin seluruh isi hasil ekstraksi ke folder proyek `D:\Personal Web\PersonalWeb-redesign`.
4. Izinkan Windows mengganti file source code yang memiliki nama sama.
5. Jangan menghapus atau mengganti `.env.local` milik proyek lama.
6. Jangan menghapus folder `.git` milik proyek lama. Folder tersebut diperlukan jika proyek akan dikirim ke GitHub.
7. Pertahankan konfigurasi Vercel proyek yang sudah terhubung.

ZIP pembaruan tidak menyertakan `.env.local`, `node_modules`, `.next`, atau `.git`.

## 4. Pastikan konfigurasi environment

Buka `.env.local` dan pastikan variabel berikut sudah terisi:

```dotenv
NEXT_PUBLIC_SITE_URL=https://oryanda.my.id
DATABASE_URL=ISI_CONNECTION_STRING_NEON_POOLED
DATABASE_URL_DIRECT=ISI_CONNECTION_STRING_NEON_DIRECT
AUTH_SESSION_SECRET=ISI_SECRET_YANG_SUDAH_DIGUNAKAN
BLOB_READ_WRITE_TOKEN=ISI_TOKEN_VERCEL_BLOB
```

PENTING:

- Jangan mengganti nilai rahasia yang sudah berfungsi hanya karena ada pembaruan CMS.
- `DATABASE_URL` harus mengarah ke database Neon yang dipakai aplikasi.
- `DATABASE_URL_DIRECT` harus mengarah ke database Neon yang sama dan digunakan untuk migrasi.
- Jangan menempelkan isi `.env.local` ke chat, GitHub, atau file dokumentasi.
- Jangan menggunakan teks `ISI_...` sebagai nilai sungguhan. Baris tersebut hanya contoh penamaan variabel.

## 5. Gunakan Node.js 24

Proyek menetapkan Node.js 24.x.

Periksa versi Node.js:

```powershell
node -v
npm -v
```

Versi Node harus menunjukkan `v24.x.x`. Jika masih Node 22, pindah atau instal Node.js 24 sebelum melanjutkan.

## 6. Instal dependensi

Jalankan dari direktori proyek:

```powershell
Set-Location "D:\Personal Web\PersonalWeb-redesign"
npm ci
```

Tunggu sampai instalasi selesai tanpa error.

## 7. Jalankan migrasi database

Pembaruan ini menambahkan kolom `landing_content` bertipe JSONB pada tabel `site_settings`.

Migrasi bersifat aditif dan tidak menghapus data profil, proyek, pengalaman, atau tabel yang sudah ada.

Jalankan:

```powershell
npm run db:check
npm run db:migrate
```

Jangan deploy source code baru sebelum migrasi database berhasil. Kode baru membaca kolom `landing_content`; jika kolom belum tersedia, halaman publik dan Admin dapat gagal mengambil pengaturan.

## 8. Periksa source code

Jalankan format kode satu kali, kemudian seluruh pemeriksaan:

```powershell
npm run format
npm run check
```

`npm run check` menjalankan pemeriksaan format, ESLint, TypeScript, dan production build.

Lanjutkan hanya jika semua pemeriksaan berhasil.

## 9. Uji secara lokal

Jalankan:

```powershell
npm run dev
```

Buka alamat berikut:

- `http://localhost:3000`
- `http://localhost:3000/admin`
- `http://localhost:3000/admin/profile`
- `http://localhost:3000/admin/landing-page`
- `http://localhost:3000/admin/settings`

Uji hal berikut:

1. Login ke Admin.
2. Buka Konten Landing Page.
3. Ubah judul bagian Tentang Saya.
4. Simpan.
5. Buka halaman utama pada tab lain dan pastikan judul berubah.
6. Ubah deskripsi bagian Kontak dan simpan.
7. Sembunyikan satu bagian, lalu pastikan bagian tersebut hilang dari halaman publik.
8. Aktifkan kembali bagian tersebut.
9. Buka Pengaturan Website, ubah tagline dan SEO description, lalu simpan.
10. Pastikan menu Profil, Pengalaman, Organisasi, Pendidikan, Keahlian, Proyek, Sertifikasi, dan Media tetap berfungsi.

## 10. Deploy ke Vercel

Setelah pemeriksaan lokal berhasil, kirim perubahan ke repository yang terhubung ke Vercel.

```powershell
git status
git add .
git commit -m "feat: add editable landing page CMS"
git push
```

Jika repository menggunakan branch selain branch deployment utama, kirim perubahan ke branch yang benar sesuai konfigurasi proyek.

Periksa Environment Variables pada Vercel:

- `DATABASE_URL` mengarah ke database Neon yang telah dimigrasikan.
- `NEXT_PUBLIC_SITE_URL` bernilai `https://oryanda.my.id`.
- `AUTH_SESSION_SECRET` tetap sama dengan secret yang sudah digunakan.
- `BLOB_READ_WRITE_TOKEN` tetap tersedia untuk proses unggah media.

Tunggu deployment selesai, lalu periksa:

- `https://oryanda.my.id`
- `https://oryanda.my.id/admin`
- `https://oryanda.my.id/admin/landing-page`
- `https://oryanda.my.id/admin/settings`

## 11. Jika terjadi masalah

- Jika migrasi gagal, jangan lanjutkan deploy. Periksa `DATABASE_URL_DIRECT` dan pesan error migrasi.
- Jika `npm run check` gagal, perbaiki error yang ditampilkan sebelum deploy.
- Jika website gagal setelah source code diganti, periksa log deployment Vercel dan pastikan migrasi sudah berhasil pada database yang sama.
- Jika ingin kembali ke source code lama, gunakan folder backup. Jangan menghapus database atau menjalankan perintah DROP TABLE.
- Jangan menghapus `.env.local`, karena file tersebut berisi konfigurasi koneksi aplikasi.

## 12. File migrasi yang ditambahkan

```text
drizzle/
  0002_landing_page_content.sql
  meta/
    0002_snapshot.json
```

File schema yang diperbarui:

```text
src/server/db/schema/settings.ts
```

## Catatan pemeriksaan

Paket pembaruan disusun dari source code yang diberikan. Pemeriksaan production penuh perlu dijalankan pada komputer pengembang menggunakan Node.js 24 dan environment Neon/Vercel milik proyek. Jangan menganggap migrasi atau deployment berhasil sebelum perintah dan pengujian di atas selesai.
