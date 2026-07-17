# 📋 Peta Jalan Pengembangan — JejakWakil

Tandai tugas selesai dengan mengubah `[ ]` → `[x]`.
Urutan fase ini wajib diikuti: **UI dulu, backend kemudian.**

---

## ⚙️ Fase 0: Persiapan Infrastruktur

*Selesaikan ini sebelum menulis satu baris kode pun.*

- [ ] **PostgreSQL via Laragon** → ikuti [LARAGON_POSTGRES_GUIDE.md](LARAGON_POSTGRES_GUIDE.md)
  - [ ] Download binary PostgreSQL dan ekstrak ke `C:\laragon\bin\postgresql\pgsql\`
  - [ ] Aktifkan di Laragon → Start All → PostgreSQL jalan di port 5432
  - [ ] Buat database `jejakwakil` via terminal Laragon
- [ ] **Redis di Windows** → ikuti [REDIS_GUIDE.md](REDIS_GUIDE.md)
  - [ ] Download dan install Redis MSI dari GitHub tporadowski
  - [ ] Verifikasi: `redis-cli ping` → output `PONG`
- [ ] **Backend Python**
  - [ ] Masuk ke `backend/`, buat venv: `python -m venv venv`
  - [ ] Aktifkan: `venv\Scripts\activate`
  - [ ] Install dependencies: `pip install -r requirements.txt`
  - [ ] Install Playwright browser: `playwright install chromium`
  - [ ] Buat `backend/.env` dari template `.env.example`, isi `GEMINI_API_KEY`
  - [ ] Jalankan migrasi DB: `python -m app.core.init_db`
  - [ ] Verifikasi backend: `uvicorn app.main:app --reload --port 8000` → buka `/docs`
- [ ] **Frontend Node.js**
  - [ ] Masuk ke `frontend/`, install: `npm install`
  - [ ] Buat `frontend/.env.local` → isi `NEXT_PUBLIC_API_URL=http://localhost:8000`
  - [ ] Verifikasi: `npm run dev` → buka http://localhost:3000

---

## 🎨 Fase 1: Frontend UI (Prioritas Utama)

*Gunakan data hardcoded (mock data) dulu. Jangan tunggu backend selesai.*

### Halaman Beranda (`/`)
- [ ] Layout SearchBar dengan efek glassmorphism + debounce 300ms
- [ ] FilterPanel: dropdown Partai, Provinsi, Komisi DPR
- [ ] ResultList: grid kartu politisi (foto, nama, partai, dapil)
- [ ] State loading skeleton saat menunggu hasil

### Halaman Profil (`/politician/[slug]`)
- [ ] **BioCard**: foto, nama lengkap, partai, dapil, komisi, periode, sumber: KPU
- [ ] **LhkpnChart**: Recharts LineChart riwayat kekayaan 2019–2024 (sumbu Y dalam Miliar Rp)
- [ ] **AttendancePie**: Recharts PieChart persentase kehadiran sidang paripurna
- [ ] **LegalPanel**: daftar kasus hukum atau badge "Tidak ditemukan rekam kasus"
- [ ] **NewsSentimentCard**: 3 tab (Positif / Negatif / Netral) berisi kartu berita
- [ ] **AiSummary**: panel ringkasan 3 paragraf dengan label "Diringkas oleh Gemini AI"
- [ ] **State "sedang diproses"**: skeleton + progress indicator untuk cold search

### Halaman Tentang (`/about`)
- [ ] Deskripsi platform dan visi
- [ ] Profil Tim Panarawang (Ketua + 2 Anggota + Dosen Pembimbing)
- [ ] Disclaimer independensi dan landasan hukum UU KIP No. 14/2008
- [ ] Tautan sumber data resmi (KPU, KPK, DPR, MA)

---

## ⚙️ Fase 2: Backend API dengan Data Fixture

*Sambungkan frontend ke endpoint nyata, tapi masih pakai data fixture (JSON statis).*

- [ ] Endpoint `GET /api/search` → kembalikan list politisi dari fixture sesuai skema BioCard
- [ ] Endpoint `GET /api/politician/{slug}` → kembalikan profil lengkap dari fixture
- [ ] Endpoint `GET /api/politician/{slug}/status` → kembalikan `{status: "done"}` (untuk polling)
- [ ] Ganti mock data di frontend dengan fetch ke endpoint nyata
- [ ] Test integrasi: pastikan semua komponen UI render dengan data dari API

---

## 🕷️ Fase 3: Scraper & AI Integration

*Ganti data fixture dengan data real dari sumber resmi.*

### Scraper
- [ ] `dpr_scraper.py` — BeautifulSoup: profil DPR/KPU (nama, foto, partai, dapil, komisi)
- [ ] `lhkpn_scraper.py` — Playwright: riwayat kekayaan e-LHKPN KPK (2019–2024)
- [ ] `legal_scraper.py` — Playwright: kasus hukum dari Direktori Putusan MA
- [ ] `news_scraper.py` — Feedparser: 20 berita Google News RSS per politisi

### Perbaikan Arsitektur (Wajib untuk Stabilitas)
- [ ] **Rate limiting outbound**: tambahkan `time.sleep(random.uniform(1, 3))` di setiap scraper
- [ ] **Error handling per-scraper**: `try-except` agar satu sumber gagal tidak crash semua
- [ ] **Fuzzy name matching**: install `rapidfuzz`, implementasi matching nama antar sumber
- [ ] **Celery integration**: pindahkan scraping ke background task, bukan sync request

### Gemini AI
- [ ] `gemini_service.py` — wrapper Gemini API dengan system instruction guardrail
- [ ] Task 1: klasifikasi sentimen 20 berita → JSON `[{judul, sentimen}]`
- [ ] Task 2: generate ringkasan 3 paragraf objektif

---

## 🔗 Fase 4: Integrasi Akhir & Polish

- [ ] **Redis cache service**: implementasi `cache_service.py` (get/set/invalidate)
- [ ] **Celery worker**: pastikan background task berjalan dan polling status bekerja dari frontend
- [ ] **Health check endpoint**: update `/health` untuk cek PostgreSQL, Redis, dan koneksi ke sumber eksternal
- [ ] **Pre-populate script**: tulis `scripts/prepopulate.py` untuk mengisi DB dengan 30-50 politisi populer

---

## 🚀 Fase 5: Persiapan Demo Lomba

- [ ] Jalankan `python scripts/prepopulate.py` untuk isi 30+ politisi populer ke database
- [ ] Test end-to-end: search → profil → chart → berita → AI summary
- [ ] Verifikasi semua tautan sumber primer berfungsi
- [ ] Test offline: pastikan demo berjalan tanpa koneksi internet (semua data sudah di DB)
- [ ] Catat daftar 10 politisi yang akan didemonstrasikan ke juri
- [ ] Pastikan `GET /health` menunjukkan semua komponen `"ok"`

---

## 📊 Progress Keseluruhan

| Fase | Status | Estimasi |
|---|---|---|
| Fase 0: Infrastruktur | ⬜ Belum | 1-2 hari |
| Fase 1: Frontend UI | ⬜ Belum | 5-7 hari |
| Fase 2: Backend Fixture | ⬜ Belum | 2-3 hari |
| Fase 3: Scraper & AI | ⬜ Belum | 5-7 hari |
| Fase 4: Integrasi | ⬜ Belum | 2-3 hari |
| Fase 5: Demo Prep | ⬜ Belum | 1 hari |
