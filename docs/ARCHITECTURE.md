# 🏗️ Arsitektur Sistem — JejakWakil

Dokumen ini menjelaskan rancangan arsitektur sistem JejakWakil secara lengkap: topologi komponen, alur data, strategi caching, desain UI/UX, dan spesifikasi modul scraper & AI.

---

## 1. Topologi Sistem

```
                      ┌─────────────────────────┐
                      │      User (Browser)      │
                      └────────────┬────────────┘
                                   │ HTTP
                                   ▼
                      ┌─────────────────────────┐
                      │   Next.js Frontend       │
                      │   localhost:3000          │
                      └────────────┬────────────┘
                                   │ REST API (JSON)
                                   ▼
                      ┌─────────────────────────┐
                      │   FastAPI Backend         │
                      │   localhost:8000          │
                      └──────┬──────┬────────────┘
                             │      │
               ┌─────────────▼─┐  ┌▼──────────────────┐
               │  Redis (6379) │  │  PostgreSQL (5432) │
               │  Cache 1 Jam  │  │  Permanen 7 Hari   │
               └───────────────┘  └───────────────────┘
                                           │
                              ┌────────────▼────────────┐
                              │     Celery Worker        │
                              │   (Async Task Queue)     │
                              └────────────┬────────────┘
                                           │
               ┌───────────────────────────┼────────────────────────────┐
               │                           │                            │
     ┌─────────▼──────────┐   ┌────────────▼──────────┐   ┌────────────▼──────────┐
     │  BeautifulSoup4     │   │  Playwright (Headless) │   │  Feedparser (RSS)     │
     │  dpr.go.id          │   │  elhkpn.kpk.go.id      │   │  Google News RSS      │
     │  infopemilu.kpu.go  │   │  putusan.mahkamahagung │   │  (20 berita/politisi) │
     └────────────────────┘   └───────────────────────┘   └───────────────────────┘
                                           │
                              ┌────────────▼────────────┐
                              │     Gemini 1.5 Flash     │
                              │  - Klasifikasi sentimen  │
                              │  - Ringkasan 3 paragraf  │
                              └─────────────────────────┘
```

---

## 2. Alur Data & Strategi Caching Tiga Lapis

Setiap request profil politisi melewati tiga lapis pengecekan sebelum memicu scraping:

```
User Request: "Profil Puan Maharani"
        │
        ▼
┌───────────────────────────────────────┐
│ Lapis 1: Cek Redis Cache (TTL 1 Jam) │
│ Key: politician:profile:{slug}        │
└───────────────────────────────────────┘
        │                  │
      HIT ✅              MISS ❌
        │                  │
        ▼                  ▼
  Kembalikan         ┌───────────────────────────────────────┐
  data <50ms         │ Lapis 2: Cek PostgreSQL (TTL 7 Hari)  │
                     │ WHERE slug = ? AND last_updated > ?    │
                     └───────────────────────────────────────┘
                             │                  │
                          HIT ✅              MISS ❌
                             │                  │
                             ▼                  ▼
                       Push ke Redis      ┌─────────────────────────────┐
                       Kembalikan         │ Lapis 3: Scraper Pipeline   │
                       data <500ms        │ (Celery async background)   │
                                          └─────────────────────────────┘
                                                    │
                         ┌──────────────────────────┼──────────────────────┐
                         ▼                          ▼                      ▼
               Scrape DPR/KPU             Scrape e-LHKPN          Scrape MA & News
               (BeautifulSoup)            (Playwright)             (BS4 + Feedparser)
                         │                          │                      │
                         └──────────────────────────┴──────────────────────┘
                                                    │
                                                    ▼
                                          Gemini AI Processing
                                          - Klasifikasi sentimen berita
                                          - Generate ringkasan objektif
                                                    │
                                                    ▼
                                    Simpan ke PostgreSQL & Redis
                                    Kirim notifikasi ke Frontend
```

### Detail Teknis Caching:

| Layer | Teknologi | TTL | Key Format | Kapasitas |
|---|---|---|---|---|
| L1 In-Memory | Redis | 1 Jam | `politician:profile:{slug}` | ~10MB/politisi (JSON) |
| L2 Persistent | PostgreSQL | 7 Hari | `politicians.last_updated` | Unlimited |
| L3 Fallback | Scraper | On-demand | - | Bergantung sumber eksternal |

---

## 3. Komponen Frontend (Next.js 14 App Router)

### Halaman & Komponen Utama

