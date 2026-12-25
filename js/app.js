/* ============================================================
   EventKampus PNP — JAVASCRIPT BERSAMA (app.js)
   Fungsi: navbar/footer dinamis, kartu event, auth localStorage
   ------------------------------------------------------------
   Semua halaman memuat file ini SETELAH data.js
   ============================================================ */

/* ---------- IKON SVG RINGKAS ---------- */
const I = {
  calendar: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  pin:      '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  users:    '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  cap:      '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
  search:   '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  clock:    '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  check:    '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow:    '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
  phone:    '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
  building: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>',
  menu:     '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  arrowLeft:'<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m19 12H5M12 19l-7-7 7-7"/></svg>',
  close:    '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
};

/* ---------- HELPER DATA ---------- */
const namaJurusan = (id) =>
  id === "umum" ? "Semua Jurusan" : (JURUSAN.find((j) => j.id === id) || {}).nama || id;

const ikonJurusan = (id) =>
  id === "umum" ? "🎓" : (JURUSAN.find((j) => j.id === id) || {}).icon || "🎓";

/** Ubah "2026-10-22" menjadi "22 Okt 2026" — event tanpa tanggal (coming soon) → "Coming Soon" */
function tglPendek(iso) {
  if (!iso) return "Coming Soon";
  const b = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  const d = new Date(iso + "T00:00:00");
  return isNaN(d) ? iso : `${d.getDate()} ${b[d.getMonth()]} ${d.getFullYear()}`;
}

/** Ubah "2026-10-22" menjadi "Rabu, 22 Oktober 2026" — event tanpa tanggal (coming soon) → "Segera diumumkan" */
function tglPanjang(iso) {
  if (!iso) return "Segera diumumkan";
  const b = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const h = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  const d = new Date(iso + "T00:00:00");
  return isNaN(d) ? iso : `${h[d.getDay()]}, ${d.getDate()} ${b[d.getMonth()]} ${d.getFullYear()}`;
}

/** Pengurutan tanggal aman: event tanpa tanggal (coming soon) selalu di urutan paling akhir */
function bandingTanggal(a, b) {
  return (a.tanggal || "9999-12-31").localeCompare(b.tanggal || "9999-12-31");
}

/** Tampilan tanggal di kartu: "19 Des 2026" — atau rentang 2 hari "19 Des 2026 – 20 Des 2026" */
function tglKartu(e) {
  if (e.coming_soon || !e.tanggal) return "Coming Soon";
  return e.tanggal_akhir ? `${tglPendek(e.tanggal)} – ${tglPendek(e.tanggal_akhir)}` : tglPendek(e.tanggal);
}

