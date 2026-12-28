# Panduan Lengkap & Breakdown Proyek Gemilang Space

Dokumen ini disusun sebagai acuan komprehensif bagi developer dan pengelola untuk memahami latar belakang, arsitektur teknis, struktur kode, tata kelola CMS, serta panduan operasional situs **Gemilang Space** (`gemilang.space`).

---

## 1. Ringkasan Eksekutif & Identitas Proyek

- **Nama Produk**: Gemilang Space
- **Domain Resmi**: [https://gemilang.space](https://gemilang.space) (Mirror Vercel: `https://gemilang-space.vercel.app`)
- **Repositori Git**: `timbubadibako/gemilang-space.git` (Branch: `main`)
- **Kategori**: Product Studio & Client Solutions
- **Visi Bisnis**: Studio rekayasa teknologi dan produk digital founder-led yang melayani UMKM, pemilik bisnis, dan startup di seluruh Indonesia. Menawarkan produk fixed-price cepat (Website Toko Rp 1.5 Jt, Kasir POS Rp 3.5 Jt) serta tim remote engineering bulanan (Rp 4 Jt/bln).

---

## 2. Arsitektur Teknis & Dependensi

| Layer | Teknologi | Peran & Catatan Implementasi |
| :--- | :--- | :--- |
| **Framework** | Next.js 16.3.5 (App Router) | Menggunakan engine Turbopack, React 19, Server & Client Components. |
| **Styling & Token** | Tailwind CSS v4 | Palet gelap modern (`#04060A`, `#090C15`) dengan aksen toska terang (`#00E1BA`). |
| **Animasi** | GSAP 3 + ScrollTrigger | Menangani efek ticker berotasi, fade-up header, dan parallax panel kartu bertumpuk. |
| **Ikonografi** | Lucide React | Ikon SVG monokrom bersih tanpa emoji dekoratif di elemen antarmuka (Guardrail Anti-UI Slop). |
| **State & CMS** | React Context (`CMSProvider`) | Mengelola konten dwibahasa (ID/EN) landing page dengan persistensi lokal dan dukungan adapter DB. |
| **Keamanan** | Next.js Security Headers | HSTS, X-Frame-Options (anti-clickjacking), nosniff, Referrer Policy ketat di `next.config.ts`. |
| **Otentikasi Admin**| Server-Side Session Cookie | Route `/api/admin/auth` memvalidasi PIN rahasia dan menerbitkan cookie `gemilang_admin_session` (`httpOnly`, `SameSite: Lax`). |
| **Infrastruktur** | Vercel Edge + Hostinger DNS | Domain `gemilang.space` di-bind via Apex A record `76.76.21.21` dan CNAME `www`. |

---

## 3. Struktur Direktori Proyek

```
gemilang/
├── .brain.md                     # Manifest sinkronisasi status ekosistem Gemilang
├── GLOSSARY.md                   # Kamus istilah resmi ramah manusiawi (tanpa jargon)
├── assets/                       # Aset grafis, QR code domain (qrcode-64.png), logo brand
├── docs/                         # Pusat dokumentasi resmi proyek (Wajib Guardrail Rule 8)
│   ├── ARCHITECTURE.md           # Topologi Edge Vercel & Supabase
│   ├── DATABASE.md               # Skema tabel SQL & RLS
│   ├── DECISIONS.md              # Catatan keputusan rekayasa (ADR 0001 - 0004)
│   ├── API.md                    # Katalog kontrak endpoint REST
│   ├── DEVLOG.md                 # Log riwayat rilis dan perbaikan
│   └── PROJECT_ONBOARDING_GUIDE.md # Dokumen panduan ini
└── frontend/                     # Root aplikasi Next.js
    ├── app/                      # App router halaman publik & admin
    │   ├── page.tsx              # Landing page utama (Bento, Hero, Services, Pricing, FAQ)
    │   ├── about/                # Halaman profil studio & tim
    │   ├── services/             # Katalog rincian layanan solusi
    │   ├── works/                # Portofolio karya terpilih
    │   ├── showcase/             # Eksplorasi eksperimental & lab
    │   ├── blog/                 # Publikasi artikel teknis & devlog
    │   ├── contact/              # Halaman formulir konsultasi & booking jadwal
    │   ├── faq/                  # Halaman tanya-jawab lengkap
    │   ├── api/admin/auth/       # REST API handler otentikasi login PIN pengelola
    │   └── admin/                # Panel internal studio (dilindungi cookie auth)
    │       ├── layout.tsx        # Shell sidebar admin, session verification, PIN gate
    │       ├── page.tsx          # Pusat Kendali Bisnis (Ringkasan keuangan & arus kas)
    │       ├── cms-portfolio/    # Pusat CMS 8 modul landing page dengan modal edit pensil
    │       ├── tasks-calculator/ # Manajemen proyek klien, fee developer, dan kalkulator bobot
    │       ├── tickets/          # Papan status pekerjaan & pencairan dana
    │       ├── estimator/        # Mesin simulasi estimasi harga multi-metode
    │       ├── infra-ops/        # Peta topologi hosting & status infrastruktur
    │       └── theme-settings/   # Konfigurasi warna toska dan mode waktu
    ├── components/               # Komponen antarmuka modular
    │   ├── layout/               # Navbar (sticky smart hide), Footer (solid background)
    │   ├── sections/             # Section modular landing page (Hero, Bento, Pricing, FAQ, dll)
    │   └── ui/                   # Tombol custom, drawer estimator, logo dinamis
    ├── data/                     # Data awal & konfigurasi bawaan
    │   ├── site-content.ts       # Meta kontak, navigasi, tim inti, paket harga
    │   └── blog-posts.ts         # Konten artikel blog dwibahasa (ID/EN)
    ├── lib/                      # Helper, context & custom hook
    │   ├── cms-context.tsx       # State provider CMS landing page
    │   ├── admin-context.tsx     # State provider proyek klien & perhitungan laba studio
    │   └── daytime-context.tsx   # Pengatur aksen warna berdasarkan waktu lokal
    └── types/                    # Kontrak tipe TypeScript (content.ts, admin.ts)
```

---

## 4. Alur Kerja Modul Kunci

### 4.1 Halaman Publik & Sistem Dwibahasa (ID / EN)
- Seluruh konten di `frontend/data/site-content.ts` dan `CMSContext` menggunakan struktur objek dwibahasa: `{ id: "Teks Indonesia", en: "English Text" }`.
- Pergantian bahasa diatur di level halaman tanpa reload menggunakan state `lang`.
- Tombol CTA otomatis mengarahkan ke nomor WhatsApp resmi (`6285722045801`) dengan draf pesan otomatis sesuai paket yang dipilih.

### 4.2 Pusat Kendali CMS (`/admin/cms-portfolio`)
Mengontrol 8 modul landing page secara dinamis tanpa perlu deploy ulang kode:
1. **Foto & Caption Tim Hero**: Ubah caption paket tim dan foto squad.
2. **Statistik Pencapaian (Bento Stats)**: Update angka mitra bisnis dan proyek rilis.
3. **Katalog Karya Berjalan (Works Slider)**: Tambah, edit, atau hapus kartu berjalan.
4. **Karya Pilihan (Highlighted Works)**: Manajemen kartu studi kasus parallax.
5. **Ulasan Klien (Testimonials)**: Kurasi kutipan, nama founder, dan logo mitra.
6. **FAQ Tanya Jawab**: Tambah/edit pertanyaan seputar alur kerja dan garansi.
7. **Artikel Blog**: Publikasi tulisan baru dwibahasa.
8. **Pengaturan Footer**: Update domisili kantor, copyright, dan tautan sosial media.

*Fitur Spesial*: Setiap kartu memiliki tombol pensil (✏️) untuk membuka modal edit dengan data terisi otomatis (*prefilled*), dilengkapi validasi keamanan protokol URL (`isValidSafeUrl`).

### 4.3 Sistem Otentikasi Admin
1. Pengelola membuka URL `/admin`.
2. `frontend/app/admin/layout.tsx` memanggil `GET /api/admin/auth`.
3. Jika cookie `gemilang_admin_session` tidak ada atau tidak valid, muncul antarmuka *PIN Gate*.
4. Pengelola memasukkan PIN (Default: `2026`). Request dikirim via `POST /api/admin/auth`.
5. Server memvalidasi PIN terhadap `process.env.ADMIN_PIN`. Jika cocok, server mengeset cookie aman berdurasi 7 hari.
6. Halaman admin langsung terbuka. Logout dapat dilakukan kapan saja via `DELETE /api/admin/auth`.

---

## 5. Konfigurasi Lingkungan (`.env`)

Untuk menjalankan sistem secara optimal, buat file `frontend/.env.local`:

```env
# PIN Otentikasi Pengelola Panel Admin
ADMIN_PIN=2026

# Database Cloud (Supabase Postgres) - Saat integrasi Fase 2 aktif
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh......
SUPABASE_SERVICE_ROLE_KEY=eyJh......

# Environment Mode
NODE_ENV=production
```

---

## 6. Panduan Menjalankan & Membangun Proyek

### 6.1 Menjalankan Server Lokal (Development)
Karena port 3000 dan 3001 sering dipakai servis backend/proyek lain, jalankan di port 3002:

```powershell
cd C:\Users\seeva\gemilang\products\gemilang\frontend
npx next dev -p 3002
```
Akses di peramban: `http://localhost:3002`.

### 6.2 Menguji Build Produksi (Verifikasi Wajib)
Sebelum melakukan push atau klaim selesai, pastikan proses kompilasi bebas error:

```powershell
cd C:\Users\seeva\gemilang\products\gemilang\frontend
npm run build
```
Build sukses akan menampilkan 20 rute statis/dinamis terkompilasi dalam hitungan detik.

### 6.3 Deploy ke Produksi (Vercel)
Website terhubung langsung ke project Vercel `gemilang-space`. Setiap commit yang di-push ke branch `main` pada remote `origin` akan otomatis memicu build deployment di Vercel:

```powershell
git add .
git commit -m "feat: deskripsi pembaruan sistem"
git push origin main
```

---

## 7. Rencana Kerja Selanjutnya (Next Roadmap)

Untuk membawa situs ini mencapai konversi maksimal terhadap calon klien:

1. **Fase 1: Optimasi Lead WhatsApp & OpenGraph Card**:
   - Selaraskan default paket formulir kontak ke `Rp 4 Jt/bln`.
   - Pasang gambar preview sosial `og-image.png` (1200x630px) pada `layout.tsx` agar tampilan link di WhatsApp/LinkedIn menarik.
2. **Fase 2: Persistensi Database Cloud (Supabase PostgreSQL)**:
   - Hubungkan `CMSProvider` ke tabel `site_content` di Supabase agar perubahan data di panel admin langsung tersinkron secara global ke seluruh pengunjung dunia.
3. **Fase 3: Pengisian Studi Kasus Nyata (Case Studies)**:
   - Masukkan 3 proyek riil Gemilang (PT DAVID POS, Fermion Coffee, Desa Digital Cikalahang) lengkap dengan screenshot dan ringkasan arsitektur via `/admin/cms-portfolio`.
4. **Fase 4: Ulasan Klien Riil**:
   - Input testimoni resmi pertama dari mitra bisnis untuk mengaktifkan kartu ulasan di landing page.
