/* ============================================================
   EventKampus PNP — DATA DUMMY
   Berisi: 7 jurusan Politeknik Negeri Padang + 4 event asli (berposter)
   ------------------------------------------------------------
   CATATAN: File ini adalah "database" versi frontend.
   Semua data di bawah ini statis/dummy, bisa diganti bebas.
   ============================================================ */

/* ---------- 7 JURUSAN POLITEKNIK NEGERI PADANG ---------- */
const JURUSAN = [
  { id: "informatika",  nama: "Teknik Informatika",   icon: "💻", warna: "from-sky-500 to-blue-700" },
  { id: "elektro",      nama: "Teknik Elektro",       icon: "⚡", warna: "from-amber-400 to-orange-600" },
  { id: "mesin",        nama: "Teknik Mesin",         icon: "⚙️", warna: "from-slate-500 to-slate-700" },
  { id: "sipil",        nama: "Teknik Sipil",         icon: "🏗️", warna: "from-emerald-500 to-teal-700" },
  { id: "akuntansi",    nama: "Akuntansi",            icon: "📊", warna: "from-rose-400 to-rose-700" },
  { id: "niaga",        nama: "Administrasi Niaga",   icon: "🏢", warna: "from-violet-500 to-indigo-700" },
  { id: "inggris",      nama: "Bahasa Inggris",       icon: "🌐", warna: "from-cyan-500 to-sky-700" },
];

/* ---------- KATEGORI EVENT (dipakai untuk warna & ikon kartu) ---------- */
const KATEGORI = {
  seminar:     { label: "Seminar",     icon: "🎤", grad: "from-sky-500 to-blue-700",    chip: "bg-sky-100 text-sky-700" },
  workshop:    { label: "Workshop",    icon: "🛠️", grad: "from-amber-400 to-orange-600", chip: "bg-amber-100 text-amber-700" },
  lomba:       { label: "Lomba",       icon: "🏆", grad: "from-rose-500 to-orange-500",  chip: "bg-rose-100 text-rose-700" },
  festival:    { label: "Festival",    icon: "🎮", grad: "from-fuchsia-600 to-violet-800", chip: "bg-fuchsia-100 text-fuchsia-700" },
  webinar:     { label: "Webinar",     icon: "💻", grad: "from-violet-500 to-indigo-600", chip: "bg-violet-100 text-violet-700" },
  organisasi:  { label: "Organisasi",  icon: "🤝", grad: "from-emerald-500 to-teal-600",  chip: "bg-emerald-100 text-emerald-700" },
  pengumuman:  { label: "Pengumuman",  icon: "📢", grad: "from-teal-500 to-cyan-700",    chip: "bg-teal-100 text-teal-700" },
  kuliahumum:  { label: "Kuliah Umum",  icon: "🎓", grad: "from-indigo-500 to-blue-700",   chip: "bg-indigo-100 text-indigo-700" },
};

