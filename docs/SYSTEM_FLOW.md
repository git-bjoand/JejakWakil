# 🔄 System Flow — JejakWakil

Dokumen ini menjelaskan alur teknis internal sistem: dari request masuk hingga data ditampilkan ke user, termasuk state machine caching dan pipeline scraping.

---

## 1. Request Lifecycle — Gambaran Umum

```
Browser                Next.js              FastAPI            Redis         PostgreSQL    Celery
   │                      │                    │                 │               │            │
   ├─ GET /politician ────►│                   │                 │               │            │
   │   /puan-maharani      │                   │                 │               │            │
   │                       ├─ fetch() ────────►│                 │               │            │
   │                       │                   ├─ GET cache ────►│               │            │
   │                       │                   │                 │               │            │
   │ ════ SKENARIO A: CACHE HIT (< 50ms) ══════════════════════════════════════════════════  │
   │                       │                   │◄─ HIT: data ───┤               │            │
   │                       │◄─ JSON response ──┤                 │               │            │
   │◄─ Render halaman ─────┤                   │                 │               │            │
   │                       │                   │                 │               │            │
   │ ════ SKENARIO B: DB HIT (< 500ms) ════════════════════════════════════════════════════  │
   │                       │                   │◄─ MISS ────────┤               │            │
   │                       │                   ├─ SELECT * ─────────────────────►│           │
   │                       │                   │◄─ row (fresh) ──────────────────┤           │
   │                       │                   ├─ SET cache ────►│               │            │
   │                       │◄─ JSON response ──┤                 │               │            │
   │◄─ Render halaman ─────┤                   │                 │               │            │
   │                       │                   │                 │               │            │
   │ ════ SKENARIO C: COLD SEARCH (15-30 detik di background) ═════════════════════════════  │
   │                       │                   │◄─ MISS ────────┤               │            │
   │                       │                   │◄─ NOT FOUND ───────────────────┤           │
   │                       │                   ├─ enqueue task ──────────────────────────────►
   │                       │◄─ 202 Accepted ───┤ {task_id:...}  │               │            │
   │◄─ Show loading UI ────┤                   │                 │               │            │
   │                       │                   │                 │               │   Scraping │
   │   (polling every 2s)  │                   │                 │               │   Gemini   │
   │                       ├─ GET /status ─────►│                │               │   INSERT   │
   │                       │◄─ {status:done} ──┤                │               │            │
   │                       ├─ fetch() ────────►│                 │               │            │
   │                       │◄─ JSON response ──┤ (dari DB/cache) │               │            │
   │◄─ Render halaman ─────┤                   │                 │               │            │
```

---

## 2. State Machine: Cache & Data Freshness

Setiap request profil melewati state machine berikut:

```
                    ┌─────────────────────────────────┐
                    │         REQUEST MASUK            │
                    └────────────────┬────────────────┘
                                     │
                                     ▼
                    ┌─────────────────────────────────┐
                    │   CEK REDIS                      │
                    │   Key: politician:profile:{slug} │
                    └────────────────┬────────────────┘
                                     │
                   ┌─────────────────┴──────────────────┐
                   ▼                                      ▼
            [HIT & TTL > 0]                          [MISS atau expired]
                   │                                      │
                   ▼                                      ▼
         RETURN JSON (<50ms)         ┌─────────────────────────────────┐
                                     │   CEK POSTGRESQL                 │
                                     │   WHERE slug = ?                 │
                                     └────────────────┬────────────────┘
                                                      │
                              ┌───────────────────────┴──────────────────────┐
                              ▼                                                ▼
                    [Ada & last_updated < 7 hari]              [Tidak ada atau > 7 hari]
                              │                                                │
                              ▼                                                ▼
                    PUSH ke Redis (TTL 1 jam)              ENQUEUE Celery Task
                    RETURN JSON (<500ms)                   RETURN 202 + task_id
                                                                    │
                                                                    ▼
                                                    ┌───────────────────────────────┐
                                                    │       CELERY WORKER           │
                                                    │  (background, non-blocking)   │
                                                    └───────────────┬───────────────┘
                                                                    │
                                                   ┌────────────────┼────────────────┐
                                                   ▼                ▼                ▼
                                           BS4 Scraper      Playwright         Feedparser
                                           (DPR/KPU)        (LHKPN + MA)      (Google News)
                                                   └────────────────┼────────────────┘
                                                                    │
                                                                    ▼
                                                    ┌───────────────────────────────┐
                                                    │       GEMINI AI               │
                                                    │  - Klasifikasi sentimen       │
                                                    │  - Generate ringkasan         │
                                                    └───────────────┬───────────────┘
                                                                    │
                                                                    ▼
                                                    INSERT/UPDATE PostgreSQL
                                                    SET Redis Cache (TTL 1 jam)
                                                    UPDATE task status → "done"
```

