# Keputusan Arsitektur & Rekayasa (ADR)

Dokumen ini mencatat keputusan-keputusan teknis penting yang diambil selama pengembangan sistem Gemilang, latar belakang alasan, serta trade-off yang disepakati.

---

## ADR 0001: Model Otentikasi Tunggal (SSO Single PIN Gate)
- **Status**: Disepakati (Accepted).
- **Konteks**: Gemilang beroperasi sebagai studio founder-led yang dikelola oleh satu pihak operasional utama. Menggunakan alur OAuth Google penuh atau magic link email menambah dependensi eksternal yang rentan delay atau kegagalan pihak ketiga saat pengelola butuh akses darurat di lapangan.
- **Keputusan**: Menggunakan sistem otentikasi SSO Single PIN di sisi server (`/api/admin/auth`) dengan verifikasi secret `ADMIN_PIN`. Keberhasilan validasi menghasilkan cookie `gemilang_admin_session` berdurasi 7 hari dengan flag `httpOnly`, `SameSite: Lax`, dan `Secure`.
- **Dampak Positif**: Akses instan, tidak bergantung pihak ketiga, tidak ada PIN terekspos di browser client.
- **Trade-off**: Bersifat single-operator; belum mendukung pembagian hak akses granular multi-user jika tim bertambah besar di masa depan.

---

## ADR 0002: Transisi ke Database Cloud Online (Full Online Developer)
- **Status**: Disepakati (Accepted).
- **Konteks**: Sebelumnya data CMS dan daftar pekerjaan disimpan di local storage peramban. Pendekatan ini membuat data terpecah saat pengelola membuka dashboard dari laptop kantor dan ponsel/tablet di luar ruangan.
- **Keputusan**: Migrasikan penyimpanan data ke database cloud terpusat (Supabase PostgreSQL). Sistem beroperasi dalam mode **Full Online** agar setiap perubahan data portofolio, status pembayaran klien, dan pencairan fee langsung sinkron seketika di semua perangkat pengelola.
- **Dampak Positif**: Single Source of Truth permanen, data aman dari pembersihan cache browser.

---

## ADR 0003: Standar Bahasa Manusiawi & Anti-UI Slop
- **Status**: Disepakati (Accepted).
- **Konteks**: Terdapat kebocoran istilah sistem dan simbol visual yang terkesan main-main (*slop*), seperti emoji petir `⚡`, serta jargon internal (*Cockpit, Ticket, Margin Studio, Offline-First POS*).
- **Keputusan**:
  1. Hapus semua emoji dari tombol, badge, dan kartu antarmuka; ganti dengan ikon SVG monokrom resmi Lucide React.
  2. Standarisasi istilah menjadi bahasa bisnis ramah manusiawi: *Pusat Kendali Bisnis*, *Proyek Klien*, *Laba Studio*, *Tim Developer Bulanan*, *Sistem Kasir Toko (Bisa Tanpa Internet)*.
  3. Konversi semua tautan navigasi menjadi path rute absolut untuk menghindari inkonsistensi saat dibuka dari sub-halaman.
- **Dampak Positif**: Tampilan website berkelas, kredibel di mata klien korporat/UMKM, bebas dari nuansa template AI instan.

---

## ADR 0004: Penataan Latar Footer Solid Tanpa Tembus Warna
- **Status**: Disepakati (Accepted).
- **Konteks**: Footer sebelumnya menggunakan negative margin atas (`-mt-44`) dan backdrop blur semi-transparan. Saat dipanggil di halaman dengan latar belakang putih (`/about`, `/contact`, `/faq`), warna putih halaman tembus sehingga teks footer menjadi kontras buruk dan tidak terbaca.
- **Keputusan**: Ikat warna latar footer secara absolut dengan warna solid `#04060A`, tambahkan border atas tipis `border-t border-white/10`, dan hilangkan negative margin.
- **Dampak Positif**: Footer tampil konsisten, solid, dan terbaca sempurna di seluruh halaman web tanpa celah tembus.
