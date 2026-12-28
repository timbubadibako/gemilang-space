# Skema Database Cloud Eksternal (Supabase PostgreSQL)

Dokumen ini mendefinisikan skema tabel relasional, tipe data, dan aturan keamanan akses baris (Row Level Security / RLS) pada database produksi Gemilang di Supabase.

---

## 1. Skema Tabel Relasional

### 1.1 Tabel `site_content`
Menyimpan seluruh konfigurasi halaman depan, kontak WhatsApp, data karya unggulan, dan artikel secara tersentral.

```sql
CREATE TABLE IF NOT EXISTS public.site_content (
  key TEXT PRIMARY KEY,
  content JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Index untuk pencarian cepat
CREATE INDEX IF NOT EXISTS idx_site_content_key ON public.site_content(key);
```

**Struktur Kunci `key` Standar**:
- `global_settings`: Nomor WhatsApp, email kontak, domisili studio.
- `portfolio_works`: Daftar karya terpilih, kategori, dan tangkapan layar.
- `testimonials`: Ulasan founder dan mitra bisnis.
- `faq_items`: Daftar tanya jawab umum.
- `blog_posts`: Artikel dan panduan teknis.

---

### 1.2 Tabel `client_projects`
Menyimpan catatan pekerjaan dan proyek pesanan klien beserta nilai finansialnya.

```sql
CREATE TABLE IF NOT EXISTS public.client_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  client_name TEXT NOT NULL,
  category TEXT NOT NULL,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
  status TEXT CHECK (status IN ('backlog', 'todo', 'in_progress', 'review', 'done')) DEFAULT 'backlog',
  client_price NUMERIC(15, 2) NOT NULL DEFAULT 0,
  client_payment_status TEXT CHECK (client_payment_status IN ('unpaid', 'dp_50', 'paid')) DEFAULT 'unpaid',
  dev_payout NUMERIC(15, 2) NOT NULL DEFAULT 0,
  payout_status TEXT CHECK (payout_status IN ('unpaid', 'partial', 'paid')) DEFAULT 'unpaid',
  assigned_dev TEXT,
  deadline DATE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_client_projects_status ON public.client_projects(status);
```

---

### 1.3 Tabel `developer_roster`
Daftar rekanan developer yang dipercaya mengeksekusi modul-modul sistem.

```sql
CREATE TABLE IF NOT EXISTS public.developer_roster (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  skills TEXT[] DEFAULT '{}',
  hourly_rate NUMERIC(12, 2) DEFAULT 0,
  contact_wa TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

---

## 2. Kebijakan Keamanan (Row Level Security - RLS)

Untuk mencegah kebocoran data sensitif (nilai margin studio dan kontak internal):

```sql
-- Aktifkan RLS di seluruh tabel
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.developer_roster ENABLE ROW LEVEL SECURITY;

-- 1. Akses Publik: Hanya boleh membaca konten halaman depan (site_content)
CREATE POLICY "Public Read Site Content" 
ON public.site_content 
FOR SELECT 
TO anon, authenticated 
USING (true);

-- 2. Akses Pengelola: Service role / Authenticated admin memiliki izin penuh
CREATE POLICY "Admin Full Access Site Content" 
ON public.site_content 
FOR ALL 
TO service_role 
USING (true);

CREATE POLICY "Admin Full Access Client Projects" 
ON public.client_projects 
FOR ALL 
TO service_role 
USING (true);

CREATE POLICY "Admin Full Access Developer Roster" 
ON public.developer_roster 
FOR ALL 
TO service_role 
USING (true);
```
