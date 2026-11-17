# Catatan Revisi — Personal Web Audit

## Perubahan utama

1. **Project covers:** semua cover utama project menggunakan rasio landscape 16:9, `object-contain`, dan background netral agar screenshot tidak terpotong.
2. **Project cards:** ukuran container dan perilaku hover diseragamkan pada featured projects, project catalog, dan project case study.
3. **Language:** bahasa default public website menjadi English. Language switcher ID/EN tetap tersedia sebagai pilihan eksplisit.
4. **Admin:** label, navigasi, validasi, pesan aksi, dan konfirmasi admin diterjemahkan ke English.
5. **Dashboard:** statistik organisasi ditambahkan. Statistik unread messages yang tidak dapat dibuka melalui inbox dihapus.
6. **Messages:** modul inbox tetap dinonaktifkan dan statusnya dijelaskan secara eksplisit.
7. **Security:** parsing alamat IP untuk login throttling diperketat dengan validasi alamat IP dari header proxy.
8. **Documentation:** README, audit report, installation guide, dan database migration guide diperbarui.

## Database

- Tidak ada perubahan schema.
- Tidak ada data yang dihapus.
- Tidak ada migration baru.
- Migration yang sudah ada tetap dipertahankan.

## Dependencies

Tidak ada dependency yang ditambahkan atau dihapus.

## QA status

- TypeScript/TSX syntax parse: 191 file, 0 syntax diagnostics.
- Full typecheck, lint, format check, production build, browser test, dan live database test belum dapat diselesaikan di lingkungan audit karena versi Node.js yang tersedia 22.16.0 (project meminta 24.x), instalasi dependency timeout, dan tidak tersedia credential service project.


## Update lanjutan — English-first portfolio dan konten profesional

1. Public language provider sekarang menggunakan English sebagai default dan menyediakan pengalih EN/ID yang menyimpan preferensi pengunjung di local storage.
2. Atribut `html lang` mengikuti bahasa yang dipilih.
3. Metadata root, homepage, katalog proyek, dan halaman studi kasus menggunakan copy English-first serta locale Open Graph `en_US`.
4. Hero memiliki field headline dan introduction yang dapat dikelola melalui CMS.
5. Seed profile baru berisi draft biografi About Me.
6. Seed proyek berisi draft background, problem, solution, dan implementation considerations untuk empat proyek yang sudah tercatat.
7. Panduan `CONTENT-UPDATE-GUIDE.md` menjelaskan cara memperbarui database yang sudah berisi data melalui Admin CMS.

Tidak ada migration database atau dependency baru. Seed script tetap tidak menimpa record yang sudah ada.


## Penyesuaian lanjutan — Bahasa Indonesia, kategori proyek, dan kredensial

Perubahan ini menggantikan keputusan bahasa English-first pada catatan sebelumnya.

1. Bahasa publik ditetapkan ke Bahasa Indonesia dan komponen language toggle EN/ID dihapus. Preferensi bahasa lama di local storage tidak lagi dibaca.
2. Metadata root, homepage, katalog proyek, dan halaman studi kasus menggunakan Bahasa Indonesia serta locale Open Graph `id_ID`.
3. Kartu proyek homepage dan katalog diseragamkan menjadi grid compact tanpa kartu pertama berukuran besar.
4. Proyek memperoleh kategori `magang`, `akademik`, `pribadi`, atau `freelance`, terpisah dari `project_type` yang tetap menjelaskan bidang/bentuk sistem.
5. Bagian Certifications menjadi **Sertifikat dan Sertifikasi**, dengan filter Semua, Sertifikat, dan Sertifikasi.
6. Admin CMS menyediakan dropdown kategori untuk proyek dan kredensial.
7. Migration `0003_project_and_credential_categories.sql` menambahkan kolom dan constraint kategori, menetapkan default bahasa `id`, serta memperbarui metadata/label kredensial.
8. Proyek lama yang perannya secara eksplisit memuat `intern` dimigrasikan ke kategori `magang`; proyek lainnya tetap belum dikategorikan sampai diverifikasi melalui CMS.
9. Data kredensial lama diberi kategori awal `sertifikasi`; periksa ulang jika ada dokumen yang sebenarnya merupakan sertifikat.

QA build penuh masih perlu dilakukan pada Node.js 24.x setelah dependency berhasil diinstal.