/** True bila periode pendaftaran (`registrasi_berakhir`, format ISO) sudah lewat hari ini */
function pendaftaranDitutup(e) {
  return !!e.registrasi_berakhir && new Date(e.registrasi_berakhir + "T23:59:59") < new Date();
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

/* ---------- AUTH SEDERHANA (localStorage) ---------- */
const Auth = {
  user() { try { return JSON.parse(localStorage.getItem("ek_user")); } catch { return null; } },
  login(u) { localStorage.setItem("ek_user", JSON.stringify(u)); },
  logout() { localStorage.removeItem("ek_user"); },
  daftarDiikuti() { try { return JSON.parse(localStorage.getItem("ek_diikuti")) || []; } catch { return []; } },
  ikuti(id) { const l = Auth.daftarDiikuti(); if (!l.includes(id)) { l.push(id); localStorage.setItem("ek_diikuti", JSON.stringify(l)); } },
  batal(id) { localStorage.setItem("ek_diikuti", JSON.stringify(Auth.daftarDiikuti().filter((x) => x !== id))); },
  sudahIkut(id) { return Auth.daftarDiikuti().includes(id); },

  /* ---- Pendaftaran berformulir (data terisi pengguna) ---- */
  // Struktur: { idEvent, nama, tim, asal, hp, email, anggota, catatan, waktu }
  semuaPendaftaran() { try { return JSON.parse(localStorage.getItem("ek_pendaftaran")) || []; } catch { return []; } },
  pendaftaran(idEvent) { return Auth.semuaPendaftaran().find((p) => Number(p.idEvent) === Number(idEvent)) || null; },
  sudahIsiForm(idEvent) { return !!Auth.pendaftaran(idEvent); },
  isiPendaftaran(data) {
    const semua = Auth.semuaPendaftaran().filter((p) => Number(p.idEvent) !== Number(data.idEvent));
    semua.push({ ...data, waktu: new Date().toISOString() });
    localStorage.setItem("ek_pendaftaran", JSON.stringify(semua));
    Auth.ikuti(Number(data.idEvent));   // ikut sekaligus tercatat di "Event Diikuti"
  },
  batalPendaftaran(idEvent) {
    localStorage.setItem("ek_pendaftaran",
      JSON.stringify(Auth.semuaPendaftaran().filter((p) => Number(p.idEvent) !== Number(idEvent))));
    Auth.batal(Number(idEvent));
  },
};

/* ---------- NAVBAR + FOOTER DINAMIS ---------- */
function renderNavbar() {
  const host = document.getElementById("navbar");
  if (!host) return;
  const hal = location.pathname.split("/").pop() || "index.html";
  const u = Auth.user();
  const aktif = (p) => (hal === p ? "text-navy-800 font-semibold" : "text-slate-600 hover:text-navy-800");

  host.innerHTML = `
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4">

        <!-- Tombol panah kembali ke Beranda (sembunyi otomatis di halaman Beranda) -->
        ${hal !== "index.html" ? `
        <a href="index.html" aria-label="Kembali ke Beranda"
           class="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-300 text-slate-600 transition hover:border-navy-400 hover:bg-navy-50 hover:text-navy-800">
          ${I.arrowLeft}
        </a>` : ""}

        <!-- Logo -->
        <a href="index.html" class="flex items-center gap-2.5 shrink-0">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-violet-600 text-white">
            ${I.calendar}
          </span>
          <span class="font-display font-extrabold text-lg text-navy-900">Event<span class="text-golden-500">Kampus</span></span>
        </a>

        <!-- Menu desktop: Beranda | Lomba | Seminar | Kegiatan Jurusan -->
        <nav class="hidden lg:flex items-center gap-6 text-sm">
          <a href="index.html" class="${aktif("index.html")}">Beranda</a>
          <a href="lomba.html" class="${aktif("lomba.html")}">Lomba</a>
          <a href="seminar.html" class="${aktif("seminar.html")}">Seminar</a>
          <a href="jurusan.html" class="${aktif("jurusan.html")}">Kegiatan Jurusan</a>
        </nav>

        <!-- Aksi kanan -->
        <div class="flex items-center gap-2">
          ${u ? `
            <a href="dashboard.html" class="hidden sm:flex items-center gap-2 rounded-xl bg-navy-800 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-900 transition">
              <span class="grid h-6 w-6 place-items-center rounded-full bg-golden-500 text-[11px] font-bold text-navy-900">${esc(u.nama[0])}</span>
              Dashboard
            </a>
            <button onclick="Auth.logout();location.href='index.html'" class="hidden sm:inline-flex rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-600 hover:border-rose-300 hover:text-rose-600 transition">Keluar</button>
          ` : `
            <a href="login.html" class="hidden sm:inline-flex rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-navy-400 hover:text-navy-800 transition">Masuk</a>
            <a href="register.html" class="rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 px-4 py-2 text-sm font-semibold text-navy-950 hover:from-orange-500 hover:to-amber-500 transition shadow-sm">Daftar</a>
          `}
          <button id="btnMenu" class="lg:hidden grid h-10 w-10 place-items-center rounded-xl border border-slate-300 text-slate-700">${I.menu}</button>
        </div>
      </div>
    </div>

    <!-- Menu mobile: sama persis dengan menu desktop -->
    <div id="menuMobile" class="hidden lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 text-sm">
      <a href="index.html" class="block rounded-lg px-3 py-2.5 hover:bg-slate-100">Beranda</a>
      <a href="lomba.html" class="block rounded-lg px-3 py-2.5 hover:bg-slate-100">Lomba</a>
      <a href="seminar.html" class="block rounded-lg px-3 py-2.5 hover:bg-slate-100">Seminar</a>
      <a href="jurusan.html" class="block rounded-lg px-3 py-2.5 hover:bg-slate-100">Kegiatan Jurusan</a>
      <div class="pt-2 border-t border-slate-200 flex gap-2">
        ${u
          ? `<a href="dashboard.html" class="flex-1 rounded-xl bg-navy-800 px-4 py-2.5 text-center font-semibold text-white">Dashboard</a>
             <button onclick="Auth.logout();location.href='index.html'" class="rounded-xl border border-slate-300 px-4 py-2.5 text-slate-600">Keluar</button>`
          : `<a href="login.html" class="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-center font-medium text-slate-700">Masuk</a>
             <a href="register.html" class="flex-1 rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 px-4 py-2.5 text-center font-semibold text-navy-950">Daftar</a>`}
      </div>
    </div>
  </header>`;

  const m = document.getElementById("menuMobile");
  document.getElementById("btnMenu").addEventListener("click", () => m.classList.toggle("hidden"));
}

function renderFooter() {
  const host = document.getElementById("footer");
  if (!host) return;
  host.innerHTML = `
  <footer class="bg-navy-950 text-slate-300">
    <div class="h-1.5 bg-[linear-gradient(90deg,#f43f5e,#f59e0b,#10b981,#0ea5e9,#8b5cf6)]"></div>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid gap-10 md:grid-cols-4">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5">
            <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-navy-950">${I.calendar}</span>
            <span class="font-display font-extrabold text-lg text-white">Event<span class="text-golden-500">Kampus</span></span>
          </div>
          <p class="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Pusat informasi seluruh kegiatan Politeknik Negeri Padang — seminar, workshop, lomba, webinar,
            dan organisasi — dalam satu tempat. Berhenti kelewatan info dari WhatsApp dan Instagram.
          </p>
        </div>
        <div>
          <h4 class="font-display font-semibold text-white">Navigasi</h4>
          <ul class="mt-3 space-y-2 text-sm">
            <li><a href="index.html" class="hover:text-golden-400">Beranda</a></li>
            <li><a href="lomba.html" class="hover:text-golden-400">Lomba</a></li>
            <li><a href="seminar.html" class="hover:text-golden-400">Seminar</a></li>
            <li><a href="jurusan.html" class="hover:text-golden-400">Kegiatan Jurusan</a></li>
            <li><a href="dashboard.html" class="hover:text-golden-400">Dashboard</a></li>
            <li><a href="login.html" class="hover:text-golden-400">Masuk</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-display font-semibold text-white">Kontak</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-400">
            <li>Kampus PNP, Padang,</li>
            <li>Sumatera Barat</li>
            <li>
              <a href="mailto:eventKampus@pnp.ac.id" class="transition hover:text-golden-400">eventKampus@pnp.ac.id</a>
            </li>
            <li>
              <a href="tel:083878949096" class="transition hover:text-golden-400">0838-7894-9096</a>
            </li>
          </ul>
        </div>
      </div>
      <div class="mt-10 border-t border-navy-800 pt-6 text-center text-xs text-slate-500">
        © ${new Date().getFullYear()} EventKampus — Politeknik Negeri Padang · Dibuat untuk mahasiswa PNP 💙
      </div>
    </div>
  </footer>`;
}

/* ---------- KOMPONEN KARTU EVENT ---------- */
function kartuEvent(e, extraClass = "") {
  const k = KATEGORI[e.kategori] || KATEGORI.seminar;
  // Kuota bersifat OPSIONAL — event tanpa kuota (mis. lomba nasional via Google Form)
  // tidak memunculkan angka "sisa slot" yang tidak pasti.
  const adaKuota = typeof e.kuota === "number";
  const sisa = adaKuota ? Math.max(0, e.kuota - (e.terdaftar || 0)) : null;
  const penuh = sisa === 0;
  // Periode pendaftaran sudah lewat? (mis. Tekinfo Hackathon — ditutup 18 Des 2026)
  const ditutup = pendaftaranDitutup(e);
  // Event dengan poster (mis. PMCC) memakai poster sebagai cover agar tidak polos
  const cover = e.poster && e.poster[0];

  return `
  <article class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${extraClass}">

    <!-- Pita warna kategori di tepi atas kartu (biar tiap kartu ikut berwarna) -->
    <div class="h-1.5 w-full bg-gradient-to-r ${k.grad}"></div>

    <!-- Thumbnail: cover poster di atas gradient kategori (gradient tetap tampil jika cover belum ada) -->
    <div class="relative h-40 overflow-hidden bg-gradient-to-br ${k.grad}">
      ${cover ? `
        <img src="${cover}" alt="Cover ${esc(e.judul)}" loading="lazy"
             class="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
             onerror="this.remove()">
        <div class="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-transparent"></div>
      ` : `
        <div class="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10"></div>
        <div class="absolute -bottom-8 -left-4 h-20 w-20 rounded-full bg-white/10"></div>
      `}
      <div class="relative flex h-full flex-col justify-between p-4">
        <div class="flex items-start justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy-900 shadow-sm">
            ${k.icon} ${k.label}
          </span>
          ${e.badge ? `<span class="rounded-full bg-navy-950/70 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">${esc(e.badge)}</span>` : ""}
        </div>
        ${cover ? "" : `<span class="text-4xl drop-shadow">${ikonJurusan(e.jurusan)}</span>`}
      </div>
    </div>

    <!-- Isi kartu -->
    <div class="flex flex-1 flex-col p-5">
      <h3 class="font-display font-bold leading-snug text-navy-900 group-hover:text-navy-600 line-clamp-2">
        <a href="event-detail.html?id=${e.id}">${esc(e.judul)}</a>
      </h3>

      <div class="mt-3 space-y-1.5 text-sm text-slate-600">
        <div class="flex items-center gap-2">${I.calendar}<span>${tglKartu(e)}</span></div>
        ${e.lokasi ? `<div class="flex items-center gap-2">${I.pin}<span class="line-clamp-1">${esc(e.lokasi)}</span></div>` : ""}
        <div class="flex items-center gap-2">${I.cap}<span class="line-clamp-1">${namaJurusan(e.jurusan)}</span></div>
      </div>

      <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span class="text-xs font-medium ${e.coming_soon || ditutup ? "text-slate-500" : penuh ? "text-rose-600" : adaKuota ? "text-slate-500" : "text-emerald-600"}">
          ${e.coming_soon ? "⏳ Pendaftaran belum dibuka" : ditutup ? "🔒 Pendaftaran ditutup" : penuh ? "Kuota penuh" : adaKuota ? `Sisa ${sisa} slot` : "Pendaftaran terbuka"}
        </span>
        <a href="event-detail.html?id=${e.id}"
           class="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-900">
          Lihat Detail ${I.arrow}
        </a>
      </div>
    </div>
  </article>`;
}

/* ---------- TOAST ---------- */
function toast(pesan, tipe = "info") {
  const warna = { info: "bg-navy-900", sukses: "bg-emerald-600", error: "bg-rose-600" }[tipe] || "bg-navy-900";
  const el = document.createElement("div");
  el.className = `fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 translate-y-24 rounded-xl ${warna} px-5 py-3 text-sm font-medium text-white shadow-2xl transition-transform duration-300`;
  el.textContent = pesan;
  document.body.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => (el.style.transform = "translate(-50%,0)")));
  setTimeout(() => {
    el.style.transform = "translate(-50%,6rem)";
    setTimeout(() => el.remove(), 350);
  }, 2600);
}

/* ---------- INIT BERSAMA ---------- */
renderNavbar();
renderFooter();
