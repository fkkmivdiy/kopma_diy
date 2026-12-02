/* Berita, agenda, pengumuman, artikel. tag: Berita | Agenda | Penting | Edukasi.
   kopma (opsional) = slug Kopma terkait. isi = HTML sederhana. DATA CONTOH. */
const BERITA = [
  { slug: "rapat-koordinasi", judul: "Rapat Koordinasi Kopma se-DIY", tag: "Agenda", tanggal: "2026-12-12", kopma: "",
    ringkas: "Pembahasan program kerja bersama.", isi: "<p>Rapat koordinasi seluruh Kopma di DIY. Detail tempat dan waktu akan diumumkan.</p>" },
  { slug: "pelatihan-laravel", judul: "Mentoring Laravel untuk Pengembangan Teknologi Kopma", tag: "Agenda", tanggal: "2026-12-18", kopma: "kopma-upnvy",
    ringkas: "Peningkatan skill web programming.", isi: "<p>Mentoring Laravel bagi pengurus bidang teknologi.</p>" },
  { slug: "pendaftaran-direktori", judul: "Pendaftaran Direktori Kopma Dibuka", tag: "Penting", tanggal: "2026-12-01", kopma: "",
    ringkas: "Kopma dapat mendaftar ke direktori FKKMI DIY.", isi: "<p>Kopma yang belum terdaftar dapat mengisi data melalui halaman pendaftaran.</p>" },
  { slug: "simpanan-sukarela", judul: "Mahasiswa dan Uang Bulanan Cepat Habis? Coba Simpanan Sukarela", tag: "Edukasi", tanggal: "2026-11-24", kopma: "kopma-upnvy",
    ringkas: "Mengenal simpanan sukarela di koperasi mahasiswa.", isi: "<p>Artikel edukasi tentang menabung lewat koperasi mahasiswa.</p>" },
  { slug: "kopma-dan-sdgs", judul: "Peran Kopma dalam Pencapaian SDGs", tag: "Berita", tanggal: "2026-11-20", kopma: "",
    ringkas: "Pemberdayaan ekonomi mahasiswa dan SDGs.", isi: "<p>Kopma mendukung pertumbuhan ekonomi dan pendidikan berkualitas di lingkungan kampus.</p>" }
];
