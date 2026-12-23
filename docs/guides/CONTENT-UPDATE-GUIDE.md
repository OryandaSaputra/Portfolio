# Portfolio Content Update Guide

Panduan ini berisi rekomendasi konten untuk portofolio Oryanda Saputra. Website publik menggunakan Bahasa Indonesia sebagai satu-satunya bahasa dan tidak menyediakan pengalih EN/ID. Teks Bahasa Indonesia di bawah merupakan konten yang ditampilkan pada website publik.

## 1. Homepage hero

Open **Admin → Landing Page Content → Hero & Primary Actions**.

The new editable fields are:

**Hero Headline**

> Membangun Aplikasi Web, Sistem Informasi, dan Solusi Digital.

**Hero Introduction**

> Saya mengembangkan solusi digital yang membantu organisasi mengelola alur kerja, data, dan aktivitas operasional secara lebih terstruktur.

Field ini telah disiapkan sebagai nilai default pada source code. Gunakan Bahasa Indonesia yang ringkas dan spesifik agar positioning profesional mudah dipahami pengunjung.

## 2. About Me

Open **Admin → Profile** and update the **About** field with the following paragraphs:

> Saya merupakan lulusan D4 Teknik Informatika Politeknik Caltex Riau yang berfokus pada pengembangan aplikasi web dan rekayasa perangkat lunak.
>
> Melalui dua periode magang di PT Perkebunan Nusantara IV Regional III, saya terlibat dalam pengembangan aplikasi internal untuk pemantauan pemupukan, curah hujan, pengelolaan kontrak, dan penerimaan pupuk.
>
> Saya juga mengembangkan sistem informasi untuk studi kasus SMAN 2 Pekanbaru serta sistem pengelolaan kegiatan HIMA ITSA. Pengalaman tersebut memperkuat pemahaman saya dalam membangun aplikasi full-stack, mengelola data, dan merancang alur kerja multi-peran.
>
> Saya berupaya membangun solusi yang terstruktur, mudah digunakan, dan sesuai dengan kebutuhan pengguna.

The source seed now includes this biography for a new profile. Existing profile records are not overwritten by the seed script, so update the current record through the Admin CMS if it already exists.

## 3. Project case-study content

The source seed now includes the following project types and case-study drafts. These are written from the project scope and features already documented in the repository. Review each draft against the actual implementation before publishing it.

### A. Dashboard Monitoring Pemupukan dan Curah Hujan

**Project Type:** Aplikasi Web Internal

**Background**

> Proyek ini dikembangkan untuk mendukung kegiatan operasional Divisi Tanaman PT Perkebunan Nusantara IV Regional III, khususnya pemantauan rencana dan realisasi pemupukan serta data curah hujan.

**Problem**

> Informasi pemupukan perlu ditinjau berdasarkan area dan periode, sementara data curah hujan juga perlu tersedia sebagai bahan pemantauan operasional. Sistem perlu menyajikan informasi tersebut secara terstruktur serta mendukung proses impor dan pelaporan.

**Solution**

> Aplikasi menyediakan dashboard rencana dan realisasi pemupukan melalui grafik, tabel, dan filter bertingkat. Sistem juga mencakup monitoring curah hujan, impor dan validasi data Excel, ekspor laporan Excel/PDF, pencatatan aktivitas pengguna, serta pengelolaan hak akses berbasis peran.

**Implementation Considerations**

> Implementasi perlu menjaga konsistensi data yang diimpor, menyajikan visualisasi berdasarkan area dan periode, serta memastikan fitur pelaporan dan hak akses berjalan sesuai kebutuhan pengguna.

### B. Sistem Pengelolaan Pasokan, Kontrak, dan Penerimaan Pupuk

**Project Type:** Sistem Operasional Internal

**Background**

> Proyek ini berfokus pada pengelolaan pasokan, kontrak, dan penerimaan pupuk untuk mendukung kegiatan operasional perkebunan.

**Problem**

> Pengelolaan pasokan melibatkan data kontrak SPPBJ, kebun, jenis pupuk, pemasok, volume, periode kontrak, anggaran, biaya, dan realisasi penerimaan. Informasi tersebut perlu saling terhubung agar status kontrak dan progres penerimaan dapat dipantau.

**Solution**

> Aplikasi mengelola data kontrak dan penerimaan pupuk dalam satu sistem, serta menyediakan dashboard untuk memantau kontrak aktif, outstanding, overdue, progres penerimaan, performa pemasok, dan realisasi terhadap target.

**Implementation Considerations**

> Aturan validasi perlu memastikan jumlah penerimaan tidak melebihi sisa volume kontrak. Sistem juga menerapkan pembatasan akses berdasarkan peran pengguna dan cakupan kebun.

### C. Sistem Kegiatan HIMA ITSA

**Project Type:** Sistem Informasi Organisasi

**Background**

> Sistem ini dikembangkan untuk mendukung administrasi kegiatan HIMA ITSA di Politeknik Caltex Riau.