/* ---------- EVENT (4 event asli, punya poster & caption resmi) ---------- */
/* field "jurusan" boleh: id jurusan (lihat JURUSAN) atau "umum" (semua jurusan) */
const EVENTS = [
  {
    id: 11,
    judul: "2026 PMCC ID — PUBG Mobile Campus Challenge",
    kategori: "lomba",
    jurusan: "umum",
    tanggal: "2026-10-27",
    waktu: "Online 27 Okt 2026 · Offline 3 Nov 2026",
    lokasi: "Politeknik Negeri Padang",
    penyelenggara: "Gametech PNP x PUBG Mobile Campus Challenge Indonesia",
    kontak: "Ashila: 0813-2625-4338",
    kuota: 100,
    terdaftar: 48,
    badge: "Total 2 Juta",
    link_pendaftaran: "https://pmcc.id",
    registrasi: "17 Oktober – 25 Oktober 2026",
    deskripsi:
      "PANGGILAN UNTUK SELURUH PEJUANG CHICKEN DINNER POLITEKNIK NEGERI PADANG! Merasa jago main PUBG Mobile? atau squad kalian punya skill yang bikin kampus lain ketar-ketir? THIS IS YOUR TIME! Bawa nama POLITEKNIK NEGERI PADANG ke 2026 PMCC ID dan buktikan kalau squad kalian layak bersaing, mewakili kampus untuk angkat trofi juara!",
    persyaratan: [
      "Campus Qualifier POLITEKNIK NEGERI PADANG",
      "FREE REGISTRATION!",
      "Pendaftaran: 17 Oktober – 25 Oktober 2026",
      "Total Hadiah: Rp 2.000.000 (Online 500.000 + Offline 1.500.000)",
      "Mendaftar melalui https://pmcc.id",
      "Tag squad jagoanmu dan daftar sekarang",
    ],
    // Dua poster resmi yang ditampilkan di halaman detail event
    poster: ["img/poster-pmcc-1.jpg", "img/poster-pmcc-2.jpg"],
    // Caption pengumuman (bisa disalin ke Instagram)
    caption: `PANGGILAN UNTUK SELURUH PEJUANG CHICKEN DINNER POLITEKNIK NEGERI PADANG! 🐔🏆🔥

Merasa jago main PUBG Mobile? atau squad kalian punya skill yang bikin kampus lain ketar-ketir? 👀

THIS IS YOUR TIME! 💥

Bawa nama POLITEKNIK NEGERI PADANG ke 2026 PMCC ID dan buktikan kalau squad kalian layak bersaing, mewakili kampus untuk angkat trofi juara!

🎮 Campus Qualifier POLITEKNIK NEGERI PADANG
🆓 FREE REGISTRATION!
📅 Pendaftaran : 17 OKTOBER – 25 OKTOBER
🏆 Total Hadiah : Rp. 2.000.000
📍 POLITEKNIK NEGERI PADANG
🔗 https://pmcc.id

Tunggu apalagi? Tag squad jagoanmu, daftar sekarang dan buktikan POLITEKNIK NEGERI PADANG punya calon juara tahun ini! 👊😍`,
  },
  {
    id: 12,
    judul: "Mobile Legends Tournament — GameTech Festival 2026",
    kategori: "lomba",
    jurusan: "umum",
    tanggal: "2026-10-27",
    waktu: "Online 27–31 Okt 2026 · Offline (8 Besar–Final) 3 Nov 2026",
    lokasi: "Online → 8 Besar Offline di Politeknik Negeri Padang",
    penyelenggara: "GameTech Festival 2026 x BEM KM PNP",
    kontak: "Gea: 0852-6454-3316 · Ashila: 0813-2625-4338",
    kuota: 32,
    terdaftar: 18,
    badge: "32 Tim",
    link_pendaftaran: "https://forms.gle/RZzp5ZgeHiz69ZJp9",
    registrasi: "4 – 23 Oktober 2026",
    deskripsi:
      "Turnamen Mobile Legends: Bang Bang tingkat kampus dengan slogan \"Bentuk tim terbaikmu, buktikan skill-mu!\". Diikuti 32 tim dengan sistem gugur — babak online menyaring menjadi 8 besar, lalu dilanjutkan babak offline (8 Besar–Final) di Politeknik Negeri Padang. Terbuka untuk umum!",
    persyaratan: [
      "Format tim: 5 pemain + 1 cadangan",
      "Terbuka untuk umum (umum/non-mahasiswa)",
      "Wajib isi data lengkap (ID & Server game)",
      "Biaya pendaftaran: Rp75.000/tim",
      "Pendaftaran tim: 4 – 23 Oktober 2026",
      "Mendaftar melalui https://forms.gle/RZzp5ZgeHiz69ZJp9",
    ],
    // Poster resmi + cover halaman detail
    poster: ["img/poster-mlbb.jpg"],
    // Caption pengumuman (bisa disalin ke media sosial)
    caption: `🎮🔥 MOBILE LEGENDS TOURNAMENT — GAMETECH FESTIVAL 2026! 🔥🎮

Saatnya bentuk tim terbaikmu ⚔️🏆

💰 Insert: Rp75.000/tim
🎁 Hadiah menarik untuk Juara 1, 2, & 3 + sertifikat peserta!

📌 Format: 5 pemain + 1 cadangan
📌 Terbuka untuk umum
📌 Wajib isi data lengkap (ID & server)

🔥 Siap turun ke arena?
Bentuk timmu, daftar sekarang, dan buktikan siapa yang terbaik! 💥

🔗 Daftar di sini:
https://forms.gle/RZzp5ZgeHiz69ZJp9

📞 Contact Person:
Gea — 0852-6454-3316
Ashila — 0813-2625-4338

#GameTechFestival2026 #MobileLegendsTournament #MLBB #TurnamenML #GameTech BEMKMPNP MobileLegends`,
  },
  {
    id: 13,
    judul: "GameTech Festival 2026 — Create • Play • Compete",
    kategori: "festival",
    jurusan: "umum",
    tanggal: "2026-11-03",
    waktu: "Online 27 Okt – 3 Nov 2026 · Grand Final Offline 3 Nov 2026",
    lokasi: "Politeknik Negeri Padang",
    penyelenggara: "GameTech Festival 2026 x BEM KM PNP",
    kontak: "Gea: 0852-6454-3316 · Ashila: 0813-2625-4338",
    kuota: 500,
    terdaftar: 186,
    badge: "Festival Game",
    registrasi: "4 – 23 Oktober 2026",
    deskripsi:
      "Dunia game bukan hanya tentang bermain, tetapi juga tentang kreativitas, teknologi, strategi, dan inovasi. GameTech Festival 2026 menghadirkan tiga agenda seru dalam satu festival: Game Exhibition (Game Development) untuk memamerkan karya dan ide gamemu, Mobile Legends Tournament untuk membuktikan strategi tim terbaikmu, dan Free Fire Tournament untuk meraih Booyah! Bersamaan dengan puncak acara offline 3 November 2026 di Politeknik Negeri Padang. READY TO PLAY? 🔥",
    persyaratan: [
      "🎮 Game Exhibition — Game Development: pamerkan karya/ide game, dapatkan pengalaman presentasi, teamwork, dan pengembangan game",
      "⚔️ Mobile Legends Tournament: bentuk tim terbaikmu, susun strategi, dan buktikan skill-mu!",
      "🔥 Free Fire Tournament: bangun teamwork, bertahan sampai akhir, dan raih Booyah!",
      "Terbuka untuk seluruh mahasiswa dan umum",
      "Info lengkap & pendaftaran lomba: hubungi CP di bawah",
    ],
    // Poster resmi festival (cover halaman detail & kartu)
    poster: ["img/poster-gametech.jpg"],
    // Caption pengumuman (bisa disalin ke media sosial)
    caption: `✨ WHAT'S ON GAME TECH? ✨

Dunia game bukan hanya tentang bermain, tetapi juga tentang kreativitas, teknologi, strategi, dan inovasi.

🎮 GAME EXHIBITION — GAME DEVELOPMENT
Punya karya atau ide game? Saatnya tampilkan kreativitasmu! Kenalkan game yang kamu kembangkan, ceritakan ide di baliknya, dan dapatkan pengalaman dalam presentasi, teamwork, serta pengembangan game.

⚔️ MOBILE LEGENDS TOURNAMENT
Bentuk tim terbaikmu, susun strategi, dan buktikan skill-mu!

🔥 FREE FIRE TOURNAMENT
Bangun teamwork, bertahan sampai akhir, dan raih Booyah!

READY TO PLAY? 🔥

📞 Contact Person:
Gea — 0852-6454-3316
Ashila — 0813-2625-4338

#GameTechFestival2026 #CreatePlayCompete #GameExhibition #MobileLegends #FreeFire #GameTech BEMKMPNP`,
  },
  {
    id: 14,
    judul: "Play Your Way — Pameran Game Development (GameTech Festival)",
    kategori: "festival",
    jurusan: "umum",
    tanggal: "2026-10-21",
    waktu: "Demo Day, Penjurian & Pengumuman: 21 Oktober 2026",
    lokasi: "Politeknik Negeri Padang",
    penyelenggara: "GameTech Festival 2026 x BEM KM PNP",
    kontak: "Gea Nisa Ahwat: 0852-6454-3316 · Ashilah Azzahra: 0895-6293-58694",
    kuota: 50,
    terdaftar: 34,
    badge: "Game Dev",
    link_pendaftaran: "https://forms.gle/bJqdRPHWeBbBovRq7",
    registrasi: "15 – 16 September 2026",
    deskripsi:
      "Pameran game sekaligus kompetisi pembuatan game bertema \"Bikin gamemu, mainkan caramu\". Pameran ini menjadi wadah untuk memperkenalkan karya game, menunjukkan kreativitas dan inovasi, sekaligus mendapatkan pengalaman baru dalam dunia game development. Karya yang masuk akan dinilai pada Demo Day 21 Oktober 2026.",
    persyaratan: [
      "Punya game yang pernah dibuat ATAU ide & karya game yang ingin ditunjukkan",
      "Tunjukkan karya terbaikmu dan kenalkan game-mu kepada pengunjung",
      "Dapatkan penilaian & apresiasi dari juri",
      "Timeline: Pendaftaran 15–16 September · Deadline Submission 19 Oktober · Demo Day, Penjurian & Pengumuman 21 Oktober 2026",
      "Benefit: Hadiah menarik untuk Juara 1–3 + Sertifikat untuk semua peserta",
      "Isi formulir dengan data benar & nomor WhatsApp aktif (info lewat grup WA)",
      "Wajib bergabung ke grup WhatsApp setelah mengisi formulir",
    ],
    // Poster resmi pameran (cover halaman detail & kartu)
    poster: ["img/poster-playyourway.jpg"],
    // Caption pengumuman (bisa disalin ke media sosial)
    caption: `🎮 SHOW YOUR GAME, SHOW YOUR CREATIVITY! 🚀

Punya game yang pernah kamu buat? Atau punya ide dan karya game yang ingin kamu tunjukkan? 👀

Saatnya bawa karya kamu ke Pameran GameTech Festival! ✨

Pameran ini menjadi wadah untuk memperkenalkan karya game, menunjukkan kreativitas dan inovasi, sekaligus mendapatkan pengalaman baru dalam dunia game development.

💡 Tunjukkan karya terbaikmu
🎮 Kenalkan game-mu kepada pengunjung
🏆 Dapatkan penilaian dan apresiasi dari juri
🤝 Bangun relasi dan pengalaman baru

📲 Yuk, daftarkan timmu sekarang!
Pastikan data yang diisi sudah benar dan nomor WhatsApp aktif karena seluruh informasi kegiatan akan disampaikan melalui grup WhatsApp.

Jangan lupa bergabung ke grup WhatsApp setelah mengisi formulir! 🔥

📞 Contact Person:
Gea Nisa Ahwat – 085264543316
Ashilah Azzahra – 0895629358694

#GameTechFestival #GameDevelopment #GameExhibition #GameTechnology`,
  },
  {
    id: 15,
    judul: "Innoventure Business Plan Competition 2026",
    kategori: "lomba",
    jurusan: "umum",
    // Pendaftaran & Technical Meeting jatuh di 30 Okt → ditampilkan sebagai agenda terdekat
    tanggal: "2026-10-30",
    waktu: "Pendaftaran 5–30 Okt · Pitching Final 18 Nov 2026",
    lokasi: "Online — Terbuka Nasional",
    penyelenggara: "Hi-Biz (Himpunan Mahasiswa D4 Bisnis Digital) PIB College",
    penyelenggara_domisili: "PIB College — untuk mahasiswa seluruh Indonesia",
    kontak: "Derren: 0812-1425-360 · Rhea: 0821-5196-6065",
    // Kuota TIDAK dicantumkan di poster → biarkan kosong (tampil "Pendaftaran terbuka")
    badge: "Gratis",
    link_pendaftaran:
      "https://docs.google.com/forms/d/e/1FAIpQLScF4quUvFCCpQkX6g7IROcxQsL9SfQeIxC9Fw2ngbdXwqBvdA/viewform",
    link_guidebook:
      "https://drive.google.com/file/d/14iYag178JJ8KhQuho7-G78yXQSt-PqkY/view?usp=drivesdk",
    registrasi: "5 – 30 Oktober 2026",
    deskripsi:
      "Innoventure Business Plan Competition 2026 bertema \"Turning Ideas into Impact\", diselenggarakan Hi-Biz (Himpunan Mahasiswa D4 Bisnis Digital) PIB College. Kompetisi terbuka untuk mahasiswa aktif di seluruh Indonesia dengan biaya registrasi gratis. Peserta mengembangkan ide bisnis melalui tiga tahap: pengumpulan BMC, proposal business plan, hingga pitching final di depan juri.",
    persyaratan: [
      "Mahasiswa aktif dari perguruan tinggi mana pun di Indonesia",
      "Terbentuk tim beranggotakan 2–3 orang",
      "Anggota tim boleh berasal dari kampus yang sama maupun berbeda",
      "Setiap orang hanya boleh terdaftar di 1 tim",
      "Setiap tim wajib memiliki 1 ketua tim",
      "Ide bisnis harus orisinal, bukan plagiasi, dan belum pernah menang di kompetisi sejenis",
      "Setiap tim hanya mengirimkan 1 karya terbaik",
    ],
    poster: ["img/poster-innoventure.jpg"],
    caption: `Halo Teman-Teman 👋✨

Punya ide bisnis keren tapi bingung mau disalurkan ke mana? Yuk, saatnya wujudkan ide brilian kalian jadi nyata di ajang Innoventure Business Plan Competition 2026 yang diselenggarakan oleh Hi-Biz (Himpunan Mahasiswa D4 Bisnis Digital) PIB College dengan tema "Turning Ideas into Impact"! 🚀💡

Kompetisi ini terbuka untuk mahasiswa aktif di seluruh Indonesia dan kabar baiknya: BIAYA REGISTRASI GRATIS (FREE)! 🤩🔥

Pilih subtema yang sesuai dengan bidang kalian:
💻 Digital & Technology
🌱 Environment & Sustainability
📚 Social & Education
❤️ Health & Well-being
🛍️ Business & Lifestyle

🗓️ Timeline Penting:
5 - 30 Okt 2026: Pendaftaran & Pengumpulan BMC (Tahap 1)
31 Okt - 2 Nov 2026: Penjurian BMC
2 - 14 Nov 2026: Pengumpulan Proposal Business Plan (Tahap 2)
18 Nov 2026: Pitching Final (Tahap 3)
25 Nov 2026: Pengumuman Pemenang

🏆 Hadiah & Benefit:
Uang Pembinaan untuk Juara 1, 2, & 3 💵
E-Sertifikat untuk seluruh peserta yang mengumpulkan proposal 📜✨

Buruan daftarkan tim kalian (2-3 orang) sebelum kehabisan waktu!

🔗 Link Pendaftaran:
https://docs.google.com/forms/d/e/1FAIpQLScF4quUvFCCpQkX6g7IROcxQsL9SfQeIxC9Fw2ngbdXwqBvdA/viewform

🔗 Link Guidebook:
https://drive.google.com/file/d/14iYag178JJ8KhQuho7-G78yXQSt-PqkY/view?usp=drivesdk

Yuk, siapkan tim terbaik kalian dan harumkan nama kampus! Kalau ada yang mau ditanyain, bisa hubungi CP yang tertera di poster ya. Semangat semuanya! 💪✨`,
  },
  {
    id: 16,
    judul: "Seminar Adaptasi Mahasiswa: Darurat Kejahatan Sosial",
    kategori: "seminar",
    jurusan: "umum",
    tanggal: "2026-10-23",
    waktu: "07.30 WIB – Selesai",
    lokasi: "Gedung PKM",
    penyelenggara: "BEM KM PNP",
    kontak: "Email: pnp.bem@gmail.com · IG/TikTok: bemkmmpnp",
    // Kuota tidak dicantumkan di poster → biarkan kosong (tampil "Pendaftaran terbuka")
    badge: "Adaptasi",
    registrasi: "23 Oktober 2026",
    deskripsi:
      "Seminar Adaptasi Mahasiswa bertema \"Darurat Kejahatan Sosial: Menelisik Kriminalitas, Kenakalan Remaja, dan Kekerasan di Tengah Masyarakat\" bersama pembicara Aiptu Dafit Rico Dermawan (David W.W), Katim Klewang 2 Polresta Padang. Kegiatan ini membekali mahasiswa — khususnya yang baru menyesuaikan diri dengan lingkungan kampus — agar mampu mengenali risiko kejahatan, berpikir kritis terhadap kasus nyata, serta memahami konsekuensi hukum dari pergaulan dan tindakan sosial.",
    // Poin pembahasan di poster (bukan persyaratan)
    materi: [
      "Mengenali Risiko Kriminalitas dan Kenakalan Remaja",
      "Belajar dari Kasus Nyata dan Perspektif Kepolisian",
      "Membangun Pergaulan Sehat dan Menghindari Kekerasan",
      "Memahami Konsekuensi Hukum dan Tanggung Jawab Sosial",
    ],
    // Persyaratan sengaja tidak diisi — poster tidak mencantumkannya
    poster: ["img/poster-seminar-bem.jpg"],
    caption: `🔴 SEMINAR ADAPTASI MAHASISWA 🔴

Darurat Kejahatan Sosial: Menelisik Kriminalitas, Kenakalan Remaja, dan Kekerasan di Tengah Masyarakat

👤 Pembicara:
Aiptu Dafit Rico Dermawan / David W.W
Katim Klewang 2 Polresta Padang

🗓️ Jumat, 23 Oktober 2026
🕓 07.30 WIB – Selesai
📍 Gedung PKM

Yang akan dibahas:
• Mengenali Risiko Kriminalitas dan Kenakalan Remaja
• Belajar dari Kasus Nyata dan Perspektif Kepolisian
• Membangun Pergaulan Sehat dan Menghindari Kekerasan
• Memahami Konsekuensi Hukum dan Tanggung Jawab Sosial

📧 pnp.bem@gmail.com
📲 IG/TikTok: bemkmmpnp
▶️ YouTube: BEM KM PMP

Jangan sampai kelewatan! Sampai jumpa di Gedung PKM ya 👋`,
  },
  {
    id: 17,
    judul: "Sosialisasi Program Beasiswa INTENSE",
    kategori: "seminar",
    jurusan: "umum",
    tanggal: "2026-12-08",
    waktu: "09.00 – 12.00 WIB",
    lokasi: "Gedung PKM, Politeknik Negeri Padang",
    penyelenggara: "Politeknik Negeri Padang × INTACT BASE (Taiwan & Indonesia)",
    penyelenggara_domisili: "PNP & INTACT BASE — beasiswa dari Pemerintah Taiwan",
    // Poster hanya mencantumkan website & media sosial (tanpa HP/email)
    kontak: "https://www.pnp.ac.id",
    // Kuota tidak dicantumkan di poster → biarkan kosong
    badge: "Fully Funded",
    registrasi: "8 Desember 2026",
    deskripsi:
      "Raih beasiswa fully funded dari Pemerintah Taiwan dengan dukungan berbagai perusahaan di Taiwan! Program INTENSE (International Industrial Talents Education Special Program) terbuka bagi mahasiswa prodi yang eligible melalui skema Credit Earning 2+2 atau 3+1, serta alumni seluruh jurusan untuk melanjutkan studi. Sosialisasi ini menjelaskan persyaratan, alur pendaftaran, serta kesempatan studi dan magang di Taiwan.",
    // Empat pembicara sesuai poster
    pembicara: [
      { nama: "Ir. Ihsan Lumasa Rimra, S.ST., M.Sc., DECN.", jabatan: "Wakil Direktur Bidang Kerja Sama" },
      { nama: "Melyanda Agustin Chairina, S.S., M.Hum.", jabatan: "Koordinator Kerja Sama Bidang Luar Negeri" },
      { nama: "Ir. Dedy Ramdhani Harahap, S.S.T., M.Sc.", jabatan: "Advisory Consultant INTACT Base Bangka Belitung" },
      { nama: "Supriantono, B.E., M.B.A.", jabatan: "Direktur INTACT Base Bangka Belitung" },
    ],
    persyaratan: [
      "Terbuka bagi mahasiswa program studi yang eligible melalui skema Credit Earning 2+2 atau 3+1",
      "Terbuka bagi alumni seluruh jurusan untuk melanjutkan studi",
      "Berlaku untuk mahasiswa dan alumni semua jurusan",
      "Terbuka bagi PNP maupun perguruan tinggi lainnya",
    ],
    poster: ["img/poster-intense.jpg"],
    caption: `🎓 PELUANG BEASISWA INTENSE 🎓

Halo, teman-teman mahasiswa! Jangan lewatkan kesempatan mendapatkan Beasiswa INTENSE sebagai peluang untuk mendukung pendidikan, mengembangkan potensi, dan meraih prestasi.

📖 International Industrial Talents Education Special Program

Raih beasiswa fully funded dari Pemerintah Taiwan dengan dukungan berbagai perusahaan di Taiwan! Terbuka bagi mahasiswa prodi yang eligible melalui skema Credit Earning 2+2 atau 3+1, serta alumni seluruh jurusan untuk melanjutkan studi.

🗓️ Selasa, 8 Desember 2026
🕓 09.00 – 12.00 WIB
📍 Gedung PKM, Politeknik Negeri Padang

👥 Pembicara:
• Ir. Ihsan Lumasa Rimra, S.ST., M.Sc., DECN. — Wakil Direktur Bidang Kerja Sama
• Melyanda Agustin Chairina, S.S., M.Hum. — Koordinator Kerja Sama Bidang Luar Negeri
• Ir. Dedy Ramdhani Harahap, S.S.T., M.Sc. — Advisory Consultant INTACT Base Bangka Belitung
• Supriantono, B.E., M.B.A. — Direktur INTACT Base Bangka Belitung

✅ Terbuka bagi mahasiswa dan alumni semua jurusan baik PNP maupun perguruan tinggi lainnya.

Yuk, segera cari tahu persyaratan dan daftarkan diri Anda! Silakan bagikan informasi ini kepada rekan mahasiswa lainnya.

🌐 https://www.pnp.ac.id
📷 IG: politekniknegeripadang_pnp
🎵 TikTok: politekniknegeripadang_

Terima kasih! 🙏`,
  },
  {
    id: 18,
    judul: "NEXUS: NIAGA FOR UNITY",
    kategori: "organisasi",
    jurusan: "niaga",
    tanggal: "2026-12-19",
    waktu: "08.00 WIB",
    lokasi: "Gedung PKM",
    penyelenggara: "HMJ Administrasi Niaga (HMJ AN) Politeknik Negeri Padang",
    // Poster mencantumkan email panitia (tanpa no. HP)
    kontak: "hmj.admniaga.pnp@gmail.com",
    // Kuota tidak dicantumkan di poster → biarkan kosong
    badge: "Stop Bullying",
    deskripsi:
      "Saatnya bersatu, saling menghargai, dan menciptakan lingkungan yang aman serta bebas dari perundungan! Mari bersama membangun ruang yang inklusif, penuh kepedulian, dan saling mendukung satu sama lain — karena setiap orang berhak merasa aman, dihargai, dan diterima. Stop Bullying, Start Caring! Kegiatan ini dipimpin oleh Kahim Rizqan Thayyiban dan Wakahim Ihsan Alim Nugraha.",
    // Tidak ada persyaratan teknis di poster → field persyaratan tidak diisi
    poster: ["img/poster-nexus.jpg"],
    caption: `NEXUS: NIAGA FOR UNITY ✨

Saatnya bersatu, saling menghargai, dan menciptakan lingkungan yang aman serta bebas dari perundungan! 🤝❤️

Mari bersama membangun ruang yang inklusif, penuh kepedulian, dan saling mendukung satu sama lain.

📅 19 Desember 2026
⏰ 08.00 WIB
📍 Gedung PKM

Karena setiap orang berhak merasa aman, dihargai, dan diterima.

Stop Bullying, Start Caring! ❤️

#HMJ_AN_JAYA
#HidupMahasiswa
#HidupPoliteknik

---------------------------------------------------------------------------

Kahim : Rizqan Thayyiban
Wakahim : Ihsan Alim Nugraha

---------------------------------------------------------------------------

[DEPARTEMEN INFORMASI DAN KOMUNIKASI]`,
  },
  {
    id: 19,
    judul: "Tekinfo Hackathon 2026",
    kategori: "lomba",
    jurusan: "informatika",
    tanggal: "2026-12-19",
    // Pelaksanaan 2 hari (Sabtu–Minggu) → tanggal_akhir untuk tampilan rentang
    tanggal_akhir: "2026-12-20",
    // Poster tidak mencantumkan jam pelaksanaan → waktu dikosongkan (bukan karangan)
    waktu: "",
    lokasi: "Telkom AI Center Padang",
    penyelenggara: "HMJ Tekinfo (HMJ-Tekinfo) Politeknik Negeri Padang",
    // Caption menulis halo@hmjtekinfo.web.id (di poster terlihat halo@hmjtekinfo.com)
    kontak: "halo@hmjtekinfo.web.id",
    // Periode pendaftaran resmi: dibuka 12 Des 20.00 WIB — ditutup 18 Des 2026
    registrasi: "12 – 18 Desember 2026 (dibuka 12 Des pukul 20.00 WIB)",
    registrasi_berakhir: "2026-12-18",
    // Kuota total TIDAK dicantumkan — "20 tim tercepat" adalah slot gratis, bukan batas peserta
    badge: "20 Tim Tercepat",
    deskripsi:
      "Tekinfo Hackathon 2026 hadir mengusung tema \"Inovasi Kecerdasan Buatan untuk Meningkatkan Literasi dan Pelestarian Budaya Minangkabau\" — wadah bagi mahasiswa untuk berkolaborasi, berinovasi, dan menghasilkan karya bermanfaat berbasis Artificial Intelligence (AI). Pelaksanaan Sabtu–Minggu, 19–20 Desember 2026 di Telkom AI Center Padang. Pendaftaran 12–18 Desember 2026, gratis untuk 20 tim tercepat (10 game development & 10 non-game development). Khusus mahasiswa Jurusan Teknologi Informasi, 2–4 orang per tim, terbuka lintas kelas/prodi. Bentuk timmu, siapkan idemu, dan tunjukkan inovasimu!",
    persyaratan: [
      "Khusus mahasiswa Jurusan Teknologi Informasi",
      "2–4 orang per tim",
      "Terbuka lintas kelas/prodi",
      "1 kategori – 1 karya",
      "Pendaftaran 12 – 18 Desember 2026 (dibuka 12 Des pukul 20.00 WIB, ditutup 18 Des)",
      "Gratis pendaftaran untuk 20 tim tercepat (10 game development + 10 non-game development)",
      "Bawa laptop, colokan, dan internet pribadi (kendala di luar tanggung jawab panitia)",
    ],
    // Poster resmi acara (utama) + poster teaser "coming soon" sebelumnya
    poster: ["img/poster-tekinfo-hackathon-2.jpg", "img/poster-tekinfo-hackathon.jpg"],
    caption: `[🚀 TEKINFO HACKATHON 2026 IS COMING! 🤖🔥 ]

Saatnya tunjukkan kreativitas dan kemampuanmu dalam menciptakan inovasi berbasis Artificial Intelligence (AI)!

Dengan mengusung tema "Inovasi Kecerdasan Buatan untuk Meningkatkan Literasi dan Pelestarian Budaya Minangkabau", Tekinfo Hackathon 2026 hadir sebagai wadah bagi mahasiswa untuk berkolaborasi, berinovasi, dan menghasilkan karya yang bermanfaat.

📅 Pelaksanaan: 19–20 Desember 2026
📍 Lokasi: Telkom AI Center Padang
📝 Pendaftaran: 12–18 Desember 2026
💰 Gratis pendaftaran untuk 20 tim tercepat

✨ Ketentuan Peserta:

* Khusus mahasiswa Jurusan Teknologi Informasi.
* 2–4 orang per tim.
* Terbuka lintas kelas/prodi.

Jangan sampai ketinggalan kesempatan untuk menjadi bagian dari inovasi teknologi masa depan!

⚠️ Jangan lupa membawa laptop dan internet pribadi.

Bentuk timmu, siapkan idemu, dan tunjukkan inovasimu di TEKINFO HACKATHON 2026! 🔥
.
.
.
HMJ-Tekinfo! Loyalitas Tanpa Batas!

#hmjtekinfopnp
#HidupMahasiswa
#LoyalitasTanpaBatas

Follow us on:
📩Email : halo@hmjtekinfo.web.id
📷Instagram : @hmjtekinfopnp
🎦Tiktok : hmjtekinfopnp
—————————————————————————
Ketua Umum : Nurur Rizka Ayama Nawawi (@rizkaa_nawawi)
Ketua 1 : Zackri Kurnia Amri (@zckry.28)
—————————————————————————
Bidang Komunikasi dan Informasi (KOMINFO) HMJ-Tekinfo 2026/2027`,
  },
  {
    id: 20,
    judul: "Program Magister Terapan Otomasi dan AI",
    kategori: "pengumuman",
    jurusan: "elektro",
    // Poster "COMING SOON" — tanggal, lokasi, dan pendaftaran belum diumumkan
    coming_soon: true,
    waktu: "",
    lokasi: "",
    penyelenggara: "Jurusan Teknik Elektro, Politeknik Negeri Padang",
    // Poster hanya mencantumkan website resmi PNP (tanpa email/HP)
    kontak: "https://www.pnp.ac.id",
    badge: "Coming Soon",
    deskripsi:
      "Jurusan Teknik Elektro, Politeknik Negeri Padang bersiap menghadirkan Program Magister Terapan Otomasi dan AI sebagai bagian dari pengembangan pendidikan tinggi yang berorientasi pada teknologi dan kebutuhan industri masa depan. Masa depan industri membutuhkan inovasi, kreativitas, dan penguasaan teknologi. Program ini mencakup bidang keilmuan Sistem Otomasi Industri, Kecerdasan Artifisial (AI), Internet of Things (IoT), serta Smart Factory dan Sistem Cerdas. Informasi pendaftaran akan diumumkan melalui kanal resmi Politeknik Negeri Padang. Bersama Teknologi Menuju Industri Masa Depan.",
    // Tidak ada syarat teknis di poster → field persyaratan tidak diisi
    poster: ["img/poster-magister-otomasi.jpg"],
    caption: `🚀 COMING SOON!
🎓 PROGRAM MAGISTER TERAPAN OTOMASI DAN ARTIFICIAL INTELLIGENCE (AI)
Masa depan industri membutuhkan inovasi, kreativitas, dan penguasaan teknologi.
Jurusan Teknik Elektro, Politeknik Negeri Padang, bersiap menghadirkan Program Magister Terapan Otomasi dan AI sebagai bagian dari pengembangan pendidikan tinggi yang berorientasi pada teknologi dan kebutuhan industri masa depan.
Melalui bidang keilmuan:
⚙️ Sistem Otomasi Industri
🤖 Kecerdasan Artifisial (AI)
🌐 Internet of Things (IoT)
🏭 Smart Factory dan Sistem Cerdas
Mari bersiap menjadi bagian dari transformasi teknologi dan industri masa depan!
📢 Informasi pendaftaran akan diumumkan melalui kanal resmi Politeknik Negeri Padang.
Pantau terus informasi selanjutnya!
Bersama Teknologi Menuju Industri Masa Depan.
#PoliteknikNegeriPadang #PNP #TeknikElektro #MagisterTerapan #OtomasiIndustri ArtificialIntelligence InternetOfThings SmartFactory PendidikanTinggi ComingSoon`,
  },
  {
    id: 21,
    judul: "Penerapan Advance Technology: dengan Tema Remote Sensing",
    kategori: "kuliahumum",
    jurusan: "elektro",
    tanggal: "2026-11-27",
    waktu: "08.30 – 11.30 WIB",
    lokasi: "Gedung PKM PNP",
    penyelenggara: "Jurusan Teknik Elektro, Politeknik Negeri Padang",
    // Poster & pengumuman tidak mencantumkan kontak → field kontak tidak diisi
    badge: "Remote Sensing",
    // Satu narasumber sesuai poster (ejaan poster: "Rahmadya")
    pembicara: [
      { nama: "Dr. Eng. Ir. Budi Rahmadya, S.Kom., M.Eng.", jabatan: "Narasumber" },
    ],
    deskripsi:
      "Jurusan Teknik Elektro, Politeknik Negeri Padang mempersembahkan Kuliah Umum bertajuk “Penerapan Advance Technology: dengan Tema Remote Sensing”. Belajar langsung dari ahlinya: Dr. Eng. Ir. Budi Rahmadya, S.Kom., M.Eng. (Narasumber). Catat jadwalnya — Jumat, 27 November 2026, pukul 08.30–11.30 WIB, di Gedung PKM PNP. Mari perluas wawasan kita tentang teknologi masa depan: Kolaborasi • Inovasi • Masa Depan.",
    // Tidak ada info pendaftaran di poster/pengumuman → field registrasi tidak diisi
    poster: ["img/poster-kuliahumum-remotesensing.jpg"],
    caption: `Halo, Sivitas Akademika Politeknik Negeri Padang! 👋

Jurusan Teknik Elektro PNP mempersembahkan Kuliah Umum bertajuk “Penerapan Advance Technology: dengan Tema Remote Sensing”.

Kita akan belajar langsung dari ahlinya:
🎙️ Narasumber: Dr. Eng. Ir. Budi Rahmadiya, S.Kom., M.Eng.

Catat jadwalnya ya! 🗓️
📅 Hari/Tanggal: Jumat, 27 November 2026
⏰ Waktu: 08.30 – 11.30 WIB
📍 Lokasi: Gedung PKM PNP

Mari perluas wawasan kita tentang teknologi masa depan! 🚀
Kolaborasi • Inovasi • Masa Depan

#PoliteknikNegeriPadang #PNP #TeknikElektro #KuliahUmum #RemoteSensing AdvanceTechnology KampusMerdeka`,
  },
  {
    id: 22,
    judul: "Piston Cup 2026 — Turnamen Futsal Se Teknik Mesin PNP",
    kategori: "lomba",
    jurusan: "mesin",
    tanggal: "2026-12-12",
    tanggal_akhir: "2026-12-13",
    // Poster tidak menyebut jam pertandingan → field waktu dikosongkan
    waktu: "",
    lokasi: "Lapangan UKO PNP (12 Des) & Lapangan Futsal PIAI (13 Des)",
    penyelenggara: "Himpunan Mahasiswa Mesin (HIMA MESIN), Politeknik Negeri Padang",
    // Periode pendaftaran resmi dari pamflet: 5–10 Des 2026
    registrasi: "5 – 10 Desember 2026",
    registrasi_berakhir: "2026-12-10",
    // Contact person utama (Tio); Denora & email ada di deskripsi & caption
    kontak: "082285828940 (Tio)",
    badge: "350K/Team",
    deskripsi:
      "Turnamen Futsal Se Teknik Mesin PNP yang diselenggarakan Himpunan Mahasiswa Mesin (HIMA MESIN) Politeknik Negeri Padang. Pendaftaran 5–10 Desember 2026, Technical Meeting 11 Desember 2026, pertandingan 12–13 Desember 2026. Sabtu 12 Desember bertanding di Lapangan UKO PNP, Minggu 13 Desember di Lapangan Futsal PIAI. Insert 350K per team. Contact person: Tio 0822-8582-8940 dan Denora 0831-8466-3404, email pnphimamesin@gmail.com, TikTok hmmpnp_.",
    // Syarat peserta tidak tercantum di pamflet → field persyaratan tidak diisi
    poster: ["img/poster-piston-cup.jpg"],
    caption: `[PAMFLET PISTON CUP 2026]

“Himpunan Mahasiswa Mesin”
__________________________________________
#HidupMahasiswa
#HidupPoliteknik
#HidupRakyatIndonesia
#salamsolver
KitaBisaKarenaKitaBersama
KitaKuatKarenaKitaBersatu
JayaHimaMesin

Divisi Informasi dan Komunikasi (INFOKOM)
HIMPUNAN MAHASISWA MESIN 2026/2027
Follow us:
E-Mail: pnphimamesin@gmail.com
Tiktok: hmmpnp

__________________________________________
Ketua Himpunan: Ilham
Wakil: Muhammad Farlan Dhaifullah`,
  },
  {
    id: 23,
    judul: "SAWADEE makeKHA – Thai Beauty Class",
    kategori: "workshop",
    jurusan: "inggris",
    tanggal: "2027-01-09",
    waktu: "13.00 WIB – Selesai",
    lokasi: "Le Lucon Cafe",
    penyelenggara: "SAWADEE makeKHA",
    penyelenggara_domisili: "Padang, Sumatera Barat",
    // Hasil decode QR pendaftaran pada poster (link asli, bukan karangan)
    link_pendaftaran: "https://q.me-qr.com/d44c5sei",
    // Contact person utama (Intan); Fanny ada di deskripsi & caption
    kontak: "083194266948 (Intan)",
    badge: "Rp150K",
    // MUA sesuai poster
    pembicara: [
      { nama: "Tria Ayuning Tyas", jabatan: "MUA (@makeupby.tyass)" },
    ],
    deskripsi:
      "SAWADEE makeKHA – Thai Beauty Class: eksplorasi kecantikan dengan sentuhan pesona Thai Beauty yang elegan, fresh, dan memikat bersama MUA Tria Ayuning Tyas (@makeupby.tyass). What you will get: Make-up Hacks & Tutorial, voucher product senilai Rp35.000, lunch, E-Certificate, serta goodie bag untuk Best Makeup, Best Participants, dan Best Outfits. Sabtu, 9 Januari 2027 pukul 13.00 WIB – selesai di Le Lucon Cafe. Registration fee Rp150.000. Pendaftaran via QR code pada poster, link di profile, atau hubungi Intan 0831-9426-6948 / Fanny 0831-9305-0326. Supported by GLAMFIX, barenbliss, YOU, DAZZLE ME, lavojay, CAMPUSSTORE.",
    // Tidak ada periode pendaftaran di poster → field registrasi tidak diisi (pendaftaran terbuka)
    poster: ["img/poster-sawadee-thaibeauty.jpg", "img/qr-sawadee-pendaftaran.jpg"],
    caption: `🌸✨ READY TO GLOW WITH THAI BEAUTY? 🇹🇭💄

Penasaran ingin mencoba makeup dengan sentuhan pesona Thai Beauty yang elegan, fresh, dan memikat? Saatnya eksplorasi kecantikan dan kreativitasmu bersama SAWADEE makeKHA – Thai Beauty Class! 💗

Bersama MUA Tria Ayuning Tyas (@makeupby.tyass ), kamu akan mendapatkan pengalaman belajar makeup yang seru sekaligus menambah pengetahuan dan keterampilan dalam dunia kecantikan.

💄 WHAT YOU WILL GET?
✨ Make-up Hacks & Tutorial
🎟️ Voucher Product senilai Rp35.000
🍱 Lunch
📜 E-Certificate
🎁 Goodie Bag untuk Best Makeup, Best Participants & Best Outfits!

📌 EVENT DETAILS
📅 Hari/Tanggal: Sabtu, 9 Januari 2027
⏰ Waktu: 13.00 WIB – Selesai
📍 Lokasi: Le Lucon Cafe
💰 Registration Fee: Rp150.000

📲 HOW TO REGISTER?
Scan QR Code pendaftaran yang tertera pada poster, Link di profile atau hubungi contact person berikut:

☎️ Intan: 0831 9426 6948
☎️ Fanny: 0831 9305 0326

Jangan lewatkan kesempatan untuk belajar, berkreasi, dan menemukan sisi kecantikanmu dengan sentuhan Thai-inspired makeup! Ajak teman-temanmu dan jadikan pengalaman ini semakin menyenangkan. 💕

Let's glow, create, and celebrate beauty together! 🌷

See you at SAWADEE makeKHA! 💗

#SAWADEEmakeKHA #ThaiBeautyClass #ThaiMakeup #BeautyClass #EventdiPadang`,
  },
  {
    id: 24,
    judul: "Accounting Futsal Competition 2026",
    kategori: "lomba",
    jurusan: "akuntansi",
    tanggal: "2026-11-07",
    tanggal_akhir: "2026-11-08",
    // Poster tidak menyebut jam pertandingan → field waktu dikosongkan
    waktu: "",
    lokasi: "Lapangan Universitas Andalas",
    penyelenggara: "Departemen Hubungan Masyarakat–Informasi Komunikasi (HUMIKOM) HMJ Akuntansi PNP 2026/2027",
    // Tidak ada periode pendaftaran di poster → field registrasi tidak diisi
    // Nomor HP tanpa tanda hubung supaya terdeteksi sebagai tautan tel
    kontak: "083168559387 (Andika Saputra)",
    badge: "Total Prize",
    deskripsi:
      "Accounting Futsal Competition 2026 — “Assets in Motion, Teamwork in Action”. Diselenggarakan Departemen Hubungan Masyarakat–Informasi Komunikasi (HUMIKOM) HMJ Akuntansi PNP 2026/2027. Pertandingan 7–8 November 2026 di Lapangan Universitas Andalas, Technical Meeting 5 November 2026. Insert: Putra 350K/team dan Putri 250K/team — pembayaran insert diwajibkan baik bermain ataupun tidak. Total prize: uang tunai + piagam + trophy untuk juara 1–3 putra & putri, serta Top Score, Best Player, dan Best Goalkeeper (uang tunai + trophy). Contact person: Andika Saputra 0831-6855-9387 dan Ririn Wiriani 0822-8420-0486, email hmjakuntansipnp@gmail.com. Didukung BEM KM PNP dan Politeknik Negeri Padang.",
    // Tidak ada syarat peserta di poster → field persyaratan tidak diisi
    poster: ["img/poster-accounting-futsal.jpg"],
    caption: `[ACCOUNTING FUTSAL COMPETITION 2026]
.
.
📆 07-08 November 2026
===========================================
============================================
#HidupMahasiswa
#HidupPoliteknik
#HidupRakyatIndonesia
#Salambalance
Departmen Hubungan masyarakat-informasi komunikasi (HUMIKOM)
HMJ AKUNTANSI PNP 2026/2027
Follow us:
📧 hmjakuntansipnp@gmail.com
🆔 Tw: hmjakpnp
🏠 Fb: Hima Akuntansi Pnp
🏠 Yt: Hima Akuntansi PNP
🏠 Tt: hmjakpnp.official

Suported :
@bemkmpnp
@politekniknegeripadang_pnp
============================================
============================================
Ketua: Ovaldo Riski Oktariyuda
Wakil: Ibnu Abdis Salam`,
  },
  {
    id: 25,
    judul: "Cybertech AI Hackathon 2026",
    kategori: "lomba",
    jurusan: "sipil",
    tanggal: "2026-11-14",
    tanggal_akhir: "2026-11-15",
    // Poster tidak menyebut jam → field waktu dikosongkan
    waktu: "",
    lokasi: "Telkom AI Center Padang",
    penyelenggara: "UKM Cybertech PNP bersama Telkom AI Center",
    // Periode pendaftaran resmi dari poster: 12 Okt – 12 Nov 2026
    registrasi: "12 Oktober – 12 November 2026",
    registrasi_berakhir: "2026-11-12",
    // Link pendaftaran resmi dari caption (linktree)
    link_pendaftaran: "https://linktr.ee/HackathonCybertech",
    // Nomor HP tanpa spasi/tanda hubung supaya terdeteksi sebagai tautan tel
    kontak: "+62895337252897 (Rofiq)",
    badge: "Free Registration",
    deskripsi:
      "Cybertech AI Hackathon 2026 dengan tema “AI for Real-World Impact” — wadah bagi mahasiswa dan masyarakat untuk berkolaborasi, berinovasi, dan menciptakan solusi berbasis Artificial Intelligence (AI) yang berdampak bagi dunia nyata. Pilih track inovasimu: AI for Business & Digital Innovation, AI for Human Potential, AI for Access and Digital Life. Tim terdiri dari 3–5 orang (mahasiswa & umum). Pendaftaran 12 Oktober – 12 November 2026, pelaksanaan 14–15 November 2026 di Telkom AI Center Padang. Free registration — total hadiah jutaan rupiah + sertifikat. Link pendaftaran: linktr.ee/HackathonCybertech. Contact person: Rofiq +62 895-3372-52897 dan Dhannisya +62 896-5301-9771, Instagram @cybertech_pnp & @hackathon_cybertech, email cybertechpnpofficial@gmail.com.",
    // Syarat peserta selain komposisi tim tidak disebut → field persyaratan tidak diisi
    poster: ["img/poster-cybertech-ai-hackathon.jpg"],
    caption: `🚀🔥 CYBERTECH AI HACKATHON 2026 IS HERE! 🔥🚀

Saatnya ubah ide menjadi inovasi nyata! 💡🤖

UKM Cybertech PNP bersama Telkom AI Center menghadirkan Cybertech AI Hackathon
2026 dengan tema “AI for Real-World Impact” — wadah bagi mahasiswa dan masyarakat
untuk berkolaborasi, berinovasi, dan menciptakan solusi berbasis Artificial Intelligence (AI)
yang berdampak bagi dunia nyata! 🌍✨

Pilih track inovasimu!
🔹 AI for Business & Digital Innovation
🔹 AI for Human Potential
🔹 AI for Access and Digital Life

👥 Team Size: 3–5 orang (Mahasiswa & Umum)
📅 Pendaftaran: 12 Oktober – 12 November 2026
🗓️ Pelaksanaan: 14–15 November 2026
📍 Lokasi: Telkom AI Center Padang

🏆 Total hadiah jutaan rupiah + sertifikat! 🎁

🔗 Link Pendaftaran:
https://linktr.ee/HackathonCybertech (Bio ig @hackathon_cybertech)

📞 Contact Person:
📱 Rofiq: +62 895-3372-52897
📱 Dhannisya: +62 896-5301-9771
📱 Instagram: @cybertech_pnp & @hackathon_cybertech

“Cybertech — Technology Can Unite Anything!”`,
  },
];

/* Akun demo sudah dihapus — pengguna hanya bisa masuk lewat akun yang didaftarkan sendiri. */
