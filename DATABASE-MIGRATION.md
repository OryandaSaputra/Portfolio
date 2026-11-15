# Audit Database dan Panduan Migration

## Ringkasan hasil audit

Project menggunakan Neon PostgreSQL melalui Drizzle ORM. Runtime database client berada di server (`src/server/db/client.ts`); browser tidak membuat koneksi langsung ke PostgreSQL.

Struktur schema saat ini sudah memisahkan entitas utama seperti profil, tautan sosial, pengalaman, organisasi, pendidikan, skill, kategori skill, proyek, teknologi, relasi proyek-teknologi, gambar proyek, sertifikasi, media, admin, sesi admin, login failures, pengaturan website, dan contact messages.

### Temuan positif

- Primary key tersedia pada seluruh tabel utama.
- Foreign key digunakan untuk relasi profil-media, sosial-profil, proyek-teknologi, proyek-gambar, sertifikasi-media, dan admin-session.
- Check constraints membatasi slug, urutan tampilan, rentang tanggal, GPA, ukuran media, dan tabel singleton.
- Unique constraints/indexes mencegah slug/relasi tertentu duplikat.
- Index tersedia untuk query publik berdasarkan visibilitas dan urutan, project status, media usage, session expiry, serta login throttling.
- Query dashboard menggunakan `Promise.all` untuk mengambil ringkasan secara paralel.
- Query publik mengambil data relasi secara bulk, bukan melakukan query terpisah untuk setiap kartu proyek.

### Catatan dan batasan

- `contact_messages` sudah ada di schema, tetapi alur contact form dan inbox admin belum diimplementasikan. Menu Messages tetap dinonaktifkan dan kartu unread-message di dashboard telah dihilangkan agar tidak menampilkan angka yang tidak dapat ditindaklanjuti.
- Row Level Security (RLS) tidak diaktifkan. Pada arsitektur saat ini, database hanya diakses melalui server-side Neon connection dan semua operasi CMS admin dilindungi `requireAdmin`. RLS baru menjadi kebutuhan langsung jika browser/client diberi akses database secara langsung atau jika model akses multi-user/tenant diperkenalkan.
- Tabel CMS berukuran kecil dan berbasis portfolio. Pagination belum menjadi kebutuhan mendesak; pertimbangkan pagination jika jumlah record proyek/media berkembang signifikan.
- Audit ini tidak memiliki akses ke Neon production, sehingga tidak melakukan query plan/EXPLAIN ANALYZE terhadap data produksi.

## Migration yang tersedia

| File | Perubahan |
|---|---|
| `drizzle/0000_initial_portfolio_schema.sql` | Schema awal portfolio |
| `drizzle/0001_overjoyed_tattoo.sql` | Tabel dan index login failure throttling |
| `drizzle/0002_landing_page_content.sql` | Menambahkan kolom `site_settings.landing_content` bertipe JSONB |

Audit ini tidak mengubah schema dan tidak menambahkan migration baru. Perubahan yang dilakukan berada pada kode aplikasi, tampilan, copy UI, dan query ringkasan dashboard.

## Prosedur backup aman

Sebelum migration pending diterapkan ke database penting:

1. Pastikan database/branch Neon yang dipakai sudah benar.
2. Buat backup atau restore point melalui Neon.
3. Alternatif dengan PostgreSQL client tools:

```powershell
pg_dump "$env:DATABASE_URL_DIRECT" --format=custom --file="personalweb-before-migration.dump"
```

4. Pastikan file backup tersedia dan dapat dibaca.
5. Jalankan pemeriksaan migration:

```powershell
npm run db:check
```

6. Terapkan migration yang masih pending:

```powershell
npm run db:migrate
```

7. Verifikasi koneksi runtime:

```powershell
npm run db:verify
```

`DATABASE_URL` digunakan oleh aplikasi runtime. `DATABASE_URL_DIRECT` digunakan Drizzle migration dan script provisioning admin.

## Rollback

- Jangan menghapus tabel atau menjalankan `DROP SCHEMA` untuk mengatasi kegagalan deployment.
- Jika perubahan aplikasi bermasalah, rollback deployment/source code terlebih dahulu.
- Untuk perubahan database, gunakan Neon restore point/branch restore atau prosedur restore backup yang sudah diuji.
- Migration `0002` bersifat aditif (menambahkan kolom JSONB). Jangan menghapus kolom tersebut secara manual selama aplikasi masih membacanya.

## Integritas dan keamanan

- Server actions pada fitur admin menggunakan `requireAdmin` sebelum operasi CRUD.
- Session token mentah tidak disimpan di database; database menyimpan HMAC hash.
- Session cookie memakai `HttpOnly`, `SameSite=Strict`, dan `Secure` pada production.
- Login throttling menyimpan hash identifier email/IP, bukan nilai mentahnya.
- Input divalidasi melalui Zod sebelum operasi database.
- Media tidak dihapus dari Blob selama masih direferensikan oleh entitas lain.