---

## 3. Scraping Pipeline — Detail Per Sumber

### 3.1 Alur Scraper DPR/KPU (BeautifulSoup)

```
INPUT: nama politisi (string)
    │
    ├─ GET https://dpr.go.id/anggota/search?q={nama}
    │   Headers: {User-Agent: random, Accept-Language: id}
    │   Delay: random.uniform(1, 3) detik
    │
    ├─ Parse HTML dengan lxml
    │   ├─ Cari selector: .anggota-list-item atau equivalent
    │   └─ Ambil: nama resmi, slug halaman detail
    │
    ├─ GET https://dpr.go.id/anggota/detail/{id}
    │   └─ Ambil: foto_url, partai, dapil, komisi, periode, pendidikan
    │
    ├─ GET https://infopemilu.kpu.go.id/... (cross-reference)
    │   └─ Validasi nama resmi KPU (untuk fuzzy matching)
    │
    ├─ try/except ScraperError:
    │   └─ return {"profile_data": None, "error": "dpr_scraper_failed"}
    │
OUTPUT: dict profil dasar atau None jika gagal
```

### 3.2 Alur Scraper e-LHKPN (Playwright)

```
INPUT: nama resmi politisi
    │
    ├─ Launch Chromium headless
    ├─ goto https://elhkpn.kpk.go.id/portal/user/search
    ├─ fill input#nama → nama politisi
    ├─ click button[type=submit]
    ├─ wait_for_selector("table.hasil-lhkpn", timeout=10000)
    │
    ├─ Jika CAPTCHA terdeteksi:
    │   └─ raise CaptchaError → fallback ke data PDF statis
    │
    ├─ Parse tabel hasil:
    │   └─ Loop per baris → ambil tahun + total_harta
    │
    ├─ Tutup browser
    │
    ├─ try/except PlaywrightError:
    │   └─ return {"lhkpn_data": None, "error": "lhkpn_scraper_failed"}
    │
OUTPUT: list [{tahun, total_harta}] atau None
```

### 3.3 Alur Google News Parser (Feedparser)

```
INPUT: nama politisi + jabatan (string)
    │
    ├─ query = urllib.parse.quote(f"{nama} DPR")
    ├─ url = f"https://news.google.com/rss/search?q={query}&hl=id&gl=ID"
    │
    ├─ feed = feedparser.parse(url)
    ├─ entries = feed.entries[:20]
    │
    ├─ Untuk setiap entry:
    │   ├─ ambil: title, link, published, source.title
    │   └─ filter: skip jika nama tidak muncul di title/summary
    │
OUTPUT: list [{judul, link, tanggal, media}] (maks 20 item)
```

### 3.4 Alur Gemini AI Processing

```
INPUT: semua data mentah dari ketiga scraper
    │
    ├─ TASK 1: Klasifikasi Sentimen Berita
    │   ├─ Prompt: daftar 20 judul berita
    │   ├─ System instruction: guardrail zero-opinion
    │   └─ Output: JSON [{judul, sentimen: "POSITIF"|"NEGATIF"|"NETRAL"}]
    │
    ├─ TASK 2: Ringkasan Profil Objektif
    │   ├─ Prompt: data profil + LHKPN + kehadiran + kasus hukum
    │   ├─ System instruction: guardrail zero-opinion
    │   └─ Output: 3 paragraf plain text
    │
    ├─ try/except GeminiError:
    │   └─ return {"ai_summary": None, "news_data": raw_news_tanpa_sentimen}
    │
OUTPUT: {news_data_dengan_sentimen, ai_summary}
```

