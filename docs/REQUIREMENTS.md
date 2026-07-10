# Dokumen Kebutuhan Sistem (System Requirements Specification - SRS)
## Proyek: JejakWakil

Platform agregasi data publik dan rekam jejak pejabat publik Indonesia berbasis *web intelligence* dan kecerdasan buatan, dirancang untuk mendukung transparansi demokrasi menyongsong Indonesia Emas 2045.

---

## 1. Konteks & Latar Belakang

### 1.1 Masalah Utama (Problem Statements)
1. **Asimetri Informasi Pemilu**: Masyarakat Indonesia antusias memilih (partisipasi Pemilu 2024 mencapai 81,78%), namun 62% memilih tanpa mengetahui rekam jejak kandidat karena data tersebar di berbagai portal pemerintah yang terpisah-pisah dan sulit diakses.
2. **Kerentanan Hoaks**: Ketiadaan portal satu pintu yang menyediakan data objektif membuat pemilih rentan terhadap hoaks bertema politik yang meningkat pesat selama tahun politik.
3. **Risiko Hukum Pembuat Platform**: Pembuat platform independen rentan terjerat UU ITE jika menyajikan opini subyektif atau sistem penilaian/scoring yang dianggap menyudutkan salah satu pihak.

### 1.2 Solusi
JejakWakil hadir sebagai **agregator data publik independen** yang bersih dari opini editorial. Platform mengotomatiskan penarikan data dari 5+ sumber resmi negara (KPU, KPK, DPR, Mahkamah Agung, dan Media Terverifikasi), menyajikannya secara visual, terstruktur, serta meminimalkan risiko hukum melalui mekanisme atribusi sumber langsung (sumber primer) pada tiap baris data.

---

## 2. Batasan Proyek (Project Scope)

### 2.1 Yang Masuk Dalam Scope (In-Scope)
- Agregasi profil dasar anggota DPR RI Periode 2024-2029.
- Visualisasi data LHKPN (Kekayaan) tahunan dari tahun 2019 s/d 2024.
- Pencarian status hukum (KPK & Mahkamah Agung) terkait Tipikor.
- Persentase kehadiran rapat sidang paripurna DPR RI.
- Agregasi 20 berita terbaru dari Google News RSS dengan pengelompokan sentimen otomatis (Positif/Negatif/Netral) menggunakan LLM.
- Pembuatan ringkasan otomatis (AI Summary) yang strictly objektif tanpa penilaian kualitatif.
- Penyaringan (filtering) politisi berdasarkan Provinsi, Partai Politik, Komisi DPR, dan Jabatan.
- Disclaimer hukum yang terlihat jelas di setiap bagian data.

### 2.2 Yang Tidak Masuk Dalam Scope (Out-of-Scope)
- Sistem penilaian, rating, pemberian skor (e.g., 8/10), atau label baik/buruk.
- Data pribadi sensitif yang tidak bersifat konsumsi publik (alamat rumah tinggal, nomor HP pribadi, nama anak/istri/suami).
- Data pemilu tingkat DPRD Kabupaten/Kota (fokus awal pada tingkat nasional/DPR RI).
- Fitur pencarian wakil berdasarkan NIK atau pemetaan otomatis lokasi koordinat pengguna (Cek Wakilku diganti dengan sistem Filter Wilayah yang lebih aman dan terukur).
- Fitur komparasi side-by-side (SBS) politisi (dihapus untuk mereduksi kompleksitas UI di perangkat mobile).

---

## 3. Arsitektur Teknologi (Tech Stack)

### 3.1 Frontend (Presentation Layer)
- **Framework**: Next.js 14 (App Router, Tailwind CSS, TypeScript).
- **Library Visualisasi**: Recharts (untuk grafik LHKPN dan Kehadiran).
- **Icons**: Lucide React.
- **Responsive**: Mobile-First Design (Akses utama dioptimalkan untuk perangkat mobile).

### 3.2 Backend (Application Layer)
- **Framework**: FastAPI (Python 3.11+) - Menawarkan eksekusi asinkronus yang cepat untuk operasi scraping dan query database.
- **ORM & Database Connection**: SQLAlchemy + Psycopg2.
- **Scraper & Parser**:
  - BeautifulSoup4 (Parsing HTML statis).
  - Playwright (Eksploitasi data dinamis berbasis JavaScript).
  - Feedparser (Membaca XML/RSS Feed Google News).
- **AI Integrator**: Google Generative AI SDK (Gemini API - Model `gemini-1.5-flash` untuk performa cepat dan biaya rendah).

### 3.3 Database & Cache (Data Layer)
- **Primary Database**: PostgreSQL (Supabase / Lokal) untuk penyimpanan cache permanen data hasil scraping.
- **Caching Layer**: Redis untuk menyimpan response API selama 1 jam guna mencegah pemblokiran IP (Rate Limit) dari server pemerintah dan mengurangi latensi request pengguna.

