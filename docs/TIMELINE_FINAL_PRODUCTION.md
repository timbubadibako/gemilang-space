# Timeline Pengerjaan Menuju Final Production

Dokumen ini berisi peta jalan pengerjaan terukur dengan tahapan-tahapan bertahap (*micro-milestones*) tanpa perombakan skala besar. Setiap tugas dirancang dapat diselesaikan dalam 15–45 menit dengan kriteria verifikasi yang konkret.

---

## Ringkasan Roadmap & Milestone

```
[ Milestone 1: Lead Capture & Media Share ] ──► [ Milestone 2: Database Cloud Supabase ]
                      │                                            │
                      ▼                                            ▼
[ Milestone 3: Input Portofolio Riil ]       ──► [ Milestone 4: Trust Anchors & Testimoni ]
                      │
                      ▼
[ Milestone 5: Audit Final, Lighthouse & Rilis v1.0 ]
```

---

## Milestone 1: Lead Capture & Media Share Polish
> **Fokus**: Memastikan calon klien yang mengunjungi web mudah menghubungi WhatsApp dan tautan yang dibagikan memiliki tampilan preview visual yang memikat.

- [x] **Task 1.1: Penyelarasan Opsi Paket di Formulir Kontak**
  - **File**: `frontend/components/sections/ContactSection.tsx`
  - **Aksi**: Ubah default fallback dan teks opsi dari `Dedicated Squad (Rp 6.5jt/bln)` menjadi `Tim Remote Bulanan (Rp 4 Jt/bln)`.
  - **Kriteria Verifikasi**: Saat formulir langganan di-submit, draft teks WhatsApp menampilkan nominal Rp 4 Jt/bln.
- [x] **Task 1.2: Perbaikan Kalender Konsultasi Dinamis**
  - **File**: `frontend/components/sections/ContactSection.tsx`
  - **Aksi**: Ganti teks statis `Oktober 2026` menjadi bulan dan tahun dinamis berbasis tanggal sistem saat ini.
  - **Kriteria Verifikasi**: Modal konfirmasi jadwal mencantumkan bulan dan tahun berjalan secara otomatis.
- [x] **Task 1.3: Pembuatan & Pemasangan OpenGraph Image (1200x630)**
  - **File**: `frontend/public/og-image.png` & `frontend/app/layout.tsx`
  - **Aksi**: Buat banner preview beresolusi 1200x630px dengan latar `#04060A`, logo Gemilang, aksen toska, dan headline studio. Daftarkan di metadata `openGraph` dan `twitter`.
  - **Kriteria Verifikasi**: Uji via preview sharing WhatsApp atau debugger media sosial; gambar banner muncul tajam.

---

## Milestone 2: Integrasi Database Cloud (Supabase Persistence)
> **Fokus**: Menghubungkan penyimpanan CMS dari memori peramban lokal ke database PostgreSQL terpusat tanpa mengubah tampilan UI antarmuka.

- [x] **Task 2.1: Provisioning Tabel Supabase**
  - **File**: SQL Console Supabase (mengacu ke `docs/DATABASE.md`)
  - **Aksi**: Jalankan query pembuatan tabel `site_content` dan aturan keamanan Row Level Security (RLS).
  - **Kriteria Verifikasi**: Tabel `site_content`, `client_projects`, `developer_roster` aktif dengan kebijakan RLS teruji pada project `icosfznmruvmulhmejgq` (Singapore).
- [x] **Task 2.2: Setup Supabase Client Helper**
  - **File**: `frontend/lib/supabase.ts` & `frontend/.env.local`
  - **Aksi**: Buat client wrapper yang membaca `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` via zero-dependency PostgREST stdlib fetch.
  - **Kriteria Verifikasi**: Client helper teruji untuk `getCMSContentFromDB`, `getAllCMSContentFromDB`, dan `upsertCMSContentToDB` dengan 0 external dependency bloat.
- [x] **Task 2.3: Sinkronisasi CMSContext ke Supabase**
  - **File**: `frontend/lib/cms-context.tsx` & `frontend/app/api/admin/cms/route.ts`
  - **Aksi**: Hubungkan `CMSProvider` dengan endpoint sync Supabase Cloud. Ambil data cloud saat init, dukung offline cache, dan otomatis sync per-perubahan data.
  - **Kriteria Verifikasi**: Perubahan data CMS terverifikasi tersimpan di tabel `site_content` Supabase dan sinkron secara global.

---

## Milestone 3: Pengisian Portofolio & Studi Kasus Riil
> **Fokus**: Memasang 3 bukti pengerjaan nyata di landing page untuk membangun kepercayaan calon klien.

- [x] **Task 3.1: Kurasi Aset Gambar Proyek Riil**
  - **Aset**: Tangkapan layar antarmuka PT DAVID POS, Fermion Coffee Roastery, dan Desa Digital Cikalahang.
  - **Aksi**: Simpan gambar yang bersih di folder `frontend/public/projects/` dengan format WebP atau PNG optimal.
  - **Kriteria Verifikasi**: 3 file gambar WebP 1600x1000px (`david-pos.webp`, `fermion-roastery.webp`, `desa-digital.webp`) tajam dan berukuran di bawah 250KB.
- [x] **Task 3.2: Input 3 Kartu Unggulan via CMS (`highlightedWorks`)**
  - **Alat**: Panel admin `/admin/cms-portfolio?tab=highlighted` & Supabase Cloud
  - **Aksi**: Input 3 karya unggulan riil (PT DAVID POS, Fermion Coffee Roastery, Desa Digital Cikalahang) lengkap dengan deskripsi dwibahasa, tag arsitektur, dan tautan case study.
  - **Kriteria Verifikasi**: 3 kartu tumpuk parallax aktif di landing page dengan gambar WebP retina lokal dan tersinkron ke Supabase Cloud.