**Problem**

> Pengelolaan kegiatan mencakup beberapa tahapan administratif, mulai dari proposal dan pendanaan hingga review, revisi, persetujuan, pengelolaan dokumen, dan laporan pertanggungjawaban. Setiap tahapan perlu memiliki alur yang jelas agar proses pengajuan dapat ditelusuri.

**Solution**

> Sistem dirancang sebagai aplikasi pengelolaan kegiatan dengan workflow multi-peran yang mencakup pengajuan proposal, pendanaan, review, revisi, approval, dokumen kegiatan, dan laporan pertanggungjawaban.

**Implementation Considerations**

> Pertimbangan implementasi utamanya adalah menjaga keterkaitan status pengajuan dan dokumen pada setiap tahapan review, revisi, persetujuan, serta penyusunan laporan pertanggungjawaban.

### D. Sistem Pengelolaan Kegiatan Ekstrakurikuler

**Project Type:** Sistem Informasi Pendidikan

**Background**

> Sistem ini dikembangkan sebagai sistem informasi untuk mendukung pengelolaan kegiatan ekstrakurikuler di SMAN 2 Pekanbaru.

**Problem**

> Pengelolaan kegiatan ekstrakurikuler melibatkan siswa, anggota, pelatih, pembina, pihak sekolah, dan administrator. Data anggota, jadwal, absensi, pengajuan, verifikasi, notifikasi, laporan, serta riwayat kegiatan perlu dikelola melalui alur dan hak akses yang sesuai dengan peran pengguna.

**Solution**

> Aplikasi web multi-peran menyediakan pengelolaan anggota ekstrakurikuler, jadwal pelatihan, absensi, pengajuan dan verifikasi kegiatan, notifikasi, pelaporan, serta riwayat kegiatan.

**Implementation Considerations**

> Pertimbangan implementasi meliputi pembagian hak akses sesuai peran pengguna dan konsistensi informasi antara jadwal, absensi, pengajuan kegiatan, proses verifikasi, notifikasi, serta laporan.

## 4. Information that must be completed by the owner

Do not publish assumptions as facts. Complete these fields only after checking the project records:

- Exact personal contribution and role for HIMA ITSA.
- Exact personal contribution and role for SIKULDA.
- Project dates and project duration.
- Actual production/live-demo URL, if public sharing is permitted.
- Repository URL, if the source code is approved for public release.
- Screenshots approved for public display.
- Verifiable outcomes, user testing, deployment status, or measured impact.

Do not invent productivity gains, user counts, time savings, performance percentages, or business impact.

## 5. Update SEO settings

Buka **Admin → Settings** dan gunakan judul serta deskripsi dalam Bahasa Indonesia:

**SEO Title**

> Oryanda Saputra | Portofolio Full-Stack Web Developer

**SEO Description**

> Portofolio Oryanda Saputra yang menampilkan pengembangan aplikasi web, sistem informasi, dashboard operasional, dan solusi digital praktis.

## 6. Important database behavior

The seed scripts use `onConflictDoNothing()` to protect existing records. Running a seed script again will not update a profile or project record that already exists. For an existing production database, use the Admin CMS to update content. The code changes in this package do not connect to or modify your Neon database.


## Kategori Proyek dan Kredensial (Pembaruan November 2026)

### Kategori Proyek

Setiap proyek baru harus diberi salah satu kategori berikut melalui Admin → Projects:

- `magang` — proyek yang dikerjakan dalam kegiatan magang.
- `akademik` — proyek untuk tugas, kegiatan, atau kebutuhan akademik.
- `pribadi` — proyek inisiatif pribadi.
- `freelance` — proyek berdasarkan pekerjaan freelance/klien.

Kolom `project_category` terpisah dari `project_type`. `project_type` tetap digunakan untuk menjelaskan bentuk atau bidang sistem, misalnya aplikasi web internal atau sistem informasi organisasi.

Proyek lama yang perannya secara eksplisit memuat kata “Intern” akan dikategorikan sebagai `magang` oleh migrasi. Proyek lama lainnya tetap belum dikategorikan sampai admin memilih jenis yang benar.

### Sertifikat dan Sertifikasi

Setiap data pada menu Sertifikat & Sertifikasi wajib memiliki salah satu kategori:

- `sertifikat` — bukti penyelesaian pelatihan, kursus, seminar, atau partisipasi kegiatan.
- `sertifikasi` — pengakuan kompetensi atau kualifikasi profesional dari lembaga penerbit.

Website publik menampilkan filter Semua, Sertifikat, dan Sertifikasi. Data lama akan dimigrasikan ke kategori `sertifikasi` sebagai nilai awal; tinjau kembali melalui CMS jika ada dokumen yang seharusnya masuk kategori Sertifikat.

### Bahasa Website

Bahasa publik ditetapkan ke Bahasa Indonesia. Pengalih bahasa EN/ID dihapus. Preferensi bahasa lama pada browser tidak lagi digunakan.
