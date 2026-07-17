# 📋 Spesifikasi Kebutuhan Sistem (SRS) — JejakWakil

Platform agregasi data publik dan rekam jejak anggota DPR RI berbasis web intelligence dan kecerdasan buatan, untuk mendukung transparansi demokrasi menyongsong Indonesia Emas 2045.

---

## 1. Latar Belakang & Problem Statement

### 1.1 Konteks

Indonesia menunjukkan tingkat partisipasi Pemilu 2024 yang tinggi (**81,78%**), namun terdapat paradoks mendasar: **62% pemilih mengaku tidak mengetahui rekam jejak kandidat** yang mereka pilih. Hal ini terjadi karena data resmi tersebar di 5+ portal pemerintah yang terpisah, tidak terintegrasi, dan sulit diakses oleh masyarakat awam.

### 1.2 Masalah yang Diidentifikasi

| # | Masalah | Dampak |
|---|---|---|
| P-1 | Data rekam jejak anggota DPR tersebar di KPU, KPK, DPR.go.id, dan MA secara terpisah | Pemilih tidak bisa mendapat gambaran menyeluruh |
| P-2 | Tidak ada portal satu-pintu yang menyajikan data LHKPN, kehadiran, dan kasus hukum secara bersamaan | Informasi kunci tidak terjangkau masyarakat biasa |
| P-3 | Ketiadaan data objektif mendorong penyebaran hoaks bertema politik | Keputusan pemilih dipengaruhi informasi tidak valid |
| P-4 | Pembuat platform independen rentan terjerat UU ITE jika menyajikan penilaian subjektif | Inovasi civic-tech terhambat risiko hukum |

### 1.3 Solusi: JejakWakil

JejakWakil hadir sebagai **agregator data publik independen** yang:
- Mengotomatiskan penarikan data dari 5+ sumber resmi negara secara real-time
- Menyajikannya secara visual dan terstruktur dalam satu antarmuka
- Menggunakan AI hanya untuk meringkas fakta — bukan untuk memberikan penilaian
- Menerapkan **Legal Safety by Design**: zero-opinion, zero-scoring, full source attribution

---

## 2. Ruang Lingkup Proyek (Scope)

### 2.1 Dalam Scope (MVP Lomba)

- ✅ Profil 580 anggota DPR RI Periode 2024–2029
- ✅ Visualisasi riwayat kekayaan LHKPN tahunan (2019–2024)
- ✅ Status hukum dari rilis resmi KPK & Mahkamah Agung
- ✅ Persentase kehadiran sidang paripurna DPR RI
- ✅ Agregasi 20 berita Google News dengan klasifikasi sentimen otomatis
- ✅ Ringkasan otomatis 3 paragraf oleh Gemini AI (strictly objektif)
- ✅ Filter berdasarkan Provinsi, Partai, Komisi DPR, dan Jabatan
- ✅ Disclaimer hukum & tautan sumber primer di setiap data

### 2.2 Di Luar Scope (Eksplisit Tidak Dikerjakan)

- ❌ Sistem rating, scoring, atau label "baik/buruk" apapun
- ❌ Data pribadi non-publik (alamat rumah, nomor HP, nama keluarga)
- ❌ Data legislatif tingkat DPRD Kabupaten/Kota
- ❌ Fitur komparasi side-by-side antar politisi
- ❌ Login pengguna atau penyimpanan riwayat pencarian

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### FR-1: Modul Pencarian & Filter

| ID | Kebutuhan |
|---|---|
| FR-1.1 | Sistem menyediakan kolom pencarian teks berdasarkan nama politisi dengan debounce 300ms |
| FR-1.2 | Sistem menyediakan filter berdasarkan: Provinsi/Dapil, Partai Politik, Komisi DPR (I-XI), Jabatan Aktif |
| FR-1.3 | Hasil pencarian menampilkan kartu singkat: foto, nama, partai, dapil, komisi |
| FR-1.4 | Sistem menerapkan fuzzy name matching untuk menangani variasi penulisan nama |

### FR-2: Modul Profil Politisi

| ID | Kebutuhan | Sumber Data |
|---|---|---|
| FR-2.1 | Menampilkan identitas dasar: foto, nama, partai, dapil, komisi, periode | KPU / DPR.go.id |
| FR-2.2 | Menampilkan grafik garis tren kekayaan LHKPN tahunan (2019–2024) | e-LHKPN KPK |
| FR-2.3 | Menampilkan grafik donat persentase kehadiran sidang paripurna | DPR.go.id |
| FR-2.4 | Menampilkan daftar kasus hukum atau status "Tidak ditemukan rekam kasus" | KPK / Putusan MA |
| FR-2.5 | Menampilkan 20 berita Google News terkelompok per sentimen (Positif/Negatif/Netral) | Google News RSS + Gemini |
| FR-2.6 | Menampilkan ringkasan 3 paragraf objektif hasil Gemini AI | Gemini 1.5 Flash |

