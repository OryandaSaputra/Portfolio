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

- TypeScript/TSX syntax parse: 187 file, 0 syntax diagnostics.
- Full typecheck, lint, format check, production build, browser test, dan live database test belum dapat diselesaikan di lingkungan audit karena versi Node.js yang tersedia 22.16.0 (project meminta 24.x), instalasi dependency timeout, dan tidak tersedia credential service project.
