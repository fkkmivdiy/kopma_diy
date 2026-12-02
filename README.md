# FKKMI DIY — Website Forum Komunikasi Koperasi Mahasiswa DIY

Website statis (HTML + CSS + JavaScript biasa). Tanpa instalasi, tanpa build. Bisa langsung
dibuka di Laragon/Live Server dan di-hosting gratis lewat GitHub Pages.

## Struktur
```
index.html          Beranda (dashboard ringkas)
pages/              peta, kopma (direktori+profil), produk (katalog+detail), berita, halaman (teks statis)
data/               ISI WEBSITE — yang paling sering diedit
  config.js         kontak, daftar kabupaten/kategori, STRUKTUR MENU
  kopma.js  produk.js  berita.js  halaman.js
css/style.css       tampilan; warna di blok :root paling atas
js/app.js           logika (menu, pencarian, peta, katalog, pemesanan WhatsApp)
```

## Cara mengubah
- **Tambah Kopma / produk / berita**: salin satu blok `{ ... }` di file data terkait, ubah isinya.
  `slug` harus unik dan tanpa spasi. Produk menautkan ke Kopma lewat `kopma: "slug-kopma"`.
- **Ubah menu**: edit `MENU` di `data/config.js`. Submenu boleh bertingkat (`items`).
- **Halaman teks baru**: tambah entri di `data/halaman.js`, tautkan di menu ke `pages/halaman.html?slug=namamu`.
- **Nomor WhatsApp & kontak**: `SITE` di `data/config.js`. Nomor tiap Kopma: `wa` di `data/kopma.js`.
- **Warna**: ubah variabel `--g1 … --g3` di `css/style.css`.

Semua data di dalam repo ini adalah **contoh**; ganti dengan data asli sebelum dipublikasikan.

## Publikasi ke GitHub Pages
1. Buat repository, unggah semua isi folder ini.
2. Settings → Pages → Branch `main` / folder `/ (root)` → Save.
3. Alamat situs muncul beberapa menit kemudian.
