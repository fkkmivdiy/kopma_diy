/* Pengaturan umum + struktur menu. Menambah/mengubah menu cukup di sini.
   href = alamat halaman (relatif dari folder utama). items = submenu (boleh bertingkat). */
const SITE = {
  nama: "FKKMI DIY",
  wa: "6281234567890",              // format 62xxxxxxxxxx, tanpa + atau spasi
  email: "fkkmi.diy@example.com",
  alamat: "Yogyakarta, DIY",
  jam: "Senin–Jumat, 08.00–16.00"
};

const KAB = ["Sleman", "Kota Yogyakarta", "Bantul", "Kulon Progo", "Gunungkidul"];
const KAT = ["Makanan", "Fashion", "Jasa", "Merchandise"];

const q = (k, v) => "?" + k + "=" + encodeURIComponent(v);
const MENU = [
  { t: "Beranda", href: "index.html" },
  { t: "Kopma", items: [
    { t: "Peta Interaktif", href: "pages/peta.html" },
    { t: "Direktori", href: "pages/kopma.html", items: KAB.map(k => ({ t: k, href: "pages/kopma.html" + q("kab", k) })) },
    { t: "Pendaftaran Kopma Baru", href: "pages/halaman.html" + q("slug", "pendaftaran") }
  ]},
  { t: "Produk", items: [
    { t: "Semua Produk", href: "pages/produk.html" },
    { t: "Kategori", href: "pages/produk.html", items: KAT.map(k => ({ t: k, href: "pages/produk.html" + q("kat", k) })) },
    { t: "Cara Pesan", href: "pages/halaman.html" + q("slug", "cara-pesan") }
  ]},
  { t: "Informasi", items: [
    { t: "Berita", href: "pages/berita.html" + q("tag", "Berita") },
    { t: "Agenda", href: "pages/berita.html" + q("tag", "Agenda") },
    { t: "Pengumuman", href: "pages/berita.html" + q("tag", "Penting") },
    { t: "Artikel Edukasi", href: "pages/berita.html" + q("tag", "Edukasi") }
  ]},
  { t: "Dokumen", items: [
    { t: "Pedoman Kopma", href: "pages/halaman.html" + q("slug", "pedoman") },
    { t: "AD/ART", href: "pages/halaman.html" + q("slug", "ad-art") },
    { t: "Template Surat", href: "pages/halaman.html" + q("slug", "template-surat") },
    { t: "Unduhan", href: "pages/halaman.html" + q("slug", "unduhan") }
  ]},
  { t: "FKKMI", items: [
    { t: "Profil", href: "pages/halaman.html" + q("slug", "profil") },
    { t: "Visi & Misi", href: "pages/halaman.html" + q("slug", "visi-misi") },
    { t: "Struktur Pengurus", href: "pages/halaman.html" + q("slug", "pengurus") },
    { t: "Kontak", href: "pages/halaman.html" + q("slug", "kontak") }
  ]}
];
