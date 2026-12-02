/* FKKMI DIY — app.js
   Semua logika tampilan. Isi website ada di folder /data. Tiap halaman HTML hanya
   menandai dirinya lewat <body data-page="..."> dan app.js yang menggambar isinya. */

const ROOT = document.body.dataset.root || "";
const PAGE = document.body.dataset.page;

/* ---------- Helper ---------- */
const $ = (s, el = document) => el.querySelector(s);
const param = k => new URLSearchParams(location.search).get(k);
const link = p => ROOT + p;
const find = (arr, slug) => arr.find(x => x.slug === slug);
const rp = n => "Rp " + n.toLocaleString("id-ID");
const tgl = d => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
const byDate = (a, b) => b.tanggal.localeCompare(a.tanggal);
const view = html => { $("#view").innerHTML = html; };
const namaKopma = s => (find(KOPMA, s) || {}).nama || "";
const wa = (no, teks) => `https://wa.me/${no}?text=${encodeURIComponent(teks)}`;

/* ---------- Potongan tampilan (komponen) ---------- */
const badge = t => `<span class="bd b-${t.toLowerCase()}">${t}</span>`;
const box = (judul, isi, more) =>
  `<section class="box"><h3>${judul}${more ? `<a href="${link(more)}">lihat semua »</a>` : ""}</h3>${isi}</section>`;
const baris = b =>
  `<a class="row" href="${link("pages/berita.html?slug=" + b.slug)}"><div>${badge(b.tag)}<b>${b.judul}</b></div><small>${tgl(b.tanggal)}</small></a>`;
const kartuProduk = p =>
  `<a class="card" href="${link("pages/produk.html?slug=" + p.slug)}"><div class="ph">${p.emoji}</div><div class="cb"><small>${p.kat} · ${namaKopma(p.kopma)}</small><b>${p.nama}</b><span class="hrg">${rp(p.harga)}</span></div></a>`;
const kartuKopma = k =>
  `<a class="card kop" href="${link("pages/kopma.html?slug=" + k.slug)}"><small>${k.kab}</small><b>${k.nama}</b><p>${k.deskripsi}</p></a>`;

function chips(el, opsi, aktif, cb) {
  el.innerHTML = opsi.map(o => `<button class="chip${o === aktif ? " on" : ""}">${o}</button>`).join("");
  el.onclick = e => {
    const b = e.target.closest(".chip"); if (!b) return;
    el.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
    cb(b.textContent);
  };
}

/* ---------- Peta (Leaflet) ---------- */
function peta(el, daftar, mini) {
  if (!window.L) { el.innerHTML = '<p class="empty">Peta butuh koneksi internet.</p>'; return null; }
  const m = L.map(el, { zoomControl: !mini, dragging: !mini, scrollWheelZoom: false, attributionControl: !mini }).setView([-7.8, 110.4], mini ? 9 : 10);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(m);
  const grup = L.layerGroup().addTo(m), tanda = {};
  const gambar = l => {
    grup.clearLayers();
    l.forEach(k => {
      tanda[k.slug] = L.marker([k.lat, k.lng]).addTo(grup)
        .bindPopup(`<b>${k.nama}</b><br>${k.kab}<br><a href="${link("pages/kopma.html?slug=" + k.slug)}">Lihat profil »</a>`);
    });
  };
  gambar(daftar);
  return { m, gambar, tanda };
}

/* ---------- Header, footer, tema, pencarian ---------- */
function menuHTML(items, atas) {
  return `<ul>${items.map(m => `<li${m.items ? ' class="has"' : ""}><a href="${m.href ? link(m.href) : "#"}">${m.t}${m.items ? " <i>▾</i>" : ""}</a>${m.items ? menuHTML(m.items) : ""}</li>`).join("")}</ul>`;
}