```
src/
├── app/
│   ├── page.tsx                  ← Halaman Beranda (Search)
│   ├── politician/
│   │   └── [slug]/page.tsx       ← Halaman Profil Politisi
│   └── about/page.tsx            ← Halaman Tentang Platform
│
└── components/
    ├── ui/
    │   ├── SearchBar.tsx          ← Input + debounce 300ms
    │   ├── FilterPanel.tsx        ← Dropdown Partai/Dapil/Komisi
    │   └── ResultCard.tsx         ← Kartu hasil pencarian
    └── profile/
        ├── BioCard.tsx            ← Identitas dasar (foto, partai, dapil)
        ├── LhkpnChart.tsx         ← Recharts LineChart tren kekayaan
        ├── AttendancePie.tsx      ← Recharts PieChart kehadiran sidang
        ├── LegalPanel.tsx         ← Kasus hukum KPK/MA
        ├── NewsSentimentCard.tsx  ← Berita terkelompok per sentimen
        └── AiSummary.tsx          ← Panel ringkasan Gemini AI
```

### Strategi Data Fetching

- **Search & Filter**: Client-side fetch dengan debounce 300ms → `GET /api/search`
- **Halaman Profil**: Server Component SSR → `GET /api/politician/{slug}` (SEO-friendly)
- **Cold Search**: Polling setiap 2 detik selama scraping berlangsung di background

---

## 4. Komponen Backend (FastAPI)

### Struktur Routes

| Endpoint | Method | Fungsi |
|---|---|---|
| `/api/search` | GET | Cari politisi by nama + filter |
| `/api/politician/{slug}` | GET | Ambil profil lengkap |
| `/api/politician/{slug}/status` | GET | Cek status proses scraping |
| `/api/news/{slug}` | GET | Ambil berita terbaru |
| `/health` | GET | Health check semua komponen |

### Struktur Services

```
app/services/
├── cache_service.py       ← Redis get/set/invalidate
├── politician_service.py  ← Orkestrasi: cache → DB → scraper
├── gemini_service.py      ← Wrapper Gemini API + guardrails
└── scrapers/
    ├── dpr_scraper.py     ← BeautifulSoup: profil DPR/KPU
    ├── lhkpn_scraper.py   ← Playwright: e-LHKPN KPK
    ├── legal_scraper.py   ← Playwright: Direktori Putusan MA
    └── news_scraper.py    ← Feedparser: Google News RSS
```

---

## 5. Modul Scraper — Spesifikasi Detail

### 5.1 DPR/KPU Scraper (BeautifulSoup)
- **Target**: `dpr.go.id` + `infopemilu.kpu.go.id`
- **Metode**: `httpx` async GET + `lxml` parser
- **Data**: Nama, foto, partai, dapil, komisi, jabatan, pendidikan
- **Rate limiting**: Jeda 1-3 detik antar request (random)
- **Fallback**: Jika gagal → `profile_data = None`, tampilkan placeholder

### 5.2 e-LHKPN Scraper (Playwright)
- **Target**: `elhkpn.kpk.go.id`
- **Metode**: Headless Chromium → isi form pencarian → tunggu tabel AJAX → baca data
- **Data**: Riwayat total kekayaan per tahun (2019–2024)
- **Risiko**: CAPTCHA, perubahan HTML — butuh fallback ke data PDF statis
- **Fallback**: Jika Playwright gagal → `lhkpn_data = null`, tampilkan "Data tidak tersedia saat ini"

### 5.3 Putusan MA Scraper (Playwright)
- **Target**: `putusan.mahkamahagung.go.id`
- **Metode**: Headless browser → input nama → baca hasil putusan
- **Data**: Nomor perkara, jenis kasus, tahun, amar putusan
- **Fallback**: Jika kosong → tampilkan "Tidak ditemukan rekam kasus"

### 5.4 Google News Parser (Feedparser)
- **Target**: `https://news.google.com/rss/search?q={nama}+DPR&hl=id&gl=ID`
- **Metode**: Parse XML/RSS → ambil 20 item teratas → filter berdasarkan relevansi nama
- **Data**: Judul, link, tanggal terbit, media sumber
- **Kecepatan**: ~0.5 detik (tidak memerlukan browser)

---

## 6. Gemini AI Guardrails Engine

### System Instruction (Guardrail Prompt)

```
[SYSTEM INSTRUCTION]
Anda adalah asisten AI netral untuk portal transparansi data publik Indonesia.
Tugas Anda adalah merangkum dan mengklasifikasikan informasi berdasarkan
data yang disediakan.

ATURAN KETAT — WAJIB DIPATUHI:
1. HANYA gunakan informasi dari konteks yang diberikan. Jangan beropini atau berasumsi.
2. DILARANG KERAS memberikan penilaian moral, skor integritas, rating, label,
   atau kata sifat subjektif (contoh: "koruptor", "dermawan", "kinerja buruk").
3. Untuk klasifikasi sentimen berita: gunakan HANYA label [POSITIF], [NEGATIF],
   atau [NETRAL] berdasarkan tone berita — BUKAN berdasarkan penilaian Anda.
4. Tulis ringkasan dalam bahasa Indonesia yang baku, formal, dan objektif.
5. Jika data tidak tersedia, tulis: "Informasi tidak memuat data resmi terkait hal ini."
```

