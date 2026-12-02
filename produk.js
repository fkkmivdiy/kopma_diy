/* Katalog produk. kopma = slug dari kopma.js. kat harus salah satu dari KAT di config.js.
   ukuran & warna opsional (hapus barisnya jika tidak perlu). emoji dipakai sebagai gambar sementara. */
const PRODUK = [
  { slug: "kaos-kopma", nama: "Kaos Kopma", kat: "Fashion", harga: 85000, kopma: "kopma-upnvy", emoji: "👕",
    deskripsi: "Kaos katun combed 30s dengan sablon logo Kopma.", ukuran: ["S", "M", "L", "XL"], warna: ["Hitam", "Hijau", "Putih"] },
  { slug: "kopi-gula-aren", nama: "Kopi Susu Gula Aren", kat: "Makanan", harga: 15000, kopma: "kopma-ugm", emoji: "☕",
    deskripsi: "Kopi susu gula aren, tersedia dingin dan panas." },
  { slug: "tote-bag", nama: "Tote Bag Kopma", kat: "Merchandise", harga: 35000, kopma: "kopma-uny", emoji: "👜",
    deskripsi: "Tote bag kanvas, cocok untuk kuliah.", warna: ["Krem", "Hitam"] },
  { slug: "cetak-fotokopi", nama: "Jasa Cetak & Fotokopi", kat: "Jasa", harga: 500, kopma: "kopma-uin-suka", emoji: "🖨️",
    deskripsi: "Harga per lembar hitam putih. Jilid dan laminating tersedia." },
  { slug: "katering-rapat", nama: "Paket Katering Rapat", kat: "Makanan", harga: 25000, kopma: "kopma-umy", emoji: "🍱",
    deskripsi: "Nasi kotak untuk rapat dan kegiatan organisasi, minimal 10 porsi." },
  { slug: "desain-poster", nama: "Jasa Desain Poster", kat: "Jasa", harga: 75000, kopma: "kopma-upnvy", emoji: "🎨",
    deskripsi: "Desain poster dan feed untuk kegiatan, 2x revisi." }
];
