# Personal Web — Redesign MONOGRAPH × AETHER

Arsip ini berisi pembaruan tampilan portofolio publik dengan arah visual MONOGRAPH × AETHER.

## Arah desain

- MONOGRAPH menjadi fondasi visual: warna kertas hangat, tipografi serif editorial, garis pemisah yang halus, ruang yang lega, dan cerita proyek sebagai fokus.
- AETHER menjadi inspirasi interaksi: cahaya ungu yang lembut, progres linimasa, animasi hover yang ringan, dan tema gelap.
- Tema terang menjadi tampilan awal. Pengunjung dapat beralih ke tema terang atau gelap. Panel Admin tetap memiliki pilihan tema terang, gelap, dan mengikuti sistem.
- Hero menggabungkan foto profil dari CMS dengan tipografi nama yang kuat.

## Pembaruan halaman publik

- Urutan halaman utama: Beranda, Proyek, Tentang, Pengalaman, Keahlian, Pendidikan, Sertifikasi, dan Kontak.
- Navigasi editorial yang responsif dengan menu ringkas pada ponsel.
- Bagian Proyek kini mengambil seluruh proyek berstatus Terbit. Proyek Unggulan diprioritaskan di urutan awal, tetapi tidak wajib agar proyek dapat tampil.
- Katalog proyek menampilkan seluruh proyek yang telah dipublikasikan.
- Pengalaman kerja dan organisasi digabung dalam satu linimasa kronologis yang dapat dibuka untuk melihat detail.
- Keahlian dikelompokkan berdasarkan kategori tanpa persentase kemampuan yang tidak terukur.
- Pendidikan dan sertifikasi menggunakan tampilan kredensial yang konsisten.
- Halaman detail proyek mengikuti sistem visual yang sama.
- Seluruh label antarmuka, navigasi, tombol, petunjuk, dan pesan sistem menggunakan bahasa Indonesia. Nama teknologi, merek, dan konten yang dimasukkan pemilik melalui CMS tetap mengikuti nama atau teks aslinya.
- Token warna publik dan tipografi display dibatasi pada `.site-shell` agar panel Admin tetap menggunakan fondasi tema sebelumnya.

## Perbaikan tombol dan petunjuk

Tombol utama memiliki label yang menjelaskan tindakan, atribut aksesibilitas, serta keterangan singkat untuk menjelaskan hasil setelah diklik. Contohnya: membuka detail proyek, mengunjungi situs proyek, melihat kode sumber, membuka CV, dan mengirim email.

## Bagian yang dipertahankan

- Skema basis data Neon dan seluruh migrasi.
- Query basis data dan pemuatan data di sisi server.
- Login Admin, autentikasi, dan alur CRUD CMS.
- Endpoint unggah media dan integrasi Vercel Blob.
- Aturan visibilitas detail proyek serta pemisahan konten publik dan privat.
- Rute publik, tautan sosial, dan kontak yang sudah tersedia.

Tidak diperlukan migrasi basis data untuk pembaruan tampilan ini.

## Cara menerapkan di komputer lokal

1. Cadangkan folder `PersonalWeb-main` yang saat ini digunakan.
2. Ekstrak arsip ini ke folder baru.
3. Salin `.env.local` dari proyek lama ke folder proyek baru. Berkas tersebut tidak disertakan karena berisi kredensial rahasia.
4. Gunakan Node.js 24 sesuai `.nvmrc` dan `package.json`.
5. Jalankan `npm ci`.
6. Jalankan `npm run dev`, lalu periksa halaman utama, `/projects`, dan setidaknya satu halaman detail proyek.
7. Uji login Admin, pengelolaan proyek, dan unggah media sebelum mengganti folder proyek lama.

## Pemeriksaan

- Pemeriksaan sintaks TypeScript/TSX tidak menemukan kesalahan parsing.
- Pemeriksaan penuh lint, typecheck, dan build belum dapat diselesaikan pada lingkungan persiapan karena instalasi dependensi tidak tuntas dan runtime yang tersedia adalah Node.js 22, sedangkan proyek mensyaratkan Node.js 24. Jalankan pemeriksaan normal setelah `npm ci` pada Node.js 24.