function pasangKerangka() {
  $("#hdr").innerHTML = `<div class="nav">
    <a class="logo" href="${link("index.html")}"><span class="mark">F</span><span>${SITE.nama}<small>Forum Komunikasi Koperasi Mahasiswa Indonesia · DIY</small></span></a>
    <nav class="menu" id="menu">${menuHTML(MENU)}</nav>
    <button class="ib" id="sbtn" title="Cari">🔍</button><button class="ib" id="tbtn" title="Tema">◐</button><button class="ib burger" id="bbtn" title="Menu">☰</button></div>`;
  $("#ftr").innerHTML = `<b>${SITE.nama}</b> · ${SITE.alamat} · ${SITE.email} · WA ${SITE.wa}<br>© ${new Date().getFullYear()} Forum Komunikasi Koperasi Mahasiswa Indonesia DIY`;

  // menu HP: ketuk induk = buka submenu dulu
  $("#bbtn").onclick = () => $("#menu").classList.toggle("show");
  $("#menu").addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a) return;
    const li = a.parentElement;
    if (innerWidth <= 900 && li.classList.contains("has") && !li.classList.contains("open")) { e.preventDefault(); li.classList.add("open"); }
    else if (a.getAttribute("href") === "#") e.preventDefault();
  });

  // tema gelap/terang
  const root = document.documentElement;
  try { const t = localStorage.getItem("tema"); if (t) root.dataset.theme = t; } catch (e) {}
  $("#tbtn").onclick = () => {
    const gelap = (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    root.dataset.theme = gelap ? "light" : "dark";
    try { localStorage.setItem("tema", root.dataset.theme); } catch (e) {}
  };

  // pencarian global
  const INDEX = [
    ...KOPMA.map(k => ({ j: k.nama, t: "Kopma", u: "pages/kopma.html?slug=" + k.slug, s: k.kab })),
    ...PRODUK.map(p => ({ j: p.nama, t: "Produk", u: "pages/produk.html?slug=" + p.slug, s: rp(p.harga) })),
    ...BERITA.map(b => ({ j: b.judul, t: b.tag, u: "pages/berita.html?slug=" + b.slug, s: tgl(b.tanggal) }))
  ];
  const ov = document.createElement("div");
  ov.id = "ov"; ov.hidden = true;
  ov.innerHTML = `<div class="sbox"><input id="gq" placeholder="Cari Kopma, produk, berita…" autocomplete="off"><div id="gr"></div></div>`;
  document.body.append(ov);
  $("#sbtn").onclick = () => { ov.hidden = false; $("#gq").focus(); };
  ov.onclick = e => { if (e.target === ov) ov.hidden = true; };
  addEventListener("keydown", e => { if (e.key === "Escape") ov.hidden = true; });
  $("#gq").oninput = e => {
    const kata = e.target.value.toLowerCase();
    $("#gr").innerHTML = !kata ? "" : (INDEX.filter(i => i.j.toLowerCase().includes(kata)).slice(0, 8)
      .map(i => `<a href="${link(i.u)}"><span>${badge(i.t)} ${i.j}</span><small>${i.s}</small></a>`).join("") || '<p class="empty">Tidak ditemukan.</p>');
  };
}

/* ---------- Halaman: Beranda ---------- */
function home() {
  const agenda = BERITA.filter(b => b.tag === "Agenda").sort(byDate);
  const penting = BERITA.filter(b => b.tag === "Penting").sort(byDate);
  const berita = BERITA.filter(b => !["Agenda", "Penting"].includes(b.tag)).sort(byDate);
  const pintas = [["🛒", "Pesan Produk", "pages/produk.html"], ["📍", "Cari Kopma", "pages/kopma.html"], ["📄", "Unduh Pedoman", "pages/halaman.html?slug=pedoman"], ["💬", "Hubungi Admin", "pages/halaman.html?slug=kontak"]];
  view(`
  <div class="banner"><div><h1>Satu Peta, Satu Ekosistem, <em>Satu Gerakan.</em></h1><p>Menghubungkan dan memperkuat seluruh Koperasi Mahasiswa di Daerah Istimewa Yogyakarta.</p></div><a class="btn" href="${link("pages/peta.html")}">Jelajahi Peta Kopma →</a></div>
  <div class="grid3">
    <aside>
      ${box("Kontak & Info", `<div><b>WA ${SITE.wa}</b><br><small>${SITE.email}</small><br><small>${SITE.jam}</small></div>`)}
      ${box("Pintasan", pintas.map(p => `<a class="row" href="${link(p[2])}"><b>${p[0]} ${p[1]}</b></a>`).join(""))}
      ${box("Highlight", `<div><b>Daftarkan Kopma-mu</b><p><small>Masuk direktori FKKMI DIY.</small></p><a class="link" href="${link("pages/halaman.html?slug=pendaftaran")}">Daftar »</a></div>`)}
    </aside>
    <section>
      ${box("Agenda Terdekat", agenda.map(baris).join("") || '<p class="empty">Belum ada agenda.</p>', "pages/berita.html?tag=Agenda")}
      ${box("Pengumuman", penting.map(baris).join("") || '<p class="empty">Belum ada pengumuman.</p>', "pages/berita.html?tag=Penting")}
      ${box("Produk Terbaru", `<div class="grid sm">${PRODUK.slice(0, 4).map(kartuProduk).join("")}</div>`, "pages/produk.html")}
      ${box("Berita Terbaru", berita.slice(0, 4).map(baris).join(""), "pages/berita.html")}
    </section>
    <aside>
      ${box("Statistik", `<div class="stat"><div><b>${KOPMA.length}</b><small>Kopma</small></div><div><b>${PRODUK.length}</b><small>Produk</small></div><div><b>${KAB.length}</b><small>Kab/Kota</small></div><div><b>${BERITA.length}</b><small>Artikel</small></div></div>`)}
      ${box("Peta Mini", '<div id="mini" class="map"></div>', "pages/peta.html")}
    </aside>
  </div>`);
  peta($("#mini"), KOPMA, true);
}

