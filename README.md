# JejakWakil 🔍 — Platform Transparansi Rekam Jejak Wakil Rakyat

> **"Ketik nama, dapatkan fakta, pantau kinerjanya secara objektif."**
>
> Proyek Inovasi E-Government (Sub-bidang Government to Citizen - G2C) untuk ajang **KMIPN VIII 2026 di PNUP Makassar**.
> Dikembangkan oleh **Tim Panarawang**.

---

## 📌 Deskripsi Proyek
JejakWakil adalah sebuah platform E-Government independen berbasis web yang berfungsi sebagai agregator data publik anggota legislatif DPR RI periode 2024-2029. Platform ini mengonsolidasikan data dari berbagai portal resmi negara secara *real-time*, menampilkannya secara terstruktur, dan menyajikan ringkasan objektif berbantuan kecerdasan buatan (Gemini AI).

JejakWakil dirancang dengan prinsip **Legal Safety & Source Attribution** yang ketat:
*   **Tanpa Scoring/Rating**: Tidak memberikan penilaian subyektif (baik/buruk) guna menghindari bias politik dan potensi risiko hukum (UU ITE).
*   **Atribusi Sumber Primer**: Setiap data yang ditampilkan memiliki tautan langsung ke portal resmi penyedia data.
*   **AI Faktual**: LLM digunakan secara ter-guardrail hanya untuk meringkas data yang valid dari database, bukan untuk memberikan penilaian kualitatif.

---

## 🛠️ Tech Stack
*   **Frontend**: Next.js 14 (App Router), Tailwind CSS, TypeScript, Recharts, Lucide React.
*   **Backend**: FastAPI (Python 3.11+), SQLAlchemy ORM.
*   **Database & Cache**: PostgreSQL (Supabase/Lokal), Redis (API Caching Layer).
*   **Scraping & Aggregation**: BeautifulSoup4 (statis), Playwright (dinamis), Feedparser (RSS Feed).
*   **Artificial Intelligence**: Gemini 1.5 Flash (Google Generative AI SDK).

---

## 📐 Arsitektur Sistem
```
                   +----------------------------------+
                   |          User (Browser)          |
                   +-----------------+----------------+
                                     |
                                 GET /api
                                     v
                   +-----------------+----------------+
                   |        Next.js Frontend          |
                   +-----------------+----------------+
                                     |
                                HTTP Request
                                     v
                   +-----------------+----------------+
                   |        FastAPI Backend           |
                   +--------+--------+-------+--------+
                            |        |       |
                 +----------v-+      |       |
                 | Redis Cache|      |       |
                 +------------+      |       |
                                     |       |
                         +-----------v-+     |
                         | PostgreSQL  |     |
                         +-------------+     |
                                             |
                                  +----------v-----------+
                                  |   Scraping Engine    |
                                  |                      |
                                  | - KPU & DPR Profile  |
                                  | - KPK (e-LHKPN)      |
                                  | - MA (Rekam Kasus)   |
                                  | - Google News RSS    |
                                  +----------+-----------+
                                             |
                                             v
                                  +----------v-----------+
                                  |    Gemini AI SDK     |
                                  |  (Factual Summary)   |
                                  +----------------------+
```

---

## 📂 Struktur Proyek
```
jejakwakil/
├── frontend/          # Aplikasi Next.js
│   ├── src/
│   │   ├── app/       # App Router Pages
│   │   ├── components/# Reusable UI Components
│   │   └── lib/       # API Clients & Helpers
│   └── package.json
├── backend/           # Aplikasi FastAPI
│   ├── app/
│   │   ├── api/       # API Routes (Search, Profile, LHKPN, etc.)
│   │   ├── core/      # Database Init & Config
│   │   ├── models/    # SQLAlchemy Database Models
│   │   ├── schemas/   # Pydantic Schemas
│   │   └── services/  # Scrapers, Gemini & News Integration
│   └── requirements.txt
└── docs/              # Dokumentasi & Panduan
    ├── ARCHITECTURE.md# Detail arsitektur teknis
    ├── REQUIREMENTS.md# Spesifikasi kebutuhan sistem (SRS)
    ├── SETUP.md       # Panduan instalasi lokal
    └── Proposal_KMIPN_JejakWakil_by_Narawang.docx # Proposal resmi lomba
```

---

## 🚀 Quick Start & Panduan Instalasi
Silakan baca panduan lengkap instalasi lokal dan konfigurasi database di:
👉 [docs/SETUP.md](file:///d:/project/lomba/jejakwakil/docs/SETUP.md)

---

## 👥 Tim Panarawang

| Peran | Nama | NIM |
|---|---|---|
| **Ketua** | Bagastio Putra Joandri | 2411081005 |
| **Anggota** | Sultan Muhammad Alfatih | 2511083007 |
| **Anggota** | Vinny Aulia Utami | 2511082006 |

**Dosen Pembimbing**: Ainil Mardiah, S.ST., M.Cs.

**Institusi**: Politeknik Negeri Padang
**Ajang**: KMIPN VIII 2026 — Politeknik Negeri Ujung Pandang (PNUP), Makassar
**Kategori**: E-Government (Government to Citizen / G2C)

---

## ⚖️ Disclaimer & Landasan Hukum
*   Platform ini dikembangkan murni untuk kepentingan edukasi, penelitian, dan partisipasi publik dalam keterbukaan informasi.
*   Penyajian data merujuk pada **Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik (UU KIP)**.
*   Data kekayaan merujuk pada pengumuman resmi e-LHKPN dari **Komisi Pemberantasan Korupsi (KPK)**.
