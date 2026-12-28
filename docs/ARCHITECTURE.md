# Arsitektur Sistem Gemilang

Dokumen ini mendefinisikan topologi sistem, batas tanggung jawab antarmuka, aliran data, dan standar keamanan pada website produksi **Gemilang** (`gemilang.space`).

---

## 1. Topologi Infrastruktur

```
[ Klien / Peramban Pengguna ]
             │
             ▼ HTTPS (Port 443)
[ DNS & CDN: Hostinger Apex A (76.76.21.21) + Vercel Edge Network ]
             │
             ├── Static Routes (SSR / SSG): /, /about, /services, /works, /contact, /faq, /blog
             │
             ├── Server Endpoint: /api/admin/auth (Otentikasi SSO PIN & Session Cookie)
             │
             ▼
[ Database Cloud Eksternal: Supabase PostgreSQL 16 ]
             ├── Tabel: `site_content` (Pengaturan Teks, Kontak, Portofolio, Artikel)
             ├── Tabel: `client_projects` (Data Proyek Klien, Nilai Kontrak, Fee Developer)
             └── Tabel: `developer_roster` (Daftar Rekan Developer & Kontak)
```

---

## 2. Batas Arsitektur (Architecture Boundaries)

### 2.1 Halaman Publik (Landing & Sub-halaman)
- **Komponen**: React Server Component & Client Interactive Components (Next.js 16 App Router).
- **Styling**: Tailwind CSS v4 dengan token palet gelap modern (`#04060A`, `#090C15`) dan aksen toska terang (`#00E1BA`).
- **Aturan Navigasi**: Seluruh tautan menggunakan path rute absolut (contoh: `/#works`, `/about`, `/services`, `/contact`) agar tidak terjadi broken link saat berpindah antar sub-halaman.
- **Pembersihan Visual (Anti-UI Slop)**: Seluruh tombol aksi dan label status menggunakan ikon SVG monokrom (Lucide React) atau teks jelas, tanpa penggunaan emoji dekoratif di elemen antarmuka.

### 2.2 Panel Pengelola (Admin Dashboard)
- **Otentikasi**: SSO berbasis PIN Terpusat (*SSO Single PIN Gate*).
  - Validasi dilakukan di endpoint `/api/admin/auth`.
  - Sesi disimpan dalam cookie browser `gemilang_admin_session` berstatus `httpOnly`, `SameSite: Lax`, dan `Secure` di lingkungan produksi.
  - Sesi otomatis memvalidasi ke server saat halaman dibuka.
- **Data Source**: Menggunakan database cloud online untuk penyimpanan real-time, sinkron antar perangkat tanpa bergantung pada local storage peramban.

---

## 3. Aliran Data (Data Flow)

### 3.1 Alur Publikasi Konten (CMS)
1. Pengelola membuka halaman `/admin/cms-portfolio`.
2. Sesi diperiksa via API cookie server.
3. Form pembaruan portofolio divalidasi dengan sanitasi URL ketat (`https://`, `http://`, atau `/`).
4. Data dikirim ke tabel `site_content` di database cloud eksternal.
5. Halaman web langsung menyajikan konten teranyar.

### 3.2 Alur Keuangan & Proyek Klien
1. Pengelola memasukkan proyek klien baru di `/admin/tasks-calculator`.
2. Sistem menghitung secara otomatis:
   $$\text{Laba Studio} = \text{Tagihan Klien} - \text{Alokasi Upah Developer}$$
3. Perubahan status pembayaran klien (`dp_50`, `paid`) dan pencairan upah developer diperbarui secara real-time di database cloud.