---

## 4. Kebutuhan Fungsional (Functional Requirements)

### 4.1 Modul Pencarian dan Eksplorasi (Search & Filter)
- **FR-1**: Sistem harus menyediakan kolom pencarian teks berdasarkan nama politisi.
- **FR-2**: Sistem harus menyediakan penyaringan (filter) data berdasarkan:
  - Provinsi / Daerah Pemilihan (Dapil)
  - Partai Politik
  - Komisi DPR (Komisi I - XI)
  - Jabatan Aktif

### 4.2 Modul Agregasi Data Politisi (Politician Profile)
- **FR-3 (Identitas Dasar)**: Menyajikan Foto, Nama Lengkap, Partai, Dapil, Jabatan, dan Periode yang bersumber langsung dari KPU/DPR RI.
- **FR-4 (LHKPN)**: Menyajikan grafik tren kekayaan tahunan dari e-LHKPN KPK.
- **FR-5 (Integritas/Hukum)**: Menyajikan data status hukum (Tersangka/Terpidana/Bebas) dari rilis resmi KPK/MA. Jika bersih, tampilkan status "Tidak ditemukan rekam kasus".
- **FR-6 (Kehadiran)**: Menyajikan persentase kehadiran sidang paripurna. Jika data kosong dari DPR, tampilkan "Data tidak disediakan oleh lembaga terkait".
- **FR-7 (Berita & Sentimen)**: Menampilkan 20 berita Google News yang dikelompokkan ke dalam tab Positif, Negatif, dan Netral menggunakan Gemini API.
- **FR-8 (Ringkasan AI)**: Menghasilkan ringkasan profil 3 paragraf (Latar Belakang, Kinerja, Integritas) secara otomatis dengan gaya penulisan netral dan objektif.

### 4.3 Modul Atribusi dan Disclaimer Hukum
- **FR-9**: Sistem wajib menautkan URL sumber asli pada setiap jenis data yang ditampilkan.
- **FR-10**: Sistem harus menampilkan tanggal dan waktu pengambilan data (Scraped Timestamp).
- **FR-11**: Sistem harus memiliki halaman khusus "Tentang Platform" yang memuat profil pembuat, disclaimer independensi, form pelaporan/koreksi data, dan landasan hukum UU KIP No 14/2008.

---

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)

### 5.1 Kinerja (Performance)
- **NFR-1**: Response time halaman profil politisi yang sudah pernah di-cache di Redis harus di bawah 500ms.
- **NFR-2**: Proses pencarian awal (Cold Search/Scraping perdana) tidak boleh melebihi 15 detik sebelum data tersimpan di database.

### 5.2 Keamanan & Hukum (Security & Compliance)
- **NFR-3 (Kepatuhan robots.txt)**: Scraper harus dikonfigurasi untuk mematuhi aturan crawling dari masing-masing web pemerintah guna menghindari IP blocking.
- **NFR-4 (Tanpa Penyimpanan Data Pengguna)**: Sistem tidak boleh menyimpan data identitas pencari (e.g. log pencarian, akun login) untuk menjaga kerahasiaan dan kepatuhan privasi.

### 5.3 Keandalan & Error Handling (Reliability)
- **NFR-5**: Jika server target (seperti dpr.go.id) down, backend harus menangkap error tersebut dan menampilkan state data "Tidak dapat terhubung ke sumber" tanpa menyebabkan crash pada seluruh aplikasi.
- **NFR-6**: Sistem harus menggunakan *Fuzzy Name Matching* untuk menangani perbedaan penulisan nama antara data KPU, KPK, dan Berita (misal: "Bambang Wuryanto" vs "Bambang Pacul").

---

## 6. Aliran Data Utama (Data Flow)

```
[ User Search / Filter ]
         │
         ▼
[ Cek Cache Redis (1 Jam) ] ─── (Ada) ───► [ Tampilkan ke Frontend ]
         │
       (Tidak Ada)
         │
         ▼
[ Cek Database PostgreSQL ] ─── (Ada) ───► [ Tampilkan & Update Cache ]
         │
       (Tidak Ada / Expired)
         │
         ▼
[ Jalankan Scraper Pipeline ]
  ├── 1. Scrape KPU/DPR (Identitas)
  ├── 2. Scrape LHKPN KPK (Kekayaan)
  ├── 3. Scrape KPK & MA (Status Hukum)
  ├── 4. Scrape RSS Google News (Berita)
         │
         ▼
[ Pemrosesan Gemini AI ]
  ├── Klasifikasi Sentimen Berita
  └── Pembuatan Ringkasan Profil Objektif
         │
         ▼
[ Simpan ke Database & Cache ] ──────────► [ Tampilkan ke Frontend ]
```