### FR-3: Modul Atribusi & Legalitas

| ID | Kebutuhan |
|---|---|
| FR-3.1 | Setiap jenis data wajib memiliki tautan URL ke sumber primer resmi |
| FR-3.2 | Sistem menampilkan timestamp kapan data terakhir diambil (scraped_at) |
| FR-3.3 | Halaman "Tentang Platform" memuat profil tim, disclaimer independensi, landasan hukum UU KIP No. 14/2008 |
| FR-3.4 | Jika data tidak tersedia dari sumber, sistem menampilkan pesan eksplisit ("Data tidak tersedia dari sumber resmi") — bukan nilai kosong atau error |

### FR-4: Modul Teknis (Caching & Async)

| ID | Kebutuhan |
|---|---|
| FR-4.1 | Sistem menggunakan Redis sebagai layer cache pertama (TTL 1 jam) |
| FR-4.2 | Sistem menggunakan PostgreSQL sebagai penyimpanan permanen (data dianggap valid selama 7 hari) |
| FR-4.3 | Proses scraping pada cold search dijalankan sebagai Celery background task — tidak memblokir response ke user |
| FR-4.4 | Frontend melakukan polling status task setiap 2 detik selama scraping berlangsung |

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)

### 4.1 Performa

| ID | Kebutuhan |
|---|---|
| NFR-1 | Response time profil dari Redis cache: < 50ms |
| NFR-2 | Response time profil dari PostgreSQL: < 500ms |
| NFR-3 | Cold search (scraping perdana): maksimal 30 detik di background, user mendapat feedback progres |

### 4.2 Keamanan & Hukum

| ID | Kebutuhan |
|---|---|
| NFR-4 | Scraper wajib mematuhi `robots.txt` dari setiap situs target |
| NFR-5 | Tidak ada data identitas pengguna yang disimpan (no login, no tracking) |
| NFR-6 | Semua kredensial (API key, DB password) disimpan di file `.env` — tidak boleh ada di kode |
| NFR-7 | Platform tidak menampilkan penilaian subjektif dalam bentuk apapun |

### 4.3 Keandalan

| ID | Kebutuhan |
|---|---|
| NFR-8 | Jika satu sumber data gagal (misal: e-LHKPN down), modul lain tetap berjalan — partial data boleh ditampilkan |
| NFR-9 | Scraper mengimplementasikan jeda acak 1–3 detik antar request untuk menghindari IP blocking |
| NFR-10 | Sistem menangani perubahan struktur HTML sumber eksternal secara graceful (try-except dengan fallback) |

### 4.4 Aksesibilitas & UX

| ID | Kebutuhan |
|---|---|
| NFR-11 | Antarmuka responsif (mobile-first), dapat diakses di layar ≥ 320px |
| NFR-12 | Halaman profil dapat di-render oleh server (SSR/SSG) untuk keperluan SEO |

---

## 5. Aliran Data Utama (Data Flow)

```
[ User: Ketik Nama Politisi ]
          │
          ▼
[ Frontend kirim: GET /api/search?q=... ]
          │
          ▼
[ Backend: Cek Redis Cache ]
          │
   ┌──────┴──────┐
HIT (< 1 jam)  MISS
   │             │
   ▼             ▼
Kirim data  [ Cek PostgreSQL ]
instan           │
          ┌──────┴──────┐
       Segar          Expired / Tidak Ada
       (< 7 hari)         │
          │               ▼
          ▼       [ Kirim respons: "sedang diproses" ]
      Push ke      [ Jalankan Celery Task: ]
      Redis          1. Scrape KPU/DPR   (BeautifulSoup)
      Kirim data     2. Scrape e-LHKPN   (Playwright)
                     3. Scrape MA        (Playwright)
                     4. Scrape News RSS  (Feedparser)
                                │
                                ▼
                       [ Gemini AI: ]
                         - Klasifikasi sentimen
                         - Generate ringkasan
                                │
                                ▼
                    [ Simpan ke PostgreSQL + Redis ]
                    [ Frontend: polling selesai → render data ]
```

---

## 6. Definisi Selesai (Definition of Done)

Proyek dianggap siap demo lomba apabila:

- [ ] Halaman Beranda (search + filter) dapat menampilkan hasil pencarian
- [ ] Halaman Profil menampilkan minimal: identitas, LHKPN chart, kehadiran chart, berita, AI summary
- [ ] Database telah di-pre-populate dengan minimal 30 politisi populer
- [ ] Semua data memiliki tautan sumber primer
- [ ] Cold search tidak memblokir UI (Celery background task aktif)
- [ ] Health check endpoint berfungsi dan menunjukkan status semua komponen
- [ ] Halaman Tentang memuat profil Tim Panarawang dan disclaimer hukum
