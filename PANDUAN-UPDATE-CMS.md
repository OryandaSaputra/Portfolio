# Panduan Penggunaan CMS Personal Web

Admin interface sebagian besar masih menggunakan bahasa Inggris. Website publik menggunakan Bahasa Indonesia sebagai satu-satunya bahasa dan tidak lagi menyediakan language switcher.

## 1. Masuk ke Admin

Buka `/admin`, lalu login menggunakan akun admin yang sudah diprovision pada database Neon. Admin dashboard hanya untuk pemilik portfolio.

## 2. Modul yang tersedia

- **Profile:** nama, jabatan profesional, perkenalan, lokasi, kontak, dan tautan sosial.
- **Landing Page Content:** headline dan introduction Hero, label tombol, judul/deskripsi section, visibilitas section, dan urutan section.
- **Experience:** pengalaman kerja dan magang.
- **Organizations:** pengalaman organisasi dan kepemimpinan.
- **Education:** riwayat pendidikan.
- **Skills:** kategori keahlian dan daftar skill.
- **Projects:** informasi proyek, kategori (Magang, Akademik, Pribadi, Freelance), status publikasi, visibilitas studi kasus, teknologi, dan urutan.
- **Sertifikat & Sertifikasi:** dokumen pelatihan/partisipasi dan sertifikasi kompetensi, masing-masing dengan kategori tersendiri.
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

Seluruh konten publik ditampilkan dalam Bahasa Indonesia. Tidak ada preferensi bahasa yang disimpan di browser dan tidak ada tombol EN/ID. Nama resmi institusi, perusahaan, organisasi, sertifikat, sertifikasi, teknologi, dan produk tetap ditulis sesuai nama resminya.

## 7. Modul yang belum tersedia

Messages inbox belum diimplementasikan. Menu Messages tetap disabled dan tautan kontak publik saat ini mengarahkan pengunjung ke aplikasi email mereka.


## 8. Hero copy dan studi kasus proyek

- Headline dan introduction Hero dapat diubah melalui **Landing Page Content → Hero & Primary Actions**.
- Biografi panjang dapat diubah melalui **Profile → About**.
- Background, problem, solution, implementation considerations, dan learning pada halaman proyek dikelola melalui **Projects → Edit Project**.
- Isi kontribusi pribadi, tanggal, URL demo, repository, dan hasil proyek hanya dengan informasi yang dapat diverifikasi.
- Lihat `CONTENT-UPDATE-GUIDE.md` untuk copy yang disarankan dan panduan pengisian.
- Seed script melindungi record yang sudah ada dengan `onConflictDoNothing()`. Untuk database yang sudah berisi data, lakukan perubahan melalui Admin CMS; menjalankan seed ulang tidak akan menimpa record lama.


## 9. Kategori proyek dan kredensial

### Kategori proyek

Saat membuat atau mengubah proyek, pilih satu kategori:

- **Magang:** proyek yang dikerjakan selama kegiatan magang.
- **Akademik:** proyek tugas, pembelajaran, atau kegiatan akademik.
- **Pribadi:** proyek inisiatif sendiri.
- **Freelance:** proyek berdasarkan pekerjaan berbayar atau kerja sama dengan klien.

Kategori ini berbeda dari kolom **Tipe / bidang proyek**, yang menjelaskan bentuk sistem seperti aplikasi web internal, sistem informasi, atau dashboard.

### Kategori sertifikat dan sertifikasi

- **Sertifikat:** bukti penyelesaian pelatihan, kursus, seminar, atau partisipasi kegiatan.
- **Sertifikasi:** pengakuan kompetensi atau kualifikasi profesional yang diterbitkan lembaga sertifikasi.

Pada website publik, pengunjung dapat menyaring daftar berdasarkan kategori tersebut. Periksa kategori data lama melalui CMS setelah migration 0003 diterapkan.
