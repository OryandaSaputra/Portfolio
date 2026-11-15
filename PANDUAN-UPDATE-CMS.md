# Panduan Penggunaan CMS Personal Web

Admin interface menggunakan bahasa Inggris. Bahasa website publik default ke English, dengan pilihan ID/EN pada language switcher.

## 1. Masuk ke Admin

Buka `/admin`, lalu login menggunakan akun admin yang sudah diprovision pada database Neon. Admin dashboard hanya untuk pemilik portfolio.

## 2. Modul yang tersedia

- **Profile:** nama, jabatan profesional, perkenalan, lokasi, kontak, dan tautan sosial.
- **Landing Page Content:** label tombol Hero, judul/deskripsi section, visibilitas section, dan urutan section.
- **Experience:** pengalaman kerja dan magang.
- **Organizations:** pengalaman organisasi dan kepemimpinan.
- **Education:** riwayat pendidikan.
- **Skills:** kategori keahlian dan daftar skill.
- **Projects:** informasi proyek, status publikasi, visibilitas case study, teknologi, dan urutan.
- **Certifications:** sertifikasi profesional dan credential details.
- **Media:** foto profil, résumé file, gambar sertifikasi, cover project, dan screenshot project.
- **Settings:** nama website, tagline, dan metadata SEO.

## 3. Aturan publikasi proyek

- `Draft`: proyek belum ditampilkan pada website publik.
- `Published`: proyek dapat ditampilkan pada katalog publik.
- `Featured`: hanya mengatur prioritas urutan di homepage; bukan syarat publikasi.
- Case study visibility mengatur apakah detail proyek dapat dibuka publik, terbatas, atau privat.

Cover project sebaiknya berupa gambar landscape. Frontend menampilkan cover pada container 16:9 dan menjaga seluruh gambar tetap terlihat.

## 4. Pengelolaan Landing Page

Pada menu **Landing Page Content**, admin dapat:

- Mengubah label dan tujuan tombol utama, résumé, dan email.
- Mengubah heading, description, label, dan empty state setiap section.
- Menentukan section yang ditampilkan di website publik.
- Mengatur urutan section setelah Hero menggunakan angka 1 sampai 7 tanpa duplikasi.

Menonaktifkan section hanya menyembunyikannya dari website publik. Data CMS tidak dihapus.

## 5. Pengelolaan media

- Gunakan format file yang diizinkan oleh form.
- Perhatikan batas ukuran file yang ditampilkan pada form.
- Isi alt text yang menjelaskan isi gambar, bukan hanya nama file.
- Gambar yang masih digunakan oleh profil, proyek, atau sertifikasi tidak dapat dihapus sebelum referensinya dilepas.
- Media disimpan di Vercel Blob; token storage hanya boleh berada pada environment server.

## 6. Bahasa konten

Label dan pesan UI diterjemahkan ke English. Konten CMS yang dibuat admin merupakan data konten, bukan label antarmuka. Jika konten baru ditulis dalam bahasa Indonesia dan harus tampil dalam English mode, tambahkan padanannya pada `src/features/public/i18n/translations.ts`. Jangan mengganti nama resmi institusi, perusahaan, organisasi, sertifikasi, teknologi, atau produk.

## 7. Modul yang belum tersedia

Messages inbox belum diimplementasikan. Menu Messages tetap disabled dan tautan kontak publik saat ini mengarahkan pengunjung ke aplikasi email mereka.
