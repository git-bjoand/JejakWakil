# 🔗 Panduan Integrasi Frontend & Backend — JejakWakil

Dokumen ini menjelaskan bagaimana Next.js (frontend) dan FastAPI (backend) berkomunikasi, pola pemanggilan API, dan cara mengelola state untuk cold search yang berjalan di background.

---

## 1. Komunikasi Frontend ↔ Backend

Next.js dan FastAPI berkomunikasi via **REST API** over HTTP. Semua response dalam format JSON.

```
┌────────────────────┐   HTTP Request (JSON)   ┌────────────────────┐
│  Next.js Frontend  │ ──────────────────────► │  FastAPI Backend   │
│  localhost:3000    │ ◄────────────────────── │  localhost:8000    │
└────────────────────┘   HTTP Response (JSON)  └────────────────────┘
```

### Kenapa Perlu CORS?

Browser memblokir request dari port yang berbeda secara default (Same-Origin Policy). Karena frontend di port `3000` dan backend di port `8000`, perlu dikonfigurasi CORS di FastAPI.

Konfigurasi ini sudah ada di [`backend/app/main.py`](../backend/app/main.py):
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,  # ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 2. Daftar Endpoint API

| Endpoint | Method | Parameter | Fungsi |
|---|---|---|---|
| `/api/search` | GET | `q`, `party`, `province`, `commission` | Cari politisi |
| `/api/politician/{slug}` | GET | - | Ambil profil lengkap |
| `/api/politician/{slug}/status` | GET | - | Cek status scraping task |
| `/api/news/{slug}` | GET | - | Ambil berita terbaru |
| `/health` | GET | - | Cek status semua komponen |

### Contoh Response: `/api/politician/{slug}`

```json
{
  "slug": "puan-maharani",
  "name": "Puan Maharani",
  "party": "PDI Perjuangan",
  "dapil": "Jawa Tengah V",
  "commission": "Pimpinan DPR",
  "period": "2024-2029",
  "photo_url": "https://...",
  "profile_data": { "pendidikan": "...", "tempat_lahir": "..." },
  "lhkpn_data": [
    {"tahun": 2024, "total_harta": 27500000000},
    {"tahun": 2023, "total_harta": 25000000000}
  ],
  "attendance_data": {
    "total_rapat": 120, "hadir": 105, "izin": 10, "alpa": 5,
    "persentase": 87.5
  },
  "legal_cases": [],
  "news_data": [
    {"judul": "...", "link": "...", "sentimen": "NETRAL", "tanggal": "..."}
  ],
  "ai_summary": "Puan Maharani merupakan anggota DPR RI...",
  "last_scraped": "2026-07-17T08:00:00Z",
  "source_urls": {
    "profile": "https://dpr.go.id/...",
    "lhkpn": "https://elhkpn.kpk.go.id/...",
    "news": "https://news.google.com/..."
  }
}
```

---

## 3. Pola Pemanggilan API dari Frontend

### 3.1 Fetch di Server Component (halaman profil — SSR)

```typescript
// frontend/src/app/politician/[slug]/page.tsx
async function getPolitician(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/politician/${slug}`,
    { next: { revalidate: 3600 } }  // re-fetch setiap 1 jam
  );
  if (!res.ok) return null;
  return res.json();
}

