export type PublicLanguage = "id" | "en";

const ENGLISH: Record<string, string> = {
  // Navigation and shared controls
  Beranda: "Home",
  Proyek: "Projects",
  Tentang: "About",
  Pengalaman: "Experience",
  Keahlian: "Skills",
  "Pendidikan & Sertifikasi": "Education & Certifications",
  Kontak: "Contact",
  "Hubungi Saya": "Contact Me",
  "Kirim Pesan": "Send a Message",
  "Kirim Email": "Send an Email",
  "Lihat Proyek": "Explore Projects",
  "Lihat / Unduh CV": "View / Download CV",
  "Lewati ke konten utama": "Skip to main content",
  "Buka panel administrasi": "Open the admin panel",
  "Buka menu navigasi": "Open navigation menu",
  "Tutup menu navigasi": "Close navigation menu",
  "Buka menu": "Open menu",
  "Tutup menu": "Close menu",
  "Navigasi utama": "Main navigation",
  "Navigasi seluler": "Mobile navigation",
  "Kembali ke halaman beranda": "Back to the homepage",
  "Kembali ke bagian atas": "Back to top",
  "Kembali ke seluruh proyek": "Back to all projects",
  "Kembali ke halaman utama": "Back to homepage",
  "Lihat seluruh proyek": "View all projects",
  "Lihat detail proyek": "View project details",
  "Baca detail proyek": "Read project details",
  "Kunjungi situs proyek": "Visit project website",
  "Lihat kode sumber": "View source code",
  "Baca dokumentasi": "Read documentation",
  "Verifikasi sertifikat": "Verify certificate",
  "Diskusikan Peluang Serupa": "Discuss Similar Opportunities",
  "Lihat Perjalanan Saya": "Explore My Journey",
  "Lihat Pengalaman Saya": "Explore My Experience",
  "Lihat Semua Proyek": "View All Projects",
  "Hubungi saya melalui bagian kontak": "Contact me through the contact section",
  "Kirim email untuk menghubungi saya": "Send me an email",
  "Buka Gmail untuk menulis email.": "Open Gmail to compose an email.",
  "Buka aplikasi email untuk mengirim pesan.": "Open your email application to send a message.",
  "Buka aplikasi email dengan alamat tujuan yang sudah disiapkan.":
    "Open your email application with the recipient address ready.",
  "Buka dokumen daftar riwayat hidup dalam format PDF.": "Open the résumé document in PDF format.",
  "Lihat atau unduh daftar riwayat hidup dalam format PDF":
    "View or download my résumé in PDF format",
  "Hubungi saya untuk pertanyaan atau peluang kerja sama.":
    "Contact me for inquiries or collaboration opportunities.",
  "Hubungi saya melalui email untuk pertanyaan atau peluang kerja sama.":
    "Email me with questions or collaboration opportunities.",
  "Buka profil LinkedIn pada tab baru.": "Open the LinkedIn profile in a new tab.",
  "Buka profil {label} pada tab baru.": "Open {label}'s profile in a new tab.",
  "Pindah ke bagian kontak untuk mengirim pesan.": "Go to the contact section to send a message.",
  "Pindah ke bagian kontak untuk mengirim pesan atau membahas peluang kerja sama.":
    "Go to the contact section to send a message or discuss collaboration opportunities.",
  "Baca penjelasan lengkap mengenai proyek ini.": "Read the full overview of this project.",
  "Baca penjelasan tentang latar belakang, proses, peran, dan hasil proyek.":
    "Read about the project's background, process, role, and outcomes.",
  "Baca penjelasan tentang latar belakang, proses, peran, dan hasil proyek ini.":
    "Read about this project's background, process, role, and outcomes.",
  "Buka repositori kode proyek pada tab baru.": "Open the project code repository in a new tab.",
  "Buka repositori untuk melihat kode sumber proyek.":
    "Open the repository to view the project source code.",
  "Buka hasil proyek secara langsung pada tab baru.": "Open the project output in a new tab.",
  "Buka situs atau hasil proyek pada tab baru.": "Open the project website or output in a new tab.",
  "Buka dokumen pendukung proyek pada tab baru.":
    "Open the supporting project document in a new tab.",
  "Buka halaman resmi penerbit untuk memeriksa keabsahan sertifikat.":
    "Open the issuer's official page to verify the certificate.",
  "Buka gambar sertifikat {name} dalam ukuran penuh.":
    "Open the full-size image of the {name} certificate.",
  "Lihat gambar sertifikat {name}": "View the {name} certificate image",
  "Verifikasi sertifikat {name} pada situs penerbit":
    "Verify the {name} certificate on the issuer's website",
  "Hubungi melalui telepon.": "Call by phone.",
  "Cari proyek": "Search projects",
  "Nama proyek, organisasi, atau teknologi...": "Project, organization, or technology...",
  "Masukkan kata kunci untuk menemukan proyek yang sesuai.":
    "Enter a keyword to find relevant projects.",
  "Saring berdasarkan teknologi": "Filter by technology",
  "Semua teknologi": "All technologies",
  "Pilih teknologi untuk menyaring daftar proyek.":
    "Choose a technology to filter the project list.",
  "Hapus filter": "Clear filters",
  "Hapus kata kunci dan pilihan saringan untuk menampilkan semua proyek.":
    "Clear the keyword and selected filters to show all projects.",
  Menampilkan: "Showing",
  dari: "of",
  "proyek yang dipublikasikan.": "published projects.",
  "Proyek tidak ditemukan.": "No projects found.",
  "Coba kata kunci lain atau hapus saringan untuk melihat seluruh proyek.":
    "Try another keyword or clear the filters to see all projects.",
  "Belum ada proyek yang dipublikasikan.": "No projects have been published yet.",
  "Proyek akan ditampilkan di halaman ini setelah siap dipublikasikan.":
    "Projects will appear here once they are ready for publication.",
  "Peran:": "Role:",
  IPK: "GPA",
  "Tanggal terbit tidak dicantumkan": "Issue date not provided",
  Diterbitkan: "Issued",
  Berakhir: "Expires",
  "ID Sertifikat:": "Credential ID:",
  Aktif: "Active",
  Kedaluwarsa: "Expired",
  "Dalam proses": "In progress",
  "Fitur Utama": "Key Features",
  "Gambaran Umum": "Overview",
  "Tentang proyek ini.": "About this project.",
  "Studi Proyek / Ringkasan": "Project Case Study / Overview",
  "Mengenal proyek lebih dekat.": "A Closer Look at the Project.",
  "Proyek ini ditampilkan dengan informasi terbatas. Hanya informasi yang aman untuk dipublikasikan yang tersedia.":
    "This project is presented with limited information. Only details approved for public sharing are available.",
  "Uraian terstruktur mengenai latar belakang, tantangan, pendekatan, penerapan, dan pembelajaran dari proyek ini.":
    "A structured overview of the project's background, challenges, approach, implementation, and key learnings.",
  "Tentang proyek ini": "About this project",
  "01 / Latar Belakang": "01 / Background",
  "02 / Tantangan": "02 / Challenge",
  "03 / Pendekatan": "03 / Approach",
  "04 / Penerapan": "04 / Implementation",
  "05 / Refleksi": "05 / Learnings",
  "Konteks Proyek": "Project Context",
  Permasalahan: "Challenge",
  Solusi: "Solution",
  "Tantangan Pelaksanaan": "Implementation Challenges",
  "Pertimbangan Implementasi": "Implementation Considerations",
  "04 / Pertimbangan Implementasi": "04 / Implementation Considerations",
  "Sistem Operasional Internal": "Internal Operational System",
  "Sistem Informasi Organisasi": "Organizational Information System",
  "Sistem Informasi Pendidikan": "Education Information System",

  "Proyek ini dikembangkan untuk mendukung kegiatan operasional Divisi Tanaman PT Perkebunan Nusantara IV Regional III, khususnya pemantauan rencana dan realisasi pemupukan serta data curah hujan.":
    "This project was developed to support the Plantation Division's operations at PT Perkebunan Nusantara IV Regional III, particularly the monitoring of fertilizer plans, actual application, and rainfall data.",
  "Informasi pemupukan perlu ditinjau berdasarkan area dan periode, sementara data curah hujan juga perlu tersedia sebagai bahan pemantauan operasional. Sistem perlu menyajikan informasi tersebut secara terstruktur serta mendukung proses impor dan pelaporan.":
    "Fertilizer information needs to be reviewed by area and period, while rainfall data also needs to be available for operational monitoring. The system must present this information in a structured way and support data import and reporting.",
  "Aplikasi menyediakan dashboard rencana dan realisasi pemupukan melalui grafik, tabel, dan filter bertingkat. Sistem juga mencakup monitoring curah hujan, impor dan validasi data Excel, ekspor laporan Excel/PDF, pencatatan aktivitas pengguna, serta pengelolaan hak akses berbasis peran.":
    "The application provides a fertilizer planning and realization dashboard with charts, tables, and layered filters. It also includes rainfall monitoring, Excel data import and validation, Excel/PDF report exports, user activity logs, and role-based access management.",
  "Implementasi perlu menjaga konsistensi data yang diimpor, menyajikan visualisasi berdasarkan area dan periode, serta memastikan fitur pelaporan dan hak akses berjalan sesuai kebutuhan pengguna.":
    "The implementation needs to maintain the consistency of imported data, present visualizations by area and period, and ensure that reporting and access-control features align with user requirements.",

  "Proyek ini berfokus pada pengelolaan pasokan, kontrak, dan penerimaan pupuk untuk mendukung kegiatan operasional perkebunan.":
    "This project focuses on managing fertilizer supplies, contracts, and receipts to support plantation operations.",
  "Pengelolaan pasokan melibatkan data kontrak SPPBJ, kebun, jenis pupuk, pemasok, volume, periode kontrak, anggaran, biaya, dan realisasi penerimaan. Informasi tersebut perlu saling terhubung agar status kontrak dan progres penerimaan dapat dipantau.":
    "Supply management involves SPPBJ contract data, estates, fertilizer types, suppliers, volumes, contract periods, budgets, costs, and receipt records. These data points need to be connected so contract status and receipt progress can be monitored.",
  "Aplikasi mengelola data kontrak dan penerimaan pupuk dalam satu sistem, serta menyediakan dashboard untuk memantau kontrak aktif, outstanding, overdue, progres penerimaan, performa pemasok, dan realisasi terhadap target.":
    "The application manages fertilizer contract and receipt data in one system and provides dashboards for monitoring active, outstanding, and overdue contracts, receipt progress, supplier performance, and actual results against targets.",
  "Aturan validasi perlu memastikan jumlah penerimaan tidak melebihi sisa volume kontrak. Sistem juga menerapkan pembatasan akses berdasarkan peran pengguna dan cakupan kebun.":
    "Validation rules ensure that recorded receipts do not exceed the remaining contract volume. The system also restricts access according to user roles and estate scope.",

  "Sistem ini dikembangkan untuk mendukung administrasi kegiatan HIMA ITSA di Politeknik Caltex Riau.":
    "This system was developed to support HIMA ITSA activity administration at Politeknik Caltex Riau.",
  "Pengelolaan kegiatan mencakup beberapa tahapan administratif, mulai dari proposal dan pendanaan hingga review, revisi, persetujuan, pengelolaan dokumen, dan laporan pertanggungjawaban. Setiap tahapan perlu memiliki alur yang jelas agar proses pengajuan dapat ditelusuri.":
    "Activity administration involves several stages, from proposals and funding to reviews, revisions, approvals, document management, and accountability reports. Each stage needs a clear workflow so that submissions can be tracked.",
  "Sistem dirancang sebagai aplikasi pengelolaan kegiatan dengan workflow multi-peran yang mencakup pengajuan proposal, pendanaan, review, revisi, approval, dokumen kegiatan, dan laporan pertanggungjawaban.":
    "The system is designed as a multi-role activity management application covering proposal submissions, funding requests, reviews, revisions, approvals, activity documents, and accountability reports.",
  "Pertimbangan implementasi utamanya adalah menjaga keterkaitan status pengajuan dan dokumen pada setiap tahapan review, revisi, persetujuan, serta penyusunan laporan pertanggungjawaban.":
    "A key implementation consideration is keeping submission statuses and supporting documents connected throughout review, revision, approval, and accountability reporting.",

  "Sistem ini dikembangkan sebagai sistem informasi untuk mendukung pengelolaan kegiatan ekstrakurikuler di SMAN 2 Pekanbaru.":
    "This system was developed to support extracurricular activity management at SMAN 2 Pekanbaru.",
  "Pengelolaan kegiatan ekstrakurikuler melibatkan siswa, anggota, pelatih, pembina, pihak sekolah, dan administrator. Data anggota, jadwal, absensi, pengajuan, verifikasi, notifikasi, laporan, serta riwayat kegiatan perlu dikelola melalui alur dan hak akses yang sesuai dengan peran pengguna.":
    "Extracurricular management involves students, members, coaches, supervisors, school representatives, and administrators. Member records, schedules, attendance, submissions, verification, notifications, reports, and activity histories need workflows and access permissions that match each user's role.",
  "Aplikasi web multi-peran menyediakan pengelolaan anggota ekstrakurikuler, jadwal pelatihan, absensi, pengajuan dan verifikasi kegiatan, notifikasi, pelaporan, serta riwayat kegiatan.":
    "The multi-role web application supports extracurricular member management, training schedules, attendance, activity submissions and verification, notifications, reporting, and activity history.",
  "Pertimbangan implementasi meliputi pembagian hak akses sesuai peran pengguna dan konsistensi informasi antara jadwal, absensi, pengajuan kegiatan, proses verifikasi, notifikasi, serta laporan.":
    "Implementation considerations include assigning access permissions according to user roles and maintaining consistency across schedules, attendance, activity submissions, verification, notifications, and reports.",
  Pembelajaran: "Key Learnings",
  "Studi proyek terbatas": "Limited case study",
  "PROYEK UNGGULAN": "FEATURED PROJECT",
  PROYEK: "PROJECT",
  "Peran dan kontribusi": "Role & Contribution",
  "Peran dan kontribusi saya": "My Role & Contribution",
  "Kontribusi Utama": "Key Contributions",
  "Lihat hasil proyek secara langsung.": "Explore the project outcome.",
  "Pelajari tujuan, proses, kontribusi, dan hasil pekerjaan.":
    "Explore the project's goals, process, contributions, and outcomes.",
  "Pelajari proses dan kontribusi pada proyek ini.":
    "Learn about the process and my contribution to this project.",
  "Telusuri kode dan implementasinya.": "Explore the code and implementation.",
  "Telusuri struktur dan implementasi kode.": "Explore the code structure and implementation.",
  "Baca dokumen teknis atau panduan proyek.": "Read the technical documentation or project guide.",
  "Lihat proses dan kontribusi proyek.": "Explore the project's process and contributions.",
  "Lihat hasil akhir proyek secara langsung.": "View the final project output.",
  "Tanggal terbit": "Issue date",
  Sekarang: "Present",
  "Portofolio profesional": "Professional portfolio",
  "Portofolio Profesional": "Professional Portfolio",
  "SELURUH HAK DILINDUNGI.": "ALL RIGHTS RESERVED.",
  "Tentang Saya": "About Me",
  "Fokus Profesional": "Professional Focus",
  "Berdomisili di": "Based in",
  "Pengalaman Kerja": "Work Experience",
  Organisasi: "Organization",
  keahlian: "skills",
  "Fokus Saat Ini": "Current Focus",
  "Fokus Karier": "Career Focus",

  // SEO metadata
  "Oryanda Saputra | Portofolio Profesional": "Oryanda Saputra | Full-Stack Web Developer",
  "Jelajahi pengalaman, keahlian, pendidikan, sertifikasi, dan proyek pilihan Oryanda Saputra.":
    "Explore Oryanda Saputra's experience, technical skills, education, certifications, and selected projects.",
  "Portofolio profesional Oryanda Saputra, lulusan Teknik Informatika yang berfokus pada pengembangan aplikasi web, sistem informasi, dan rekayasa perangkat lunak.":
    "The professional portfolio of Oryanda Saputra, an Informatics Engineering graduate focused on web applications, information systems, and software engineering.",

  // Hero copy
  "Membangun Aplikasi Web, Sistem Informasi, dan Solusi Digital.":
    "Building Web Applications, Information Systems & Digital Solutions.",
  "Saya mengembangkan solusi digital yang membantu organisasi mengelola alur kerja, data, dan aktivitas operasional secara lebih terstruktur.":
    "I build digital solutions that help organizations manage workflows, data, and operational activities more effectively.",

  // Profile biography copy
  "Saya merupakan lulusan D4 Teknik Informatika Politeknik Caltex Riau yang berfokus pada pengembangan aplikasi web dan rekayasa perangkat lunak.":
    "I am an Applied Informatics Engineering graduate from Politeknik Caltex Riau, focused on web application development and software engineering.",
  "Melalui dua periode magang di PT Perkebunan Nusantara IV Regional III, saya terlibat dalam pengembangan aplikasi internal untuk pemantauan pemupukan, curah hujan, pengelolaan kontrak, dan penerimaan pupuk.":
    "During two internship periods at PT Perkebunan Nusantara IV Regional III, I contributed to internal applications for fertilizer monitoring, rainfall tracking, contract management, and fertilizer receipt management.",
  "Saya juga mengembangkan sistem informasi untuk studi kasus SMAN 2 Pekanbaru serta sistem pengelolaan kegiatan HIMA ITSA. Pengalaman tersebut memperkuat pemahaman saya dalam membangun aplikasi full-stack, mengelola data, dan merancang alur kerja multi-peran.":
    "I have also developed an information system for SMAN 2 Pekanbaru and an activity management system for HIMA ITSA. These projects strengthened my experience in building full-stack applications, managing data, and designing multi-role workflows.",
  "Saya berupaya membangun solusi yang terstruktur, mudah digunakan, dan sesuai dengan kebutuhan pengguna.":
    "I aim to build structured, usable solutions that align with user needs.",

  // Landing page default content
  "Buka daftar karya, peran, dan teknologi yang pernah saya kerjakan.":
    "Explore selected work, my roles, and the technologies I have used.",
  "Buka atau simpan dokumen riwayat hidup saya dalam format PDF.":
    "Open or save my résumé in PDF format.",
  "02 / PROFIL": "02 / PROFILE",
  "Lebih dari sekadar pekerjaan.": "More Than Just a Job.",
  "Mengenal sudut pandang, rasa ingin tahu, dan prinsip yang membentuk cara saya merancang serta mengembangkan solusi digital.":
    "Discover the perspective, curiosity, and principles that shape how I design and build digital solutions.",
  "Proyek pilihan": "Selected Projects",
  "01 / PORTOFOLIO": "01 / PORTFOLIO",
  "Gagasan yang diwujudkan.": "Ideas Brought to Life.",
  "Pilihan proyek yang menunjukkan proses berpikir, kemampuan teknis, dan solusi yang saya kembangkan.":
    "A selection of projects that reflects my problem-solving approach, technical skills, and the solutions I build.",
  "Proyek yang sedang disiapkan.": "Projects in Progress.",
  "Bagian ini akan menampilkan karya, proses, dan kontribusi pada proyek yang telah dipublikasikan.":
    "This section showcases published work, project processes, and my contributions.",
  "Belum ada proyek yang dipublikasikan. Proyek akan muncul di sini setelah statusnya diatur menjadi Terbit melalui panel administrasi.":
    "No projects have been published yet. They will appear here once their status is set to Published in the admin panel.",
  "Buka katalog untuk melihat seluruh proyek yang sudah diterbitkan.":
    "Browse the catalog to explore all published projects.",
  "Perjalanan Profesional": "Professional Journey",
  "03 / PENGALAMAN": "03 / EXPERIENCE",
  "Perjalanan yang dibentuk oleh pengalaman.": "A Journey Shaped by Experience.",
  "Pengalaman kerja dan kegiatan organisasi disusun dalam satu linimasa agar perjalanan profesional mudah ditelusuri.":
    "Work and organizational experience are presented in one timeline to make my professional journey easy to explore.",
  "Keahlian & Perangkat": "Skills & Tools",
  "04 / KEMAMPUAN": "04 / SKILLS",
  "Bekal untuk menghasilkan karya bermakna.": "The Skills Behind Meaningful Work.",
  "Keahlian dikelompokkan berdasarkan bidang dan konteks penggunaannya. Tanpa persentase yang dibuat-buat, hanya kemampuan dan perangkat yang digunakan dalam pekerjaan.":
    "Skills are grouped by discipline and practical use. No made-up proficiency percentages, just the capabilities and tools I apply in my work.",
  "Latar Belakang Pendidikan": "Education",
  "05 / PENDIDIKAN": "05 / EDUCATION",
  "Landasan untuk terus berkembang.": "A Foundation for Continuous Growth.",
  "Sertifikasi Profesional": "Professional Certifications",
  "06 / SERTIFIKASI": "06 / CERTIFICATIONS",
  "Komitmen belajar yang terverifikasi.": "A Verified Commitment to Learning.",
  "Sertifikasi dan kredensial yang melengkapi pengalaman serta keahlian profesional.":
    "Certifications and credentials that complement my professional experience and technical skills.",
  "Punya ide atau rencana proyek?": "Have an Idea or Project in Mind?",
  "Mari wujudkan sesuatu yang bermakna.": "Let's Build Something Meaningful.",
  "Saya terbuka untuk berdiskusi, berkolaborasi, dan menjajaki kesempatan untuk membangun solusi digital yang bermanfaat.":
    "I'm open to discussions, collaboration, and opportunities to build useful digital solutions.",
  "Temukan Saya di Platform Lain": "Find Me on Other Platforms",
  "Tombol ini membuka aplikasi email agar Anda dapat mengirim pesan langsung.":
    "This button opens your email application so you can contact me directly.",

  // Profile and CV-based content
  "Pengembangan web dan rekayasa perangkat lunak": "Web Development and Software Engineering",
  "Pengembangan Web & Rekayasa Perangkat Lunak": "Web Development & Software Engineering",
  "Lulusan D4 Teknik Informatika Politeknik Caltex Riau dengan pengalaman pengembangan aplikasi web melalui dua periode magang di PT Perkebunan Nusantara IV Regional III serta pengembangan sistem informasi untuk studi kasus SMAN 2 Pekanbaru. Berpengalaman membangun aplikasi web full-stack, dashboard analitik, sistem multi-peran, pengelolaan alur operasional, visualisasi data, serta basis data menggunakan Next.js, React, Laravel, TypeScript, PHP, PostgreSQL, dan MySQL. Memiliki sertifikasi MikroTik Certified Network Associate (MTCNA) dan BNSP Junior Network Administrator, dengan fokus karier pada pengembangan web dan rekayasa perangkat lunak.":
    "An Applied Informatics Engineering graduate from Politeknik Caltex Riau, with web application development experience gained through two internship periods at PT Perkebunan Nusantara IV Regional III and information system projects for SMAN 2 Pekanbaru. Experienced in building full-stack web applications, analytics dashboards, multi-role systems, operational workflows, data visualizations, and database solutions using Next.js, React, Laravel, TypeScript, PHP, PostgreSQL, and MySQL. Holds MikroTik Certified Network Associate (MTCNA) and BNSP Junior Network Administrator certifications, with a career focus on web development and software engineering.",
  "Lulusan D4 Teknik Informatika Politeknik Caltex Riau dengan IPK 3,34/4,00 dan pengalaman mengembangkan aplikasi web full-stack melalui dua periode magang di PT Perkebunan Nusantara IV Regional III. Terbiasa membangun dashboard analitik, sistem informasi multi-peran, pengelolaan alur operasional, serta pengolahan data menggunakan Next.js, React, Laravel, TypeScript, PHP, PostgreSQL, dan MySQL.":
    "An Applied Informatics Engineering graduate from Politeknik Caltex Riau with a GPA of 3.34/4.00 and full-stack web development experience from two internship periods at PT Perkebunan Nusantara IV Regional III. Skilled in building analytics dashboards, multi-role information systems, operational workflows, and data management solutions using Next.js, React, Laravel, TypeScript, PHP, PostgreSQL, and MySQL.",
  "Saya merupakan lulusan D4 Teknik Informatika Politeknik Caltex Riau yang berfokus pada pengembangan aplikasi web dan rekayasa perangkat lunak. Melalui dua periode magang di PT Perkebunan Nusantara IV Regional III, saya terlibat dalam pengembangan aplikasi internal untuk pemantauan pemupukan, curah hujan, pengelolaan kontrak, dan penerimaan pupuk. Saya juga mengembangkan sistem informasi untuk studi kasus SMAN 2 Pekanbaru serta sistem pengelolaan kegiatan HIMA ITSA. Dalam pengembangan aplikasi, saya terbiasa menggunakan Next.js, React, Laravel, TypeScript, PHP, PostgreSQL, dan MySQL, serta mengimplementasikan dashboard analitik, sistem multi-peran, validasi data, pelaporan, dan alur kerja terstruktur. Saya ingin terus mengembangkan solusi digital yang fungsional, mudah digunakan, dan sesuai dengan kebutuhan pengguna.":
    "I am an Applied Informatics Engineering graduate from Politeknik Caltex Riau, focused on web application development and software engineering. During two internship periods at PT Perkebunan Nusantara IV Regional III, I contributed to internal applications for fertilizer and rainfall monitoring, contract management, and fertilizer receipt tracking. I have also developed an information system for SMAN 2 Pekanbaru and an activity management system for HIMA ITSA. My development experience includes Next.js, React, Laravel, TypeScript, PHP, PostgreSQL, and MySQL, as well as analytics dashboards, multi-role systems, data validation, reporting, and structured workflows. I aim to keep building practical, user-friendly digital solutions that address real needs.",
  "Mengembangkan aplikasi web yang membantu proses operasional dan pengelolaan data menjadi lebih terstruktur.":
    "Building web applications that make operational processes and data management more structured.",
  "Full-Stack Web Developer Intern - Divisi Tanaman":
    "Full-Stack Web Developer Intern – Plantation Division",
  "Full-Stack Web Developer Intern – Divisi Tanaman":
    "Full-Stack Web Developer Intern – Plantation Division",
  "Peserta Magang Pengembang Web Full-Stack": "Full-Stack Web Developer Intern",
  "Pengembang Web Full-Stack": "Full-Stack Web Developer",
  "Pengembangan Web": "Web Development",
  "Rekayasa Perangkat Lunak": "Software Engineering",
  "Teknik Informatika": "Informatics Engineering",
  D4: "Applied Bachelor's Degree",
  "Ketua Umum": "Chairperson",
  "Kepala Bidang Sarana dan Prasarana": "Head of Facilities and Infrastructure",
  "Konfigurasi dan Troubleshooting Jaringan": "Network Configuration and Troubleshooting",
  "Bahasa Pemrograman": "Programming Languages",
  "Kerangka Kerja & Pustaka": "Frameworks & Libraries",
  "Basis Data & ORM": "Databases & ORMs",
  "Perangkat Pengembangan": "Development Tools",
  "Jaringan Komputer": "Computer Networking",
  "Perangkat Pendukung": "Productivity Tools",

  // Work experience seed text
  "Mengembangkan aplikasi internal berbasis web untuk membantu pengelolaan pasokan, kontrak, dan penerimaan pupuk pada operasional perkebunan.":
    "Developed an internal web application to support fertilizer supply, contract, and receipt management across plantation operations.",
  "Mengembangkan pengelolaan data kontrak SPPBJ, kebun, jenis pupuk, pemasok, jumlah pasokan, periode kontrak, jenis anggaran, biaya, serta realisasi penerimaan.":
    "Developed contract data management for SPPBJ, estates, fertilizer types, suppliers, supply quantities, contract periods, budget types, costs, and receipt realization.",
  "Membangun dashboard analitik untuk memonitor kontrak aktif, outstanding pasokan, kontrak overdue, progres penerimaan, performa pemasok, serta realisasi terhadap target.":
    "Built an analytics dashboard to monitor active contracts, outstanding supply, overdue contracts, receipt progress, supplier performance, and actual results against targets.",
  "Mengimplementasikan sistem autentikasi dan hak akses berbasis peran serta cakupan kebun untuk Admin, Krani Tanaman, dan Krani Kebun.":
    "Implemented authentication and role- and estate-scoped access control for Administrators, Crop Clerks, and Estate Clerks.",
  "Mengembangkan fitur pencatatan penerimaan pupuk berdasarkan kontrak dengan validasi agar jumlah penerimaan tidak melebihi sisa volume kontrak.":
    "Developed contract-based fertilizer receipt recording with validation to prevent received quantities from exceeding the remaining contract volume.",
  "Mengembangkan aplikasi internal berbasis web untuk membantu monitoring pemupukan dan curah hujan pada operasional Sub-Divisi Pemupukan.":
    "Developed an internal web application to monitor fertilizer application and rainfall for the Fertilizer Subdivision's operations.",
  "Membangun dashboard visualisasi rencana dan realisasi pemupukan melalui grafik, tabel, filter bertingkat, serta analisis data berdasarkan area dan periode.":
    "Built a dashboard visualizing planned and actual fertilizer application through charts, tables, cascading filters, and analysis by area and period.",
  "Mengembangkan fitur monitoring data curah hujan untuk membantu pengguna melakukan analisis data operasional secara lebih terstruktur.":
    "Developed rainfall monitoring features to help users analyze operational data in a more structured way.",
  "Mengimplementasikan proses impor dan validasi data berbasis Excel, ekspor laporan Excel/PDF, pencatatan aktivitas pengguna, serta pengelolaan hak akses berbasis peran.":
    "Implemented Excel-based data import and validation, Excel/PDF report exports, user activity logging, and role-based access management.",
  "Mengembangkan fitur monitoring data curah hujan untuk mendukung analisis operasional.":
    "Developed rainfall monitoring features to support operational analysis.",
  "Memimpin dan mengkoordinasikan program kerja organisasi di bidang keamanan siber, termasuk kegiatan pelatihan, seminar, dan edukasi.":
    "Led and coordinated the organization's cybersecurity programs, including training sessions, seminars, and educational activities.",
  "Mengelola koordinasi pengurus serta kolaborasi dengan organisasi internal kampus dan komunitas IT eksternal.":
    "Coordinated the committee and managed collaborations with campus organizations and external IT communities.",
  "Mengelola kebutuhan fasilitas dan perangkat teknis untuk mendukung kegiatan pelatihan, simulasi, dan program organisasi.":
    "Managed facilities and technical equipment to support training sessions, simulations, and organizational programs.",
  "Memimpin dan mengoordinasikan pelaksanaan program kerja organisasi.":
    "Led and coordinated the implementation of organizational work programs.",
  "Mengelola koordinasi pengurus dalam menjalankan kegiatan pelatihan, seminar, dan edukasi keamanan siber.":
    "Coordinated committee members in delivering cybersecurity training, seminars, and educational activities.",
  "Mengelola kolaborasi dengan organisasi internal kampus dan komunitas TI eksternal.":
    "Managed collaborations with internal campus organizations and external IT communities.",
  "Mengelola kebutuhan fasilitas dan perangkat teknis organisasi.":
    "Managed the organization's facilities and technical equipment.",
  "Memastikan kebutuhan sarana dan prasarana mendukung pelaksanaan pelatihan, simulasi, serta program kerja organisasi.":
    "Ensured facilities and infrastructure supported training, simulations, and organizational programs.",

  // Project seed text
  "Dashboard Monitoring Pemupukan dan Curah Hujan": "Fertilizer and Rainfall Monitoring Dashboard",
  "Sistem Pemantauan Pemupukan dan Curah Hujan": "Fertilizer and Rainfall Monitoring System",
  "Sistem Pengelolaan Pasokan, Kontrak, dan Penerimaan Pupuk":
    "Fertilizer Supply, Contract, and Receipt Management System",
  "Sistem Kegiatan HIMA ITSA": "HIMA ITSA Activity Management System",
  "Sistem Pengelolaan Kegiatan Ekstrakurikuler": "Extracurricular Activity Management System",
  "Aplikasi web internal untuk monitoring pemupukan dan curah hujan dengan dashboard rencana dan realisasi, filter data, impor Excel, ekspor laporan, serta kontrol akses berbasis peran.":
    "An internal web application for monitoring fertilizer application and rainfall, featuring planned-versus-actual dashboards, data filters, Excel imports, report exports, and role-based access control.",
  "Aplikasi internal berbasis web yang membantu monitoring pemupukan dan curah hujan pada operasional Divisi Tanaman. Sistem menyediakan visualisasi rencana dan realisasi pemupukan melalui grafik, tabel, dan filter bertingkat, serta mendukung pengelolaan data curah hujan, impor dan validasi Excel, ekspor laporan, pencatatan aktivitas pengguna, dan pengelolaan hak akses berbasis peran.":
    "An internal web application supporting fertilizer application and rainfall monitoring within the Plantation Division. The system visualizes planned and actual fertilizer application through charts, tables, and cascading filters, while supporting rainfall data management, Excel import and validation, report exports, user activity logging, and role-based access control.",
  "Dashboard rencana dan realisasi pemupukan":
    "Planned and actual fertilizer application dashboard",
  "Visualisasi grafik dan tabel dengan filter bertingkat":
    "Charts and tables with cascading filters",
  "Monitoring data curah hujan": "Rainfall data monitoring",
  "Impor dan validasi data berbasis Excel": "Excel-based data import and validation",
  "Ekspor laporan Excel dan PDF": "Excel and PDF report exports",
  "Pencatatan aktivitas pengguna": "User activity logging",
  "Hak akses berbasis peran": "Role-based access control",
  "Sistem informasi multi-peran untuk mendukung pengelolaan kegiatan ekstrakurikuler di SMAN 2 Pekanbaru.":
    "A multi-role information system supporting extracurricular activity management at SMAN 2 Pekanbaru.",
  "Sistem informasi berbasis web yang dikembangkan untuk mendukung pengelolaan kegiatan ekstrakurikuler di SMAN 2 Pekanbaru. Sistem menyediakan pengelolaan anggota, jadwal pelatihan, presensi, pengajuan kegiatan, proses verifikasi, notifikasi, laporan, dan riwayat aktivitas dengan pembagian hak akses berdasarkan peran pengguna.":
    "A web-based information system developed to support extracurricular activity management at SMAN 2 Pekanbaru. It provides member management, training schedules, attendance, activity submissions, verification workflows, notifications, reports, and activity history, with access rights assigned by user role.",
  "Pengelolaan anggota": "Member management",
  "Pengelolaan jadwal pelatihan": "Training schedule management",
  Presensi: "Attendance",
  "Pengajuan kegiatan": "Activity submissions",
  "Verifikasi kegiatan": "Activity verification",
  Notifikasi: "Notifications",
  Laporan: "Reports",
  "Riwayat aktivitas": "Activity history",
  "Hak akses Admin, Pelatih, Siswa, dan pihak sekolah":
    "Role-based access for administrators, coaches, students, and school staff",
  "Sistem pengelolaan kegiatan organisasi untuk mendukung proposal, pendanaan, proses review dan revisi, approval, dokumen kegiatan, serta laporan pertanggungjawaban melalui workflow multi-peran.":
    "An organizational activity management system supporting proposals, funding requests, reviews and revisions, approvals, activity documents, and accountability reports through a multi-role workflow.",
  "Sistem kegiatan HIMA ITSA yang mendukung pengelolaan proposal kegiatan, pendanaan, proses review, revisi, approval, dokumen, dan laporan pertanggungjawaban. Sistem dirancang dengan workflow multi-peran untuk membantu proses administrasi kegiatan organisasi secara terstruktur.":
    "The HIMA ITSA activity system supports activity proposals, funding requests, reviews, revisions, approvals, documentation, and accountability reports. It uses a multi-role workflow to structure the organization's administrative processes.",
  "Pengajuan proposal kegiatan": "Activity proposal submissions",
  "Pengajuan dana": "Funding requests",
  "Pemeriksaan pengajuan": "Submission review",
  "Revisi pengajuan": "Submission revisions",
  Persetujuan: "Approvals",
  "Penyusunan Laporan Pertanggungjawaban (LPJ)": "Accountability report preparation",
  "Pengelolaan dokumen": "Document management",
  "Sistem multi-peran": "Multi-role system",
  "Pengelolaan proposal kegiatan": "Activity proposal management",
  "Pengelolaan pendanaan": "Funding management",
  "Review dan revisi pengajuan": "Submission review and revisions",
  "Workflow persetujuan multi-peran": "Multi-role approval workflow",
  "Pengelolaan dokumen kegiatan": "Activity document management",
  "Laporan pertanggungjawaban kegiatan": "Activity accountability reports",
  "Sistem informasi ekstrakurikuler multi-peran untuk pengelolaan anggota, jadwal pelatihan, absensi, pengajuan kegiatan, verifikasi, notifikasi, laporan, dan riwayat kegiatan.":
    "A multi-role extracurricular information system for managing members, training schedules, attendance, activity submissions, verification, notifications, reports, and activity history.",
  "Sistem pengelolaan kegiatan ekstrakurikuler untuk mendukung kebutuhan siswa, anggota, pelatih, pembina, pihak sekolah, dan administrator melalui alur kerja multi-peran. Sistem mencakup pengelolaan anggota, jadwal pelatihan, absensi, pengajuan dan verifikasi kegiatan, notifikasi, laporan, serta riwayat kegiatan.":
    "An extracurricular activity management system designed for students, members, coaches, advisors, school staff, and administrators through a multi-role workflow. It includes member management, training schedules, attendance, activity submissions and verification, notifications, reports, and activity history.",
  "Pengelolaan anggota ekstrakurikuler": "Extracurricular member management",
  "Jadwal pelatihan rutin": "Regular training schedules",
  "Absensi anggota": "Member attendance",
  "Pelaporan kegiatan": "Activity reporting",
  "Riwayat kegiatan": "Activity history",
  "Hak akses multi-peran": "Multi-role access control",

  // Additional project and case-study language
  "Kumpulan karya dan proyek.": "A Collection of Projects and Work.",
  "Telusuri proyek berdasarkan teknologi, organisasi, peran, atau konteks pengerjaannya. Setiap proyek memuat gambaran mengenai proses dan kontribusi di balik hasilnya.":
    "Explore projects by technology, organization, role, or context. Each project offers insight into the process and contributions behind the outcome.",
  "Latar Belakang": "Background",
  Konteks: "Context",
  Pendekatan: "Approach",
  Hasil: "Outcomes",

  "Buka bagian": "Go to",
  "Foto profil": "Profile photo",
  "Pratinjau sertifikat": "Certificate preview",
  "Riwayat pendidikan terbaru": "Most recent education record",
  "01 / Katalog Proyek": "01 / PROJECT CATALOG",
  "Tampilan Proyek": "Project Gallery",
  "ARSIP VISUAL": "VISUAL ARCHIVE",
  "Melihat detail lebih dekat.": "A Closer Look.",
  "Kumpulan gambar dan tangkapan layar yang memperlihatkan bagian penting dari proyek.":
    "A collection of images and screenshots highlighting key parts of the project.",
  "Buka gambar ukuran penuh": "Open full-size image",
  "Buka gambar dalam ukuran penuh pada tab baru.": "Open the full-size image in a new tab.",
  "Portofolio pengembangan web dan rekayasa perangkat lunak.":
    "A portfolio focused on web development and software engineering.",
  "Portofolio pengembangan aplikasi web dan rekayasa perangkat lunak.":
    "A portfolio of web application development and software engineering.",
  "Framework & Library": "Frameworks & Libraries",
  "Tools Pengembangan": "Development Tools",
  "Tools Pendukung": "Productivity Tools",
  "Aplikasi Web Internal": "Internal Web Application",
  "Sistem Informasi Web": "Web-based Information System",
  "Sistem Pengelolaan Kegiatan Ekstrakurikuler — SMAN 2 PEKANBARU":
    "Extracurricular Activity Management System — SMAN 2 PEKANBARU",
  "Sistem Kegiatan HIMA ITSA — Politeknik Caltex Riau":
    "HIMA ITSA Activity Management System — Politeknik Caltex Riau",
  "Mengembangkan sistem informasi multi-peran untuk mendukung pengelolaan kegiatan ekstrakurikuler di SMAN 2 Pekanbaru.":
    "Developed a multi-role information system to support extracurricular activity management at SMAN 2 Pekanbaru.",
  "Mengembangkan sistem informasi pengelolaan kegiatan himpunan mahasiswa ITSA Politeknik Caltex Riau.":
    "Developed an information system for managing activities of the ITSA student association at Politeknik Caltex Riau.",
  "Mengimplementasikan alur pengajuan proposal, pengajuan dana, pemeriksaan, revisi, persetujuan, hingga Laporan Pertanggungjawaban (LPJ).":
    "Implemented a workflow covering proposal submissions, funding requests, reviews, revisions, approvals, and accountability reports.",
  "Mengembangkan fitur pengelolaan anggota, jadwal pelatihan, presensi, pengajuan kegiatan, verifikasi, notifikasi, laporan, dan riwayat aktivitas.":
    "Developed features for member management, training schedules, attendance, activity submissions, verification, notifications, reports, and activity history.",
  "Merancang hak akses serta alur kerja berdasarkan peran Admin, Pelatih, Siswa, dan pihak sekolah.":
    "Designed role-based access and workflows for administrators, coaches, students, and school staff.",
  "Mengembangkan sistem multi-peran, pengelolaan dokumen, dan alur persetujuan terstruktur untuk mendukung administrasi organisasi.":
    "Developed a multi-role system, document management, and structured approval workflows to support organizational administration.",
  "Membangun solusi digital untuk kebutuhan nyata.":
    "Building Digital Solutions for Real-World Needs.",
  "Mengembangkan solusi digital untuk kebutuhan nyata.":
    "Developing Digital Solutions for Real-World Needs.",
  "Jelajahi pengalaman, keahlian, pendidikan, sertifikasi, dan proyek Oryanda Saputra.":
    "Explore Oryanda Saputra's experience, skills, education, certifications, and projects.",
  "Jelajahi proyek Oryanda Saputra, termasuk peran, teknologi, proses pengerjaan, dan hasil yang dikembangkan.":
    "Explore Oryanda Saputra's projects, including roles, technologies, development processes, and outcomes.",
  "Proyek dan Karya": "Projects & Work",
  "Proyek Tidak Ditemukan": "Project Not Found",

  "Awal dari kehadiran digital yang bermakna.": "The Beginning of a Meaningful Digital Presence.",
  "Profil publik belum diatur. Lengkapi informasi profil melalui panel administrasi agar portofolio dapat ditampilkan.":
    "The public profile has not been set up yet. Complete the profile information in the admin panel to publish the portfolio.",

  "Aplikasi web internal untuk pengelolaan pasokan, kontrak, dan penerimaan pupuk dengan dashboard analitik, validasi volume kontrak, autentikasi, serta pembatasan akses berdasarkan peran dan cakupan kebun.":
    "An internal web application for managing fertilizer supplies, contracts, and receipts, featuring analytics dashboards, contract-volume validation, authentication, and role- and estate-scoped access control.",
  "Aplikasi internal berbasis web untuk membantu pengelolaan pasokan, kontrak, dan penerimaan pupuk pada operasional perkebunan. Sistem mengelola data kontrak SPPBJ, kebun, jenis pupuk, pemasok, jumlah pasokan, periode kontrak, jenis anggaran, biaya, dan realisasi penerimaan, serta menyediakan dashboard analitik untuk kontrak aktif, outstanding, overdue, progres penerimaan, performa pemasok, dan realisasi terhadap target.":
    "An internal web application supporting fertilizer supply, contract, and receipt management across plantation operations. It manages SPPBJ contract data, estates, fertilizer types, suppliers, supply quantities, contract periods, budget types, costs, and receipt realization. It also provides analytics dashboards for active, outstanding, and overdue contracts, receipt progress, supplier performance, and actual results against targets.",
  "Pengelolaan kontrak SPPBJ": "SPPBJ contract management",
  "Pengelolaan kebun, jenis pupuk, pemasok, pasokan, periode kontrak, anggaran, dan biaya":
    "Management of estates, fertilizer types, suppliers, supplies, contract periods, budgets, and costs",
  "Pencatatan realisasi penerimaan pupuk": "Fertilizer receipt realization tracking",
  "Dashboard kontrak aktif, outstanding, dan overdue":
    "Dashboard for active, outstanding, and overdue contracts",
  "Monitoring progres penerimaan": "Receipt progress monitoring",
  "Analisis performa pemasok": "Supplier performance analysis",
  "Analisis realisasi terhadap target": "Actual-versus-target analysis",
  "Autentikasi dan hak akses berdasarkan peran serta cakupan kebun":
    "Authentication and role- and estate-scoped access control",
  "Validasi penerimaan agar tidak melebihi sisa volume kontrak":
    "Receipt validation to prevent exceeding the remaining contract volume",
  "Aplikasi web internal untuk membantu monitoring pemupukan dan curah hujan dengan dashboard rencana dan realisasi, filter data, impor Excel, ekspor laporan, serta kontrol akses berbasis peran.":
    "An internal web application for monitoring fertilizer application and rainfall, with planned-versus-actual dashboards, data filters, Excel imports, report exports, and role-based access control.",
  "Pengelolaan pasokan, kontrak, dan penerimaan pupuk":
    "Fertilizer supply, contract, and receipt management",
  "Pengelolaan Kegiatan Ekstrakurikuler": "Extracurricular Activity Management",
  "Sistem informasi pengelolaan kegiatan HIMA ITSA Politeknik Caltex Riau.":
    "An information system for managing HIMA ITSA activities at Politeknik Caltex Riau.",

  "Halaman tidak ditemukan": "Page Not Found",
  "Halaman yang Anda cari tidak tersedia atau mungkin telah dipindahkan.":
    "The page you are looking for is unavailable or may have been moved.",
  "Kembali ke beranda": "Back to Home",

  "Saya berfokus pada pengembangan aplikasi web, sistem informasi, dan dashboard analitik. Pengalaman magang serta proyek akademik membentuk cara saya memahami kebutuhan pengguna, mengelola data, dan merancang alur kerja yang terstruktur.":
    "I focus on web application development, information systems, and analytics dashboards. My internships and academic projects have shaped how I understand user needs, manage data, and design structured workflows.",
  "Solusi digital yang saya kembangkan.": "Digital Solutions I Have Built.",
  "Pilihan proyek yang menunjukkan pengalaman saya membangun aplikasi web, dashboard analitik, dan sistem informasi multi-peran untuk mendukung proses operasional.":
    "A selection of projects that demonstrates my experience building web applications, analytics dashboards, and multi-role information systems for operational workflows.",
  "Proyek sedang disiapkan": "Projects in Preparation",
  "Pengalaman mengembangkan sistem untuk kebutuhan operasional.":
    "Experience Building Systems for Operational Needs.",
  "Dua periode magang di PT Perkebunan Nusantara IV Regional III memberi saya pengalaman membangun aplikasi internal, dashboard analitik, pengelolaan data, dan alur kerja operasional.":
    "Two internship periods at PT Perkebunan Nusantara IV Regional III gave me hands-on experience building internal applications, analytics dashboards, data management tools, and operational workflows.",
  "Kemampuan teknis untuk membangun solusi digital.":
    "Technical Skills for Building Digital Solutions.",
  "Keahlian saya mencakup pemrograman, pengembangan aplikasi web, basis data, jaringan komputer, serta perangkat pendukung pengembangan dan analisis.":
    "My skills cover programming, web application development, databases, computer networking, and supporting tools for development and analysis.",
  "Pendidikan sebagai landasan pengembangan.": "Education as a Foundation for Growth.",
  "Sertifikasi yang mendukung kompetensi teknis.":
    "Certifications That Strengthen My Technical Skills.",
  "Kredensial di bidang administrasi jaringan komputer yang melengkapi latar belakang pendidikan dan pengalaman pengembangan teknologi.":
    "Credentials in computer network administration that complement my education and technology development experience.",
  "Terbuka untuk peluang dan kolaborasi.": "Open to Opportunities and Collaboration.",
  "Saya terbuka untuk kesempatan di bidang pengembangan web dan rekayasa perangkat lunak, kolaborasi proyek, serta diskusi mengenai solusi digital yang bermanfaat.":
    "I am open to opportunities in web development and software engineering, project collaborations, and conversations about building useful digital solutions.",
  "Jelajahi karya, peran, dan teknologi yang pernah saya kerjakan.":
    "Explore my work, roles, and the technologies I have used.",
  "Kirim email untuk membahas peluang kerja, kolaborasi, atau kebutuhan pengembangan aplikasi.":
    "Email me to discuss job opportunities, collaborations, or application development needs.",
  "Terhubung melalui LinkedIn": "Connect with me on LinkedIn",
  "Latar Belakang Akademik": "Academic Background",
  "Keahlian & Teknologi": "Skills & Technologies",

  Magang: "Internship",
  "Sarjana Terapan (D4)": "Applied Bachelor's Degree (D4)",
  "Divisi Tanaman": "Plantation Division",
  "Sub-Divisi Pemupukan": "Fertilizer Subdivision",
  "Sub Divisi Pemupukan": "Fertilizer Subdivision",
  "Teknologi Informasi": "Information Technology",
};

