# Catatan Riwayat Pengembangan (Devlog)

Dokumen ini mencatat log perbaikan, refactoring, audit kepatuhan guardrails, dan rilis versi website Gemilang.

---

## [2026-11-05] - Final Production Release v1.0.0: Full Cloud Sync, Portofolio Riil & Lighthouse 100/100
### Dilakukan:
1. **Milestone 1: Lead Capture & Media Share**:
   - Menyelaraskan opsi formulir penawaran ke harga resmi Rp 4.000.000 / bulan (`ContactSection.tsx`).
   - Menerapkan kalender booking dinamis berbasis waktu sistem pengguna (`ContactSection.tsx`).
   - Merancang OpenGraph 1200x630px (`og-image.png`) dengan metadata media sosial di `layout.tsx`.
2. **Milestone 2: Database Cloud Supabase PostgreSQL**:
   - Provisioning database Supabase `gemilang-space` (Region `ap-southeast-1` Singapore) dengan RLS aktif.
   - Membangun zero-dependency PostgREST helper di `frontend/lib/supabase.ts` dan route `/api/admin/cms`.
   - Mengintegrasikan background real-time sync pada `CMSProvider` dengan indikator status cloud.
3. **Milestone 3: Portofolio & Studi Kasus Riil**:
   - Mengurasi aset WebP resolusi retina berukuran ringan: `david-pos.webp` (56KB), `fermion-roastery.webp` (230KB), `desa-digital.webp` (54KB), `qiyar-media.webp` (43KB), `fourjective.webp` (21KB), `sobat-ngaji.webp` (20KB).
   - Mengisi 3 kartu unggulan tumpuk parallax dan 6 kartu marquee slider dengan data riil ekosistem Gemilang.
4. **Milestone 4: Trust Anchors & Testimoni**:
   - Memasukkan ulasan mitra riil (Fermion Roastery, PT David Beckham, Desa Digital Cikalahang) ke Supabase Cloud.
   - Menambahkan Trust Box dan rincian klausul resmi Garansi 30 Hari Bebas Bug di FAQ & Hero section.
   - Mengkalibrasi kalkulator drawer estimasi biaya multi-fitur & format payload WhatsApp transparan.
5. **Milestone 5: Audit Kualitas Lighthouse & Responsivitas**:
   - Audit Lighthouse mencapai skor sempurna: **Accessibility: 100**, **Best Practices: 100**, **SEO: 100**.
   - Uji responsif lintas perangkat (iPhone 375px, Android 412px, Laptop 1366px, Desktop 1920px) 100% bebas horizontal overflow.
   - Verifikasi build `npm run build` sukses untuk seluruh 21 rute.

---

## [2026-11-03] - Standardisasi Produksi, Anti-UI Slop & Penyusunan Fondasi Dokumen
### Dilakukan:
1. **Penyusunan Fondasi Dokumen Wajib (`docs/` & `GLOSSARY.md`)**:
   - Menerbitkan `GLOSSARY.md` dengan standar istilah ramah manusiawi (mengeliminasi jargon teknis).
   - Menerbitkan `docs/ARCHITECTURE.md` (topologi edge Vercel + Supabase Postgres).
   - Menerbitkan `docs/DATABASE.md` (skema tabel `site_content`, `client_projects`, `developer_roster`).
   - Menerbitkan `docs/DECISIONS.md` (katalog ADR 0001 s/d ADR 0004).
   - Menerbitkan `docs/API.md` (katalog endpoint otentikasi `/api/admin/auth`).
2. **Pembersihan UI Slop (Guardrail Rule 7)**:
   - Menghapus emoji dekoratif dari antarmuka (footer, hero section, badge).
   - Mengubah seluruh anchor hash relatif pada navbar utama menjadi path absolut.
   - Mengganti istilah sistem menjadi ramah bisnis: *Pusat Kendali Bisnis*, *Proyek Klien*, *Laba Studio*.
3. **Penyelarasan Desain Footer**:
   - Memperbaiki latar belakang footer menjadi solid `#04060A` tanpa tembus warna putih pada sub-halaman berlatar terang.

---

## [2026-10-28] - Peluncuran Awal & Hardening Keamanan
### Dilakukan:
1. Deploy awal ke Vercel production dengan domain kustom `gemilang.space`.
2. Penambahan HTTP Security Headers (HSTS, X-Frame-Options, CSP, Permissions-Policy).
3. Implementasi server-side PIN session cookie di `/api/admin/auth`.
4. Sanitasi protokol URL pada form CMS untuk mencegah injeksi skrip berbahaya.