export default async function PoliticianPage({ params }) {
  const data = await getPolitician(params.slug);
  if (!data) return <NotFound />;
  return <ProfileView data={data} />;
}
```

### 3.2 Fetch di Client Component (search bar — CSR dengan debounce)

```typescript
// frontend/src/components/ui/SearchBar.tsx
"use client";
import { useState, useEffect } from "react";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query.length < 2) return;
    
    const timeout = setTimeout(async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/search?q=${query}`
      );
      const data = await res.json();
      setResults(data);
    }, 300); // debounce 300ms

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Ketik nama anggota DPR..."
    />
  );
}
```

---

## 4. Menangani Cold Search (Scraping di Background)

Saat user mencari politisi yang belum ada di database, backend menjalankan scraping sebagai background task. Frontend perlu menangani state ini.

### Alur Cold Search

```
Frontend                    Backend                  Celery Worker
    │                          │                          │
    ├─ GET /api/politician/x ─►│                          │
    │                          ├─ Cek Redis: MISS         │
    │                          ├─ Cek DB: MISS            │
    │                          ├─ Kirim task ke Celery ──►│
    │◄─ 202: {status:"loading",─┤                          │ Scraping...
    │         task_id: "abc"}   │                          │ Gemini...
    │                          │                          │ Simpan ke DB
    ├─ GET /api/politician/x ─►│                          │
    │  /status?task_id=abc      │                          │
    │◄─ {status:"loading"} ────┤                          │
    │                          │                          │
    ├─ GET /api/politician/x ─►│                          │
    │  /status?task_id=abc      │                          │
    │◄─ {status:"done"} ───────┤                          │
    │                          │                          │
    ├─ GET /api/politician/x ─►│                          │
    │◄─ 200: {data lengkap} ───┤                          │
```

### Implementasi Polling di Frontend

```typescript
// frontend/src/hooks/usePoliticianData.ts
"use client";
import { useState, useEffect } from "react";

export function usePoliticianData(slug: string) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState<"loading" | "processing" | "done" | "error">("loading");

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`/api/politician/${slug}`);
      
      if (res.status === 202) {
        // Data belum ada, sedang diproses di background
        const { task_id } = await res.json();
        setStatus("processing");
        pollStatus(slug, task_id);
        return;
      }
      
      if (res.ok) {
        setData(await res.json());
        setStatus("done");
      }
    }

    async function pollStatus(slug: string, taskId: string) {
      const interval = setInterval(async () => {
        const res = await fetch(`/api/politician/${slug}/status?task_id=${taskId}`);
        const { status } = await res.json();
        
        if (status === "done") {
          clearInterval(interval);
          fetchData(); // Fetch data lengkap sekarang
        }
      }, 2000); // cek setiap 2 detik
    }

    fetchData();
  }, [slug]);

  return { data, status };
}
```

---

## 5. Keamanan Kredensial

### File `.env` — Jangan Pernah Di-commit ke Git

Dua file environment dibutuhkan:

**`backend/.env`** (sudah di `.gitignore`):
```env
DATABASE_URL=postgresql://postgres:@localhost:5432/jejakwakil
REDIS_URL=redis://localhost:6379
GEMINI_API_KEY=api_key_rahasia_kamu
CORS_ORIGINS=["http://localhost:3000"]
```

**`frontend/.env.local`** (sudah di `.gitignore`):
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Sebagai referensi untuk anggota tim, ada file contoh:
- `backend/.env.example` — berisi nama variabel tanpa nilai sensitif
- `frontend/.env.example` — sama

### Python Virtual Environment

Virtual environment (`venv/`) mengisolasi library Python agar tidak bentrok antar proyek. Folder ini sudah ada di `.gitignore` karena ukurannya besar dan tidak perlu di-sync ke Git.

Setiap anggota tim yang baru clone repo perlu membuat `venv` sendiri:
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

---

## 6. Urutan Pengembangan yang Disarankan

Ikuti urutan ini agar tidak membuang waktu:

### Fase 1 — UI Frontend dengan Mock Data (Minggu 1-2)
> Tujuan: Selesaikan tampilan, validasi kebutuhan data dari frontend

- [ ] Buat halaman Beranda dengan SearchBar + FilterPanel menggunakan data hardcoded
- [ ] Buat halaman Profil dengan semua komponen (BioCard, LhkpnChart, AttendancePie, dll.) menggunakan mock data
- [ ] Pastikan desain responsif dan terlihat profesional sebelum lanjut

### Fase 2 — Backend API dengan Data Dummy (Minggu 2-3)
> Tujuan: Sambungkan frontend ke endpoint nyata yang mengembalikan data fixture

- [ ] Implementasi endpoint `/api/search` → kembalikan data dummy sesuai skema yang sudah didesain dari frontend
- [ ] Implementasi endpoint `/api/politician/{slug}` → kembalikan data fixture lengkap
- [ ] Integrasikan frontend dengan backend (ganti hardcoded data dengan fetch)

### Fase 3 — Scraper & AI (Minggu 3-4)
> Tujuan: Ganti data dummy dengan data real dari sumber resmi

- [ ] Implementasi `dpr_scraper.py` (BeautifulSoup)
- [ ] Implementasi `lhkpn_scraper.py` (Playwright)
- [ ] Implementasi `news_scraper.py` (Feedparser)
- [ ] Implementasi `gemini_service.py` (Ringkasan + Sentimen)
- [ ] Integrasikan Celery untuk async cold search

### Fase 4 — Polish & Demo Prep (1 Minggu Sebelum Lomba)
> Tujuan: Pastikan demo berjalan sempurna

- [ ] Pre-populate database dengan 30-50 politisi terpopuler
- [ ] Test end-to-end seluruh fitur
- [ ] Pastikan health check semua komponen berjalan
- [ ] Siapkan demo script untuk presentasi ke juri