/* ---------- Halaman: Peta ---------- */
function petaPage() {
  view(`<h1>Peta Interaktif Kopma</h1><div id="ch"></div><div class="split"><div id="pm" class="map"></div><div id="pl" class="box list"></div></div>`);
  const pt = peta($("#pm"), KOPMA, false);
  const daftar = l => {
    $("#pl").innerHTML = l.map(k => `<a class="row" href="#" data-s="${k.slug}"><div><b>${k.nama}</b><small>${k.kab}</small></div></a>`).join("") || '<p class="empty">Tidak ada Kopma.</p>';
  };
  const pilih = f => { const l = f === "Semua" ? KOPMA : KOPMA.filter(k => k.kab === f); daftar(l); if (pt) pt.gambar(l); };
  chips($("#ch"), ["Semua", ...KAB], "Semua", pilih);
  $("#pl").onclick = e => {
    const a = e.target.closest("[data-s]"); if (!a) return; e.preventDefault();
    const k = find(KOPMA, a.dataset.s);
    if (pt && pt.tanda[k.slug]) { pt.m.flyTo([k.lat, k.lng], 15); pt.tanda[k.slug].openPopup(); }
  };
  pilih("Semua");
}

/* ---------- Halaman: Direktori Kopma ---------- */
function kopmaPage() {
  const k = find(KOPMA, param("slug"));
  if (k) return kopmaDetail(k);
  view(`<h1>Direktori Kopma</h1><div class="bar"><div id="ch"></div><input id="q" placeholder="Cari Kopma / kampus…"></div><div id="ls" class="grid"></div>`);
  let f = param("kab") || "Semua";
  const gambar = () => {
    const kata = $("#q").value.toLowerCase();
    const l = KOPMA.filter(x => (f === "Semua" || x.kab === f) && (x.nama + x.kampus).toLowerCase().includes(kata));
    $("#ls").innerHTML = l.map(kartuKopma).join("") || '<p class="empty">Tidak ada hasil.</p>';
  };
  chips($("#ch"), ["Semua", ...KAB], f, v => { f = v; gambar(); });
  $("#q").oninput = gambar; gambar();
}

function kopmaDetail(k) {
  const prod = PRODUK.filter(p => p.kopma === k.slug), ber = BERITA.filter(b => b.kopma === k.slug).sort(byDate);
  view(`<h1>${k.nama}</h1><p><small>${k.kampus} · ${k.kab}</small></p><p>${k.deskripsi}</p>
    <p><a class="btn wa" href="${wa(k.wa, "Halo " + k.nama + ", saya dari website FKKMI DIY.")}">Hubungi via WhatsApp</a></p>
    ${box("Produk " + k.nama, prod.length ? `<div class="grid sm">${prod.map(kartuProduk).join("")}</div>` : '<p class="empty">Belum ada produk.</p>')}
    ${box("Berita " + k.nama, ber.map(baris).join("") || '<p class="empty">Belum ada berita.</p>')}
    <a class="link" href="${link("pages/kopma.html")}">« Kembali ke direktori</a>`);
}

