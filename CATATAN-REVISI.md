# Catatan Revisi — Personal Web MONOGRAPH × AETHER

## Perbaikan dari tangkapan layar

- Nama pada navigasi tidak lagi dipotong menjadi `Oryanda Sap...`; nama lengkap ditampilkan.
- Warna teks tombol utama dipaksa mengikuti kontras tema agar label tombol tidak hilang pada latar gelap.
- Hero desktop menggunakan tinggi viewport, deskripsi panjang dibatasi pada tampilan awal, dan foto profil disusun ulang agar konten utama lebih mudah terlihat dalam satu layar.
- Pada layar dengan tinggi pendek, ukuran judul dan jumlah baris pengantar dikompakkan.

## Bagian proyek

- Halaman utama mengambil semua proyek berstatus `Terbit`, dengan prioritas urutan untuk proyek yang ditandai `Unggulan`.
- Penanda `Unggulan` bukan syarat agar proyek tampil.
- Halaman utama menampilkan hingga enam proyek; katalog `/projects` menampilkan seluruh proyek yang diterbitkan.
- Proyek berstatus `Draf` atau `Disembunyikan` tidak ditampilkan ke publik.
- Panel administrasi dan formulir proyek menjelaskan aturan publikasi tersebut.

## Bahasa dan tombol

- Label navigasi, section, formulir, petunjuk, pesan kesalahan, dan tombol statis menggunakan bahasa Indonesia.
- Istilah peran umum yang terlihat pada profil seperti `Software Engineer` dan `Full-Stack Web Developer Intern` dilokalkan saat ditampilkan. Data asli di Neon tidak diubah.
- Tombol utama diberi label tindakan yang jelas, keterangan singkat, tooltip, atau atribut aksesibilitas sesuai konteks.
- Tombol yang belum tersedia tetap dinonaktifkan dengan keterangan alasan, bukan dibuat seolah-olah aktif.

## Panel administrasi dan notifikasi

- Warna panel administrasi diselaraskan dengan palet Monograph × Aether.
- SweetAlert2 digunakan untuk notifikasi berhasil, gagal, peringatan validasi, dan konfirmasi penghapusan.
- Pesan server tidak lagi ditampilkan sekaligus sebagai toast dan banner yang sama; validasi per kolom tetap terlihat di dekat kolom terkait.
- Proses unggah dan pengelolaan media tetap memakai alur penyimpanan yang sudah ada.

## SEO dan performa

- Ditambahkan metadata judul, deskripsi, canonical, Open Graph, dan Twitter.
- Ditambahkan data terstruktur profil, `robots.txt`, dan `sitemap.xml` dinamis.
- Area administrasi dan API diberi arahan agar tidak diindeks.
- Gambar profil, proyek, galeri, sertifikat, dan pratinjau media memakai `next/image` dengan ukuran responsif. Gambar Hero dimuat lebih awal; gambar lain dimuat sesuai kebutuhan.
- Preferensi `prefers-reduced-motion` tetap dihormati.

## Dampak terhadap database dan konfigurasi

- Tidak ada perubahan skema Neon dan tidak diperlukan migrasi database.
- Autentikasi, CRUD, pengelolaan media, dan alur unggah yang sudah ada dipertahankan.
- `.env.local` tidak disertakan dalam arsip. Salin dari proyek lama dan pastikan `NEXT_PUBLIC_SITE_URL` menunjuk ke domain resmi saat produksi.

## Pemeriksaan

- Berkas JSON `package.json` dan `package-lock.json` diperiksa konsistensinya.
- Pemeriksaan sintaks TypeScript/TSX tidak menemukan kesalahan sintaks.
- Lint, pemeriksaan tipe penuh, production build, dan pengujian browser belum dapat dijalankan pada lingkungan penyusunan ini karena dependensi proyek tidak terpasang dan versi Node.js lingkungan tidak sesuai dengan `.nvmrc` proyek. Jalankan seluruh pemeriksaan tersebut setelah `npm ci` pada Node.js 24.