---

## 4. Health Check System Flow

```
GET /health
    │
    ├─ Cek PostgreSQL: SELECT 1
    │   ├─ OK → {"database": "ok"}
    │   └─ Error → {"database": "error", "detail": "..."}
    │
    ├─ Cek Redis: PING
    │   ├─ PONG → {"redis": "ok"}
    │   └─ Error → {"redis": "error"}
    │
    ├─ Cek sumber eksternal (non-blocking, timeout 3 detik):
    │   ├─ HEAD https://dpr.go.id → {"dpr_source": "ok"|"unreachable"}
    │   └─ HEAD https://elhkpn.kpk.go.id → {"lhkpn_source": "ok"|"unreachable"}
    │
OUTPUT:
{
  "status": "ok"|"degraded"|"error",
  "database": "ok",
  "redis": "ok",
  "dpr_source": "ok",
  "lhkpn_source": "unreachable",   ← degraded, tapi sistem masih jalan
  "timestamp": "2026-07-17T08:00:00Z"
}
```

---

## 5. Scope Ekspansi — Desain untuk Masa Depan

Database dirancang untuk mendukung ekspansi ke level legislatif lain tanpa mengubah skema:

```sql
-- Field tambahan di tabel politicians untuk ekspansi:
level VARCHAR(20) DEFAULT 'dpr',
-- Nilai: 'dpr' | 'dpd' | 'menteri' | 'dprd_provinsi'

-- Index tambahan:
CREATE INDEX idx_politicians_level ON politicians (level);
```

### Roadmap Ekspansi

```
MVP (sekarang):
└── DPR RI (580 anggota)
    └── Scraper: dpr.go.id + infopemilu.kpu.go.id

V2 (setelah lomba, jika dikembangkan):
├── DPD RI (136 anggota)
│   └── Scraper: dpd.go.id (struktur relatif stabil)
└── Kabinet/Menteri (~50 orang)
    └── Scraper: setkab.go.id

V3 (jangka panjang):
└── DPRD Provinsi (~2.700 anggota, 34 provinsi)
    └── ⚠️ Setiap provinsi punya website berbeda
    └── Solusi: gunakan data KPU sebagai single source of truth

TIDAK DIREKOMENDASIKAN:
└── DPRD Kabupaten/Kota (~23.000 anggota)
    └── ❌ 514 website dengan struktur berbeda, tidak reliable
```

### Keuntungan Desain yang Sudah Ada

Karena menggunakan:
- Field `level` di database
- Slug unik per politisi (`dpr-puan-maharani`, `dpd-sultan-bachtiar`, dst.)
- Scraper modular per sumber

Menambah support DPD/Menteri di V2 hanya butuh:
1. Tulis scraper baru (`dpd_scraper.py`, `menteri_scraper.py`)
2. Tambah filter `level` di `/api/search`
3. Tidak ada perubahan di frontend, schema DB, atau Redis

---

## 6. Error Handling Matrix

| Komponen Gagal | Dampak ke User | Respons Sistem |
|---|---|---|
| Redis down | Semua request lebih lambat | Langsung query PostgreSQL, log warning |
| PostgreSQL down | Tidak bisa tampilkan apapun | 503 error + pesan "Server sedang dalam pemeliharaan" |
| dpr.go.id unreachable | Profil dasar kosong | Tampilkan data dari DB terakhir jika ada |
| e-LHKPN KPK unreachable | Section LHKPN kosong | Tampilkan pesan "Data tidak tersedia saat ini" |
| Gemini API error | Tidak ada ringkasan AI | Tampilkan berita mentah tanpa klasifikasi sentimen |
| Celery worker mati | Cold search tidak pernah selesai | Frontend timeout setelah 60 detik, tampilkan error |