const NORMALIZED_ENGLISH = new Map<string, string>(
  Object.entries(ENGLISH).map(
    ([source, translated]) =>
      [source.trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID"), translated] as const,
  ),
);

export function translatePortfolioText(
  value: string | null | undefined,
  language: PublicLanguage,
): string {
  if (!value) return "";
  if (language === "id") return value;

  const normalized = value.trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID");
  const exact = NORMALIZED_ENGLISH.get(normalized);
  if (exact) return exact;

  // Preserve brand names and technical terms while translating common role labels.
  const phraseReplacements: Array<[RegExp, string]> = [
    [
      /Full-Stack Web Developer Intern\s*[-–]\s*Divisi Tanaman/gi,
      "Full-Stack Web Developer Intern – Plantation Division",
    ],
    [/Full-Stack Web Developer Intern/gi, "Full-Stack Web Developer Intern"],
    [/Pengembangan web dan rekayasa perangkat lunak/gi, "Web Development and Software Engineering"],
    [/Teknik Informatika/gi, "Informatics Engineering"],
    [/Konfigurasi dan Troubleshooting Jaringan/gi, "Network Configuration and Troubleshooting"],
    [/Ketua Umum/gi, "Chairperson"],
    [/Kepala Bidang Sarana dan Prasarana/gi, "Head of Facilities and Infrastructure"],
  ];

  return phraseReplacements.reduce(
    (translated, [pattern, replacement]) => translated.replace(pattern, replacement),
    value,
  );
}

export function formatPublicMonthYear(value: string, language: PublicLanguage): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(language === "en" ? "en-US" : "id-ID", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatPublicDateRange(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean,
  language: PublicLanguage,
): string {
  const start = formatPublicMonthYear(startDate, language);
  if (isCurrent) return `${start} — ${language === "en" ? "Present" : "Sekarang"}`;
  if (!endDate) return start;
  return `${start} — ${formatPublicMonthYear(endDate, language)}`;
}
