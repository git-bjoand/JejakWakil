# 🧠 Pilihan Teknologi & Alasan — JejakWakil

Dokumen ini menjelaskan **mengapa** setiap teknologi dipilih, alternatif yang dipertimbangkan, dan bagaimana keseluruhan stack membentuk sistem yang kohesif.

---

## 1. Arsitektur Hybrid: Mengapa Next.js + FastAPI?

JejakWakil menggunakan dua bahasa utama — TypeScript di frontend dan Python di backend. Ini bukan keputusan serampangan.

### Mengapa Python untuk backend?

Python adalah pilihan industri yang dominan untuk dua kebutuhan inti JejakWakil:

| Kebutuhan | Python | Node.js (Alternatif) |
|---|---|---|
| **Web Scraping** | BeautifulSoup, Playwright, Scrapy — ekosistem matang selama 15+ tahun | Cheerio tersedia, tapi ekosistemnya jauh lebih kecil |
| **AI Integration** | Google GenAI SDK, LangChain, Transformers — semua first-class support Python | SDK tersedia, tapi lebih terbatas |
| **Async I/O** | FastAPI berjalan di atas `asyncio` — cocok untuk scraping paralel | Bisa, tapi butuh ekosistem berbeda |

**Kesimpulan**: Memisahkan backend ke Python bukan overhead — ini adalah keputusan pragmatis yang menghemat waktu pengembangan secara signifikan.

### Mengapa FastAPI, bukan Django atau Flask?

| Kriteria | FastAPI | Django | Flask |
|---|---|---|---|
| **Performa** | Sangat cepat (async-native, setara Node.js) | Lebih lambat (sync-first) | Sedang |
| **Dokumentasi API** | Otomatis (Swagger UI di `/docs`) | Butuh library tambahan | Butuh library tambahan |
| **Async scraping** | Native `async/await` | Butuh workaround | Butuh workaround |
| **Kurva belajar** | Rendah (dekorator mirip Flask) | Tinggi (opinionated) | Rendah |
| **Cocok untuk MVP** | ✅ Ya | ⚠️ Overkill | ✅ Ya tapi kurang fitur |

---

## 2. Frontend: Next.js 14 (App Router)

### Mengapa Next.js, bukan React biasa atau Vue?

Halaman profil politisi harus bisa di-index oleh Google (SEO) agar platform benar-benar berguna sebagai referensi publik. React biasa (Create React App) adalah Single Page Application murni — kontennya tidak terbaca oleh mesin pencari.

Next.js memecahkan ini dengan **Server-Side Rendering (SSR)**: halaman dirender di server, HTML lengkap dikirim ke browser *dan* ke Google crawler.

**App Router (Next.js 13+)** dipilih atas Pages Router karena:
- Server Components — data fetching lebih sederhana tanpa `useEffect` berlebihan
- Nested layouts — header/sidebar tidak perlu di-render ulang saat navigasi
- Streaming — konten bisa ditampilkan bertahap saat data masih dimuat

### Library Pendukung Frontend

**Tailwind CSS** — bukan karena trend, tapi karena:
- Tidak ada CSS file terpisah yang perlu dikelola
- Dark mode toggle built-in (satu class `dark:`)
- Glassmorphism dan gradient bisa dibuat dengan utility class langsung

**Recharts** — untuk visualisasi LHKPN dan kehadiran:
- Library chart berbasis SVG yang responsive secara native
- Kompatibel dengan React dan TypeScript tanpa wrapper tambahan
- Alternatif (Chart.js, D3.js) lebih kompleks untuk kasus penggunaan yang sama

**Lucide React** — ikon SVG yang ringan dan konsisten. Alternatif (Font Awesome) lebih berat karena berbasis font.

---

## 3. Scraping Stack: BeautifulSoup + Playwright + Feedparser

Tiga library digunakan karena ada tiga *jenis* sumber data yang berbeda:

### BeautifulSoup4 (untuk situs statis)
- **Target**: `dpr.go.id`, `infopemilu.kpu.go.id`
- **Mengapa**: Situs ini menggunakan HTML statis — tidak ada JavaScript rendering. BS4 + `lxml` memproses HTML dalam milidetik.
- **Alternatif yang ditolak**: Playwright untuk situs statis = overkill, konsumsi memori jauh lebih besar.

### Playwright (untuk situs dinamis/SPA)
- **Target**: `elhkpn.kpk.go.id`, `putusan.mahkamahagung.go.id`
- **Mengapa**: Portal e-LHKPN memuat tabel kekayaan via AJAX setelah form pencarian diisi. BeautifulSoup tidak bisa membaca ini karena HTML awal tidak mengandung data yang dibutuhkan.
- **Risiko yang diakui**: Playwright lebih lambat (~3-8 detik per request), dan situs pemerintah kadang memiliki CAPTCHA atau anti-bot. **Solusi**: Siapkan fallback ke data PDF LHKPN yang sudah dipublikasikan.
- **Alternatif yang ditolak**: Selenium — lebih lambat dan setup lebih kompleks dari Playwright.

