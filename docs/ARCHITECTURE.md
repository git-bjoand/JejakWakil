# JejakWakil — Arsitektur Sistem

## Gambaran Umum

```
User (Browser)
    │
    ▼
[Next.js Frontend] ←──────────────────────────────┐
    │  /api/search?q=nama                          │
    │  /api/politician/:id                         │
    ▼                                              │
[FastAPI Backend]                                  │
    │                                              │
    ├── Search Service                             │
    │   └── Query PostgreSQL                       │
    │                                              │
    ├── Scraping Service (saat data tidak ada/exp) │
    │   ├── KPU Scraper      → Profil dasar        │
    │   ├── KPK Scraper      → Kasus korupsi       │
    │   ├── LHKPN Scraper    → Harta kekayaan      │
    │   ├── DPR Scraper      → Kehadiran sidang     │
    │   └── News Service     → Google News RSS      │
    │                                              │
    ├── Gemini AI Service                          │
    │   ├── Generate summary (factual, zero-bias)  │
    │   └── Classify news sentiment                │
    │                                              │
    ├── PostgreSQL ←── Cache hasil scraping        │
    └── Redis      ←── Cache response API          │
                                                   │
    Data mengalir kembali ke Frontend ────────────┘
```

---

## 1. Alur Kerja & Strategi Caching (Dual-Layer Caching)

Untuk menyeimbangkan kecepatan akses (<500ms) dengan kepatuhan hukum (*rate limiting* server pemerintah), JejakWakil menerapkan strategi caching dua lapis:

1.  **Request Masuk**: User mencari nama politisi.
2.  **Lapis 1 (Redis)**: Sistem memeriksa in-memory Redis cache dengan TTL (Time-To-Live) 1 jam. Jika ada, data langsung dikembalikan (Response time ~50ms).
3.  **Lapis 2 (PostgreSQL)**: Jika cache Redis kosong, sistem mencari di database PostgreSQL.
    *   Jika data ditemukan dan berumur < 7 hari, data dikembalikan ke user dan di-caching kembali ke Redis.
    *   Jika data tidak ditemukan atau sudah kedaluwarsa (> 7 hari), sistem memicu **Scraping Pipeline**.
4.  **Scraping Pipeline (Cold Search)**: Data ditarik langsung dari sumber resmi. Data baru yang didapatkan diproses oleh Gemini AI, lalu disimpan ke PostgreSQL dan Redis secara bersamaan.

---

## 2. Etika Scraping (Ethical Scraping & Rate Limiting)

Untuk menjaga kelangsungan sistem dan menghindari pemblokiran IP oleh server target, sistem scraping dirancang secara etis:
*   **Kepatuhan Robots.txt**: Seluruh modul scraper secara terprogram memeriksa file `robots.txt` pada target domain sebelum melakukan ekstraksi data.
*   **Rate Limiting Terjadwal**: Pembatasan request maksimal 1 request per detik per domain.
*   **User-Agent Rotation**: Menggunakan header HTTP browser riil yang dirotasi guna menyamarkan scraper dari deteksi bot-blocker yang agresif.
*   **Fallback Graceful**: Jika server instansi (misal dpr.go.id) mengalami downtime, modul scraper terkait akan mengembalikan status *offline* tanpa menggagalkan modul informasi lainnya.

---

## 3. Algoritma Pencocokan Nama (Fuzzy Name Matching)

Nama politisi sering ditulis berbeda di berbagai database resmi (misalnya: *"H. Bambang Pacul, S.E."* di DPR, *"Bambang Wuryanto"* di LHKPN, dan *"Bambang Pacul"* di media). Untuk menghindari kesalahan pencocokan data hukum/kekayaan:
1.  **Normalisasi Teks**: Menghapus semua gelar keagamaan (Haji, Hj), gelar akademis (S.E., M.Si, Ph.D), spasi ganda, dan tanda baca.
2.  **String Distance Metric**: Menggunakan algoritma **Levenshtein Distance** untuk menghitung kemiripan nama hasil pencarian.
3.  **Ambiguity Resolution**: Jika rasio kecocokan di atas 85%, sistem menganggap entitas tersebut sama. Jika di bawah 85% namun di atas 60%, sistem akan memunculkan konfirmasi kecocokan manual pada panel admin.

---

## 4. LLM Guardrails & Factual Precision

Integrasi Gemini API dilengkapi dengan panduan ketat (*guardrails*) untuk mencegah halusinasi data politik:
*   **Zero-Opinion Constraint**: Prompt melarang keras penggunaan kata sifat subjektif, opini kualitatif, rating, atau rekomendasi pemilu.
*   **Context Pinning**: AI hanya diizinkan memproses data teks mentah yang dikirimkan oleh database backend. AI dilarang menggunakan basis pengetahuan eksternalnya untuk menjawab hal-hal di luar konteks masukan.
*   **Strict Factuality**: AI diinstruksikan untuk membalas dengan status "Tidak ada data resmi" jika input teks tidak memuat informasi pendukung yang cukup.

---

## 5. Struktur Database & Skema Tabel

### Tabel: `politicians`
| Kolom | Tipe | Keterangan |
|---|---|---|
| id | INT PK | Auto increment |
| name | VARCHAR | Nama lengkap ter-normalisasi |
| original_name | VARCHAR | Nama asli sesuai KPU |
| party | VARCHAR | Partai politik |
| position | VARCHAR | Jabatan legislatif saat ini |
| dapil | VARCHAR | Daerah pemilihan |
| period | VARCHAR | Periode jabatan (contoh: 2024-2029) |
| photo_url | VARCHAR | URL foto profil resmi |
| profile_data | JSON | Data KPU lengkap |
| lhkpn_data | JSON | Data riwayat harta e-LHKPN KPK |
| attendance_data | JSON | Data rekap kehadiran rapat DPR |
| legal_cases | JSON | Rekam jejak kasus KPK/MA |
| ai_summary | TEXT | Ringkasan objektif hasil olahan Gemini |
| last_updated | TIMESTAMP | Penanda waktu sinkronisasi terakhir |

---

## 6. API Endpoints

```
GET /api/search?q={nama}           → Mencari daftar politisi berbasis nama/dapil
GET /api/politician/{id}           → Mengembalikan detail profil lengkap
GET /api/politician/{id}/lhkpn     → Mengembalikan riwayat grafik harta
GET /api/politician/{id}/attendance → Mengembalikan statistik kehadiran
GET /api/politician/{id}/legal     → Mengembalikan riwayat rekam kasus
GET /api/politician/{id}/summary   → Mengembalikan ringkasan AI ter-guardrail
GET /api/news/{nama}               → Mengembalikan berita ter-klasifikasi sentimen
```