### Task 1: Klasifikasi Sentimen Berita
- **Input**: Daftar 20 judul + snippet berita
- **Output**: JSON array `[{judul, sentimen: "POSITIF"|"NEGATIF"|"NETRAL"}]`
- **Biaya per request**: ~1.500 token → ~$0.0001

### Task 2: Ringkasan Profil Objektif
- **Input**: Semua data profil (identitas, LHKPN, kehadiran, kasus hukum)
- **Output**: 3 paragraf (Latar Belakang, Rekam Kinerja, Rekam Integritas)
- **Biaya per request**: ~2.000 token → ~$0.00015
- **Frekuensi**: Maks 1× per politisi per 7 hari

---

## 7. Skema Database PostgreSQL

### Tabel Utama: `politicians`

```sql
CREATE TABLE politicians (
    id              SERIAL PRIMARY KEY,
    slug            VARCHAR(255) UNIQUE NOT NULL,   -- URL-friendly key: "puan-maharani"
    name            VARCHAR(255) NOT NULL,
    original_name   VARCHAR(255) NOT NULL,           -- Nama resmi sesuai KPU
    party           VARCHAR(100),
    position        VARCHAR(150),
    dapil           VARCHAR(150),
    province        VARCHAR(100),
    commission      VARCHAR(50),                     -- Komisi I - XI
    period          VARCHAR(50),
    photo_url       VARCHAR(500),
    profile_data    JSONB,    -- Riwayat hidup, pendidikan, sumber: KPU/DPR
    lhkpn_data      JSONB,    -- [{tahun, total_harta, rincian}]
    attendance_data JSONB,    -- {total_rapat, hadir, izin, alpa, persentase}
    legal_cases     JSONB,    -- [{nomor_perkara, jenis, tahun, amar}]
    news_data       JSONB,    -- [{judul, link, sentimen, tanggal, media}]
    ai_summary      TEXT,     -- 3 paragraf hasil Gemini
    last_scraped    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_updated    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index untuk pencarian teks cepat
CREATE INDEX idx_politicians_name  ON politicians (name);
CREATE INDEX idx_politicians_slug  ON politicians (slug);
CREATE INDEX idx_politicians_party ON politicians (party);
CREATE INDEX idx_politicians_dapil ON politicians (dapil);

-- Full-text search (opsional, untuk fuzzy matching)
CREATE INDEX idx_politicians_fts
    ON politicians USING gin(to_tsvector('indonesian', name));
```

---

## 8. Gap Arsitektur & Status Implementasi

| Komponen | Status | Catatan |
|---|---|---|
| FastAPI skeleton + CORS | ✅ Selesai | `main.py`, routes dasar |
| Celery async task queue | ⚠️ Belum diintegrasikan | Ada di requirements.txt |
| Scraper KPK dasar | ⚠️ Parsial | `kpk_scraper.py`, `lhkpn_scraper.py` |
| Scraper DPR/KPU | ❌ Belum ada | |
| Scraper MA | ❌ Belum ada | |
| Google News feedparser | ❌ Belum ada | |
| Gemini service + guardrail | ❌ Belum ada | |
| Redis cache service | ❌ Belum ada | |
| Fuzzy name matching | ❌ Belum ada | Gunakan `rapidfuzz` |
| Rate limiting outbound | ❌ Belum ada | `time.sleep` random 1-3 detik |
| Frontend halaman Beranda | ❌ Belum ada | Prioritas 1 |
| Frontend halaman Profil | ❌ Belum ada | Prioritas 2 |
| Frontend halaman Tentang | ❌ Belum ada | Prioritas 3 |
| Pre-populate script demo | ❌ Belum ada | Kritis untuk demo lomba |

---

## 9. Estimasi Biaya Operasional

| Komponen | Skala Demo (30 politisi) | Skala Penuh (580 politisi) |
|---|---|---|
| Gemini 1.5 Flash | **$0.008** (~Rp 130) | **$0.21** (~Rp 3.400) |
| PostgreSQL (Supabase free) | **$0** | **$0** |
| Redis (Upstash free) | **$0** | **$0** |
| Hosting Backend (Render free) | **$0** | **$0** |
| Hosting Frontend (Vercel free) | **$0** | **$0** |
| **Total** | **~Rp 130** | **~Rp 3.400/siklus 7 hari** |

> Gemini hanya dipanggil 1× per politisi per 7 hari, berapapun jumlah user yang mengakses.