### Feedparser (untuk berita)
- **Target**: `https://news.google.com/rss/search?q={nama}+DPR`
- **Mengapa**: Google News menyediakan RSS Feed XML publik tanpa autentikasi. Feedparser memproses XML ini dalam <1 detik tanpa butuh browser.
- **Alternatif yang ditolak**: Scraping halaman Google News langsung — diblokir agresif oleh Google.

---

## 4. AI: Gemini 1.5 Flash

### Mengapa Gemini, bukan GPT-4 atau model lokal?

| Kriteria | Gemini 1.5 Flash | GPT-4o | Llama 3 Lokal |
|---|---|---|---|
| **Kualitas Bahasa Indonesia** | Sangat baik | Sangat baik | Cukup |
| **Harga** | $0.075/1M token input | $5/1M token input | $0 (tapi butuh GPU) |
| **Free Tier** | 1.500 request/hari | Tidak ada | - |
| **Latensi** | ~1-3 detik | ~2-5 detik | ~10-30 detik tanpa GPU |
| **Setup** | 1 library Python | 1 library Python | Install model 4-8GB |
| **Integrasi dengan GCP** | Native | Tidak | Tidak |

**Kesimpulan**: Untuk skala lomba dengan caching agresif (max 1 panggilan per politisi per 7 hari), biaya Gemini sangat tidak signifikan. Free tier saja sudah lebih dari cukup untuk development dan demo.

### Mengapa Versi Flash, bukan Pro?

- Flash dirancang untuk latensi rendah (~1 detik) dengan kualitas yang sangat baik untuk tugas summarization
- Pro lebih baik untuk tugas reasoning kompleks — tidak dibutuhkan di sini
- Flash 5× lebih murah dari Pro

### Mengapa AI tidak dijalankan lokal?

Menjalankan LLM lokal (Ollama + Llama 3) membutuhkan GPU yang layak. Tanpa GPU, inferensi bisa memakan 30-60 detik — jauh lebih lambat dari Gemini API. Selain itu, kualitas Bahasa Indonesia Llama 3 masih di bawah Gemini untuk tugas ringkasan formal.

---

## 5. Database: PostgreSQL + Redis

### Mengapa PostgreSQL, bukan MySQL atau MongoDB?

| Kriteria | PostgreSQL | MySQL | MongoDB |
|---|---|---|---|
| **JSONB support** | Native, dapat di-query dengan SQL | JSON support terbatas | Native |
| **Full-text search** | Built-in `tsvector` | Terbatas | Tersedia |
| **Keandalan** | Enterprise-grade | Enterprise-grade | Good |
| **Integrasi Laragon** | Bisa ditambahkan manual | Default | - |

PostgreSQL dipilih karena desain database JejakWakil menggunakan **JSONB columns** (untuk `lhkpn_data`, `news_data`, dll.) yang bisa di-query dengan SQL standar — ini lebih fleksibel dari schema kaku MySQL tanpa perlu pindah ke MongoDB sepenuhnya.

### Mengapa Redis untuk cache, bukan in-memory Python?

Cache in-memory Python (dict biasa) hilang saat server restart. Redis persist di disk dan bisa di-share antar instance server. Ini penting jika di masa depan backend di-scale dengan multiple workers (Celery + Gunicorn).

---

## 6. Task Queue: Celery

### Mengapa Celery diperlukan?

Cold search (scraping pertama kali) membutuhkan 10-30 detik. Tanpa task queue, HTTP request dari frontend akan timeout menunggu proses ini selesai.

Celery memungkinkan:
1. Backend langsung merespons: `{"status": "processing", "task_id": "..."}`
2. Scraping berjalan di background worker terpisah
3. Frontend polling `GET /api/politician/{slug}/status` setiap 2 detik
4. Saat selesai, frontend render data lengkap

Redis juga digunakan sebagai **Celery broker** — satu layanan, dua fungsi.

---

## 7. Ringkasan Keputusan Arsitektur

| Keputusan | Pilihan | Alasan Utama |
|---|---|---|
| Backend language | Python | Ekosistem scraping + AI terbaik |
| Backend framework | FastAPI | Async native + auto Swagger |
| Frontend framework | Next.js 14 | SSR untuk SEO + App Router |
| Scraping statis | BeautifulSoup4 + lxml | Cepat, ringan |
| Scraping dinamis | Playwright | Satu-satunya yang bisa handle SPA |
| Berita | Feedparser | RSS feed = gratis, tanpa block |
| AI | Gemini 1.5 Flash | Free tier cukup, Bahasa Indonesia terbaik |
| Database | PostgreSQL | JSONB + SQL = fleksibel + powerful |
| Cache | Redis | Sub-50ms, persist, double fungsi sebagai Celery broker |
| Task queue | Celery | Background jobs, tidak memblokir UI |
| CSS | Tailwind CSS | Dark mode + rapid development |
| Charts | Recharts | React-native, responsive, TypeScript support |