/* ---------- Halaman: Produk ---------- */
function produkPage() {
  const p = find(PRODUK, param("slug"));
  if (p) return produkDetail(p);
  view(`<h1>Produk Kopma</h1><div class="bar"><div id="ch"></div><input id="q" placeholder="Cari produk…"></div><div id="ls" class="grid"></div>`);
  let f = param("kat") || "Semua";
  const gambar = () => {
    const kata = $("#q").value.toLowerCase();
    const l = PRODUK.filter(x => (f === "Semua" || x.kat === f) && x.nama.toLowerCase().includes(kata));
    $("#ls").innerHTML = l.map(kartuProduk).join("") || '<p class="empty">Tidak ada hasil.</p>';
  };
  chips($("#ch"), ["Semua", ...KAT], f, v => { f = v; gambar(); });
  $("#q").oninput = gambar; gambar();
}

function produkDetail(p) {
  const k = find(KOPMA, p.kopma) || { nama: "", wa: SITE.wa };
  const pilihan = (nama, arr) => arr ? `<div class="lbl">${nama}</div><div class="opts" data-g="${nama}">${arr.map((o, i) => `<button class="chip${i ? "" : " on"}">${o}</button>`).join("")}</div>` : "";
  view(`<div class="detail"><div class="ph">${p.emoji}</div><div>
    <small>${p.kat}</small><h1 style="margin-top:4px">${p.nama}</h1><div class="hrg" style="font-size:26px">${rp(p.harga)}</div>
    <p>${p.deskripsi}</p>
    <p><small>Dijual oleh</small> <a class="link" href="${link("pages/kopma.html?slug=" + p.kopma)}">${k.nama}</a></p>
    ${pilihan("Ukuran", p.ukuran)}${pilihan("Warna", p.warna)}
    <div class="lbl">Jumlah</div><input id="jml" class="qty" type="number" min="1" value="1">
    <p><a id="pesan" class="btn wa" href="#">Pesan via WhatsApp</a></p>
    <a class="link" href="${link("pages/produk.html")}">« Semua produk</a></div></div>`);
  $("#view").onclick = e => {
    const c = e.target.closest(".opts .chip"); if (!c) return;
    c.parentElement.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === c));
  };
  $("#pesan").onclick = e => {
    const opsi = [...document.querySelectorAll(".opts")].map(o => `${o.dataset.g}: ${o.querySelector(".on").textContent}`).join(", ");
    const teks = `Halo ${k.nama}, saya ingin memesan ${p.nama} (${opsi ? opsi + ", " : ""}jumlah: ${$("#jml").value}). Dari website FKKMI DIY.`;
    e.currentTarget.href = wa(k.wa, teks);
  };
}

/* ---------- Halaman: Berita / Agenda / Artikel ---------- */
function beritaPage() {
  const b = find(BERITA, param("slug"));
  const samping = box("Terbaru", [...BERITA].sort(byDate).slice(0, 5).map(baris).join(""));
  if (b) {
    return view(`<div class="cols"><article class="art">${badge(b.tag)}<h1 style="margin-top:6px">${b.judul}</h1>
      <small>${tgl(b.tanggal)}${b.kopma ? " · " + namaKopma(b.kopma) : ""}</small>${b.isi}
      <a class="link" href="${link("pages/berita.html")}">« Semua berita</a></article><aside>${samping}</aside></div>`);
  }
  view(`<h1>Berita & Kegiatan</h1><div id="ch"></div><div class="cols"><div id="ls"></div><aside>${samping}</aside></div>`);
  let f = param("tag") || "Semua";
  const gambar = () => {
    const l = BERITA.filter(x => f === "Semua" || x.tag === f).sort(byDate);
    $("#ls").innerHTML = box(f, l.map(baris).join("") || '<p class="empty">Belum ada.</p>');
  };
  chips($("#ch"), ["Semua", "Berita", "Agenda", "Penting", "Edukasi"], f, v => { f = v; gambar(); });
  gambar();
}

/* ---------- Halaman: teks statis ---------- */
function halamanPage() {
  const h = HALAMAN[param("slug")];
  view(h ? `<article class="art"><h1 style="margin-top:0">${h.judul}</h1>${h.isi}</article>` : '<p class="empty">Halaman tidak ditemukan.</p>');
}

/* ---------- Mulai ---------- */
pasangKerangka();
({ home, peta: petaPage, kopma: kopmaPage, produk: produkPage, berita: beritaPage, halaman: halamanPage })[PAGE]();