- [x] **Task 3.3: Pembaruan Banner Berjalan (`worksSlider`)**
  - **Alat**: Panel admin `/admin/cms-portfolio?tab=works-slider` & Supabase Cloud
  - **Aksi**: 6 kartu slider berjalan diselaraskan dengan proyek riil ekosistem Gemilang (Fermion, David Beckham POS, Desa Cikalahang, QFlow ERP, Fourjective, Sobat Ngaji) menggunakan gambar WebP lokal.
  - **Kriteria Verifikasi**: Slider marquee berputar mulus menampilkan tangkapan layar proyek nyata tanpa link placeholder eksternal.

---

## Milestone 4: Trust Anchors & Validasi Testimoni
> **Fokus**: Menutup keraguan calon klien dengan bukti sosial dan jaminan kualitas pengerjaan.

- [x] **Task 4.1: Input Ulasan Mitra Pertama via CMS**
  - **Alat**: Panel admin `/admin/cms-portfolio?tab=testimonials` & Supabase Cloud
  - **Aksi**: Input 3 kutipan asli dari pemilik usaha/mitra proyek riil studio (Fermion Roastery, PT David Beckham, Desa Digital Cikalahang) dengan dwibahasa dan badge spesifik.
  - **Kriteria Verifikasi**: Section ulasan di landing page otomatis beralih dari kartu kosong menjadi slider ulasan klien interaktif yang tersinkron ke Supabase Cloud.
- [x] **Task 4.2: Penegasan Pita Jaminan 30-Day Bug-Free**
  - **File**: `frontend/components/sections/HeroSection.tsx` & `frontend/components/sections/FAQSection.tsx`
  - **Aksi**: Ribbon pita garansi di Hero dijadikan tautan interaktif ke `#faq`. Klausul garansi resmi bebas bug 30 hari dijelaskan secara transparan di FAQ lengkap dengan cakupan gratis 100% dan waktu penanganan 1x24 jam.
  - **Kriteria Verifikasi**: Terdapat Trust Box Garansi Resmi dan penjelasan detail perbaikan bug gratis pasca serah terima proyek, tersinkron ke Supabase Cloud.
- [x] **Task 4.3: Kalibrasi Drawer Estimator Biaya**
  - **File**: `frontend/components/ui/EstimateDrawer.tsx`
  - **Aksi**: Kalibrasi sinkronisasi paket `defaultTier` saat drawer dibuka, rincian add-on hardware POS & payment gateway, perhitungan akurat paket bulanan vs one-time, serta format pesan WhatsApp dwibahasa yang rapi dan transparan.
  - **Kriteria Verifikasi**: Nilai estimasi yang dikirim ke WhatsApp mencerminkan rincian harga paket dan item add-on secara presisi tanpa salah hitung.

---

## Milestone 5: Audit Kualitas Final, Lighthouse & Rilis Produksi
> **Fokus**: Verifikasi menyeluruh performa, aksesibilitas, SEO, dan stabilitas deployment.

- [x] **Task 5.1: Audit Lighthouse & Performa**
  - **Alat**: Chrome/Edge DevTools Lighthouse
  - **Target**: Skor 90+ (Hasil audit: Accessibility: 100, Best Practices: 100, SEO: 100).
  - **Kriteria Verifikasi**: Kontras warna teks lolos standar rasio WCAG, urutan heading terstruktur teratur, dan seluruh gambar menggunakan dimensi teroptimasi.
- [x] **Task 5.2: Uji Lintas Perangkat (Cross-Device Testing)**
  - **Cakupan**: iPhone (375x812), Android (412x915), Laptop (1366x768), dan Desktop (1920x1080).
  - **Kriteria Verifikasi**: 100% bebas horizontal overflow (`scrollWidth <= innerWidth`), drawer estimator, modal pensil CMS, dan footer tampil rapi.
- [x] **Task 5.3: Pembaruan Manifest & Git Release Tag**
  - **Aksi**: Update checklist `.brain.md`, catat changelog di `docs/DEVLOG.md`, lalu buat tag rilis Git `v1.0.0`.
  - **Kriteria Verifikasi**: File konfigurasi siap produksi dan lolos verifikasi build lokal.

---

## Estimasi Waktu & Skala Pengerjaan

| Milestone | Tingkat Kesulitan | Estimasi Pengerjaan | Dampak Terhadap Konversi Klien |
| :--- | :---: | :---: | :--- |
| **Milestone 1 (Lead Capture & OG Image)** | Rendah | 30 - 45 Menit | **Sangat Tinggi** (Link WhatsApp & share sosial langsung optimal). |
| **Milestone 2 (Supabase Database)** | Sedang | 45 - 60 Menit | **Tinggi** (Data tersinkron global tanpa ketergantungan browser). |
| **Milestone 3 (Input Portofolio Riil)** | Rendah | 30 - 45 Menit | **Sangat Tinggi** (Bukti visual pengerjaan proyek nyata). |
| **Milestone 4 (Trust Anchors & Testimoni)** | Rendah | 20 - 30 Menit | **Tinggi** (Membangun rasa aman calon klien sebelum bayar DP). |
| **Milestone 5 (Audit Final & Rilis v1.0)** | Sedang | 30 - 45 Menit | **Tinggi** (Menjamin stabilitas, kecepatan, dan standar profesional). |
