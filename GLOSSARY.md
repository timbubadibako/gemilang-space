# Kamus Istilah Resmi (Domain Glossary)

Dokumen ini adalah acuan istilah resmi dan bahasa manusiawi untuk antarmuka, komunikasi bisnis, dan kode di proyek Gemilang. Seluruh istilah teknis rumit (AI-slop/system jargon) dilarang muncul di antarmuka publik maupun dashboard operasional.

---

## 1. Navigasi & Modul Sistem

| Istilah Terlarang / Jargon Lama | Istilah Resmi (Human-First) | Makna & Konteks Penggunaan |
| :--- | :--- | :--- |
| **Cockpit / Executive Cockpit** | **Pusat Kendali Bisnis** / **Ringkasan Keuangan** | Halaman utama panel pengelola untuk memantau pemasukan, komitmen biaya, dan laba studio. |
| **Ticket / Task Ticket** | **Proyek Klien** / **Pekerjaan Proyek** | Satuan proyek pesanan klien yang sedang berjalan atau ditugaskan ke developer. |
| **Margin Studio / Kas Studio** | **Pendapatan Bersih** / **Laba Studio** | Nilai sisa tagihan klien setelah dikurangi alokasi upah developer pengerja. |
| **Contract Squad** | **Tim Developer Bulanan** | Layanan penyediaan tim IT on-demand berdedikasi dengan skema langganan per bulan. |
| **Offline-First POS** | **Sistem Kasir Toko (Bisa Tanpa Internet)** | Aplikasi kasir retail/F&B yang tetap berfungsi saat koneksi internet putus dan sinkron saat kembali online. |
| **Bento Stats / Metrics** | **Statistik Pencapaian** | Angka ringkasan bukti nyata (jumlah klien, total proyek selesai, dan uptime sistem). |
| **Works Slider / Marquee** | **Katalog Karya Berjalan** | Galeri kartu berjalan yang menampilkan tangkapan layar dan tautan proyek yang telah diluncurkan. |
| **Highlighted Works** | **Karya Pilihan (Studi Kasus)** | Kartu mendalam yang menjelaskan latar belakang masalah bisnis klien dan solusi teknologi yang dibangun. |

---

## 2. Istilah Finansial & Pekerjaan

- **Tagihan Klien (Total Nilai Proyek)**: Nilai total rupiah yang disepakati untuk pembuatan sistem klien.
- **Upah Pengerjaan**: Biaya jasa alokasi untuk developer yang mengerjakan modul proyek.
- **Laba Studio**: Selisih bersih antara tagihan klien dengan upah developer yang menjadi kas operasional studio.
- **Status Pembayaran Klien**: Tahapan pembayaran (`Belum Bayar`, `Uang Muka 50%`, `Lunas`).
- **Status Pembayaran Developer**: Status pencairan jasa developer (`Belum Dicairkan`, `Sebagian`, `Sudah Dicairkan`).

---

## 3. Istilah Keamanan & Akses

- **Akses Pengelola (Admin Access)**: Hak akses khusus untuk membuka pengaturan situs, keuangan, dan portofolio.
- **PIN SSO Pengelola (SSO Single PIN)**: Kunci otentikasi tunggal berbasis server session untuk verifikasi operator sah tanpa kerumitan akun pihak ketiga.
- **Sesi Aktif**: Masa berlaku otentikasi operator di peramban yang dilindungi cookie berstatus aman (`httpOnly`).
