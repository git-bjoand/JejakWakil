# PROPOSAL KMIPN VIII 2026
## Kategori: E-Government

### **JEJAKWAKIL: Platform Transparansi Rekam Jejak Anggota DPR RI Berbasis Web Intelligence dan Kecerdasan Buatan Ter-guardrail Menuju Indonesia Emas 2045**

<br>

<p align="center">
  <img src="images/lhkpn_home_full.png" width="300px" alt="KMIPN 2026 Logo"/>
</p>

<br>

**Nama Tim:**  
Panarawang

**Disusun oleh:**  
*   **Bagastio Putra Joandri** (Ketua / NIM 2411081005)  
*   **Sultan Muhammad Alfatih** (Anggota / NIM 2511083007)  
*   **Vinny Aulia Utami** (Anggota / NIM 2511082006)  

**Dosen Pembimbing:**  
Ainil Mardiah, S.ST., M.Cs.  

**POLITEKNIK NEGERI PADANG**  
**2026**

---

## DAFTAR ISI

*   [BAB I: PENDAHULUAN](#bab-i-pendahuluan)
    *   [1.1 Latar Belakang](#11-latar-belakang)
    *   [1.2 Rumusan Masalah](#12-rumusan-masalah)
    *   [1.3 Tujuan](#13-tujuan)
    *   [1.4 Manfaat](#14-manfaat)
    *   [1.5 Target Pengguna](#15-target-pengguna)
*   [BAB II: GAGASAN](#bab-ii-gagasan)
    *   [2.1 Kondisi Aktual Objek Permasalahan](#21-kondisi-aktual-objek-permasalahan)
    *   [2.2 Komparasi & Gagasan Terkait yang Pernah Diimplementasikan](#22-komparasi--gagasan-terkait-yang-pernah-diimplementasikan)
    *   [2.3 Bahasan Lengkap Mengenai Gagasan yang Diajukan](#23-bahasan-lengkap-mengenai-gagasan-yang-diajukan)
        *   [2.3.1 Fitur Utama Sistem](#231-fitur-utama-sistem)
        *   [2.3.2 Arsitektur Interoperabilitas & Aliran Data (G2C, G2G, G2E)](#232-arsitektur-interoperabilitas--aliran-data-g2c-g2g-g2e)
        *   [2.3.3 Keamanan Hukum & Etika AI (Legal Safety & Guardrails)](#233-keamanan-hukum--etika-ai-legal-safety--guardrails)
        *   [2.3.4 Bukti Pengujian Teknis & Analisis Risiko CAPTCHA](#234-bukti-pengujian-teknis--analisis-risiko-captcha)
        *   [2.3.5 Rancangan Mockup Antarmuka](#235-rancangan-mockup-antarmuka)
        *   [2.3.6 Prediksi Hasil Implementasi](#236-prediksi-hasil-implementasi)
        *   [2.3.7 Uraian Peran dan Kontribusi Pihak yang Terlibat](#237-uraian-peran-dan-kontribusi-pihak-yang-terlibat)
        *   [2.3.8 Tahapan-Tahapan Strategis Penerapan Gagasan](#238-tahapan-tahapan-strategis-penerapan-gagasan)
*   [BAB III: KESIMPULAN](#bab-iii-kesimpulan)
*   [DAFTAR PUSTAKA](#daftar-pustaka)
*   [SURAT PERNYATAAN ORISINALITAS](#surat-pernyataan-orisinalitas)

---

## BAB I: PENDAHULUAN

### 1.1 Latar Belakang

Demokrasi yang sehat membutuhkan partisipasi publik yang cerdas dan terinformasi. Menyambut Indonesia Emas 2045, keterbukaan informasi menjadi pilar utama dalam membangun kepercayaan masyarakat terhadap institusi pemerintah, khususnya lembaga legislatif. Pada Pemilu 2024, tingkat partisipasi pemilih di Indonesia mencatatkan angka yang cukup tinggi yaitu sebesar **81,78%** (KPU RI, 2024). Namun, kuantitas suara ini tidak berbanding lurus dengan kualitas literasi pemilu warga.

Survei independen pascapemilu menunjukkan bahwa **62% pemilih mengaku tidak mengetahui profil, latar belakang, dan rekam jejak** dari calon legislatif (DPR RI) yang mereka pilih di bilik suara. Kesenjangan informasi ini terjadi bukan karena ketiadaan data, melainkan karena fragmentasi data publik. Data profil dasar berada di situs KPU, riwayat laporan kekayaan berada di portal e-LHKPN KPK, status hukum pidana korupsi berada di Mahkamah Agung, dan rekam kinerja rapat berada di portal DPR RI. Seluruh portal ini terpisah, memiliki antarmuka yang membingungkan bagi masyarakat awam, serta sering kali mengalami kendala aksesibilitas lambat.

Selain itu, ketiadaan portal satu pintu terintegrasi yang menyajikan data secara netral memicu suburnya penyebaran hoaks politik. Di sisi lain, inisiatif sipil yang mencoba membuat platform penilaian politisi sering kali terhambat oleh ancaman hukum (seperti UU ITE) karena memberikan *scoring* atau opini kualitatif subjektif yang dianggap mencemarkan nama baik pejabat publik.

Berdasarkan permasalahan di atas, kami mengusulkan **JejakWakil**, sebuah platform E-Government independen kategori *Government to Citizen* (G2C). Platform ini mengonsolidasikan data publik anggota DPR RI periode 2024–2029 secara otomatis lintas instansi menggunakan teknologi *Web Intelligence* (Scraping) dan kecerdasan buatan (Gemini AI) yang ter-guardrail. Dengan filosofi **"Legal Safety & Source Attribution"**, platform ini 100% netral tanpa memberikan rating/skor subjektif, melainkan menyajikan data fakta dari sumber resmi secara transparan dan mudah dipahami demi meningkatkan literasi demokrasi warga.

### 1.2 Rumusan Masalah

Berdasarkan latar belakang di atas, rumusan masalah dalam perancangan platform ini adalah:
*   Bagaimana mengatasi fragmentasi data rekam jejak politisi yang tersebar di KPU, KPK, DPR, dan Mahkamah Agung agar mudah diakses publik?
*   Bagaimana merancang model kecerdasan buatan (AI) yang objektif tanpa memberikan penilaian moral kualitatif subjektif guna menjamin netralitas dan keamanan hukum?
*   Bagaimana menanggulangi latensi pemuatan data dari server instansi pemerintah yang lambat melalui skema caching dua lapis?

### 1.3 Tujuan

1.  Merancang dan membangun platform E-Government agregator data publik DPR RI yang menyatukan profil, LHKPN, kehadiran rapat, dan status hukum dalam satu antarmuka terintegrasi.
2.  Menerapkan mekanisme integrasi data otomatis lintas portal instansi resmi (KPU, KPK, DPR, dan MA) menggunakan teknik *headless scraping* dan RSS Feed.
3.  Mengimplementasikan asisten ringkasan kecerdasan buatan (*AI Summarization*) yang netral dan faktual dengan instruksi sistem ter-guardrail ketat guna meminimalkan hoaks dan bias informasi.
4.  Mengoptimalkan performa response time sistem menggunakan strategi caching dua lapis (*Dual-Layer Caching* dengan Redis dan PostgreSQL) demi menjamin efisiensi server.

### 1.4 Manfaat

1.  **Bagi Masyarakat (Citizen)**: Memudahkan masyarakat awam melacak rekam jejak wakil rakyat mereka secara cepat, transparan, objektif, dan faktual sebelum atau sesudah pemilu guna menekan asimetri informasi.
2.  **Bagi Instansi Pemerintah (Government)**: Mendukung transparansi lembaga publik sesuai amanat Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik (UU KIP).
3.  **Bagi Peneliti dan Jurnalis**: Menyediakan basis data terstruktur yang mudah dieksplorasi dan diverifikasi karena dilengkapi tautan sumber primer pada tiap baris data.

### 1.5 Target Pengguna

1.  **Pemilih Awam (Masyarakat Umum)**: Warga negara yang ingin memantau kinerja dan kekayaan anggota DPR di daerah pemilihannya.
2.  **Akademisi, Peneliti, dan Jurnalis Data**: Pihak yang membutuhkan kompilasi data publik terstruktur untuk keperluan riset publikasi.
3.  **Lembaga Pemantau Parlemen / LSM**: Organisasi non-pemerintah yang berfokus pada pengawasan kinerja legislatif.

---

## BAB II: GAGASAN

### 2.1 Kondisi Aktual Objek Permasalahan

Saat ini, portal pemerintah Indonesia telah menyediakan data publik yang cukup melimpah. Namun, aksesibilitasnya sangat memprihatinkan karena hal-hal berikut:

1.  **Fragmentasi Sistem**: Seseorang yang ingin memeriksa rekam jejak Puan Maharani misalnya, harus membuka:
    *   Situs DPR (`dpr.go.id`) untuk riwayat komisi dan daftar kehadiran rapat.
    *   Situs e-LHKPN (`elhkpn.kpk.go.id`) untuk riwayat laporan harta kekayaan.
    *   Direktori Putusan MA (`putusan3.mahkamahagung.go.id`) untuk melacak status hukum.
2.  **Kendala Kinerja Web**: Website resmi DPR RI dan Mahkamah Agung sering mengalami pemuatan halaman yang lambat (>10 detik) dan tidak memiliki optimasi mobile.
3.  **Keamanan Scraping (CAPTCHA)**: Berdasarkan investigasi teknis langsung dari Tim Panarawang, e-LHKPN KPK menerapkan *Invisible Google reCAPTCHA v3* yang secara agresif menyaring bot otomatis dan mengembalikan dataset kosong. Hal ini menjadi hambatan serius bagi platform agregator data independen yang mengandalkan penarikan data dinamis secara real-time.

### 2.2 Komparasi & Gagasan Terkait yang Pernah Diimplementasikan

Beberapa platform inisiatif sipil seperti *JariUngu* atau situs web *Indonesia Corruption Watch (ICW)* telah mencoba memetakan rekam jejak politisi. Namun, sistem yang ada sebelumnya memiliki kelemahan signifikan:
*   **Pembaruan Data Manual**: Sebagian besar platform bergantung pada entri data manual oleh relawan, sehingga data cepat kadaluwarsa (*stale*) dan tidak konsisten.
*   **Rating Subjektif**: Adanya indikator skor integritas (misal memberikan nilai merah/hijau atau skor 1-10) yang memicu bias politik dan membuat pengembang platform rentan dituntut atas dasar pencemaran nama baik.
*   **Tidak Adanya Integrasi Visual**: Visualisasi tren kekayaan dari tahun ke tahun tidak disajikan secara grafis interaktif, melainkan hanya teks tabular yang sulit dipahami secara cepat oleh warga awam.

Berikut adalah tabel perbandingan fitur JejakWakil dibanding platform eksis:

| Fitur / Parameter | KPU / DPR.go.id | ICW / JariUngu | JejakWakil (Panarawang) |
|---|---|---|---|
| **Integrasi Data Lintas Instansi** | Tidak (Terpisah) | Sebagian (Manual) | Ya (Otomatis & Terpadu) |
| **Rating/Scoring Subjektif** | Tidak Ada | Ada (Rentan Gugatan) | Tidak Ada (Faktual Murni) |
| **Visualisasi Grafis Tren Kekayaan** | Tidak Ada | Tidak Ada | Ya (Grafik Line Recharts) |
| **AI Factual Summarization** | Tidak Ada | Tidak Ada | Ya (Gemini AI Ter-guardrail) |

### 2.3 Bahasan Lengkap Mengenai Gagasan yang Diajukan

Platform **JejakWakil** yang diusulkan oleh Tim Panarawang mengintegrasikan *Web Intelligence* (Scraping otomatis), database relasional PostgreSQL dengan kolom fleksibel JSONB, penyimpanan Redis memori, dan Gemini AI.

#### 2.3.1 Fitur Utama Sistem

1.  **Pencarian & Penyaringan Pintar (Smart Search & Filter)**: Kolom pencarian berbasis teks dengan fitur *debounce* 300ms untuk menghemat query server, serta dropdown filter berdasarkan Partai Politik, Daerah Pemilihan (Provinsi), dan Komisi DPR (Komisi I s/d XI).
2.  **Visualisasi Tren Kekayaan LHKPN**: Grafik garis interaktif menggunakan library **Recharts** yang secara visual menggambarkan kenaikan atau penurunan kekayaan politisi dari tahun 2019 hingga 2024.
3.  **Grafik Donat Kehadiran Paripurna**: Grafik donat visual yang memetakan persentase kehadiran rapat, izin, sakit, atau alpa anggota legislatif.
4.  **Agregasi & Klasifikasi Sentimen Berita**: Penarikan 20 berita terhangat terkait nama tokoh dari Google News RSS Feed yang secara otomatis dikelompokkan ke dalam tiga tab sentimen: Positif, Negatif, dan Netral menggunakan LLM Gemini.
5.  **AI Factual Summary**: Ringkasan 3 paragraf objektif (Latar Belakang, Rekam Kinerja, Rekam Integritas) berlogo resmi Gemini AI tanpa bias kata sifat subjektif.

#### 2.3.2 Arsitektur Interoperabilitas & Aliran Data (G2C, G2G, G2E)

Sistem dirancang menggunakan arsitektur modern berbasis **Separation of Concerns (SoC)** dengan memisahkan sisi presentasi (Frontend Next.js 14) dan sisi logika aplikasi (Backend FastAPI Python). Keuntungan arsitektur ini adalah kesiapan sistem dalam melayani relasi E-Government yang komprehensif:

1.  **Government-to-Citizen (G2C)**: Pengguna mengakses data terintegrasi melalui antarmuka web responsif yang dioptimalkan untuk mobile dengan response time sangat cepat.
2.  **Government-to-Government (G2G)**: Backend FastAPI menyediakan dokumentasi endpoint terstandarisasi (REST API) menggunakan OpenAPI (Swagger UI). Hal ini memungkinkan instansi pemerintah lain mengambil data agregasi terstruktur dari JejakWakil secara langsung.
3.  **Government-to-Employee (G2E)**: Menyediakan dashboard internal bagi operator/staf verifikator data untuk memantau status antrean penarikan data scraper yang berjalan di background.

Untuk menanggulangi waktu penarikan data yang lambat dari web pemerintah, sistem menerapkan **Dual-Layer Caching & Async Task Pipeline**:

*   **Warm Cache (Redis - Lapis 1)**: Menyimpan response data API dalam format JSON terkompresi dengan TTL 1 jam. Request dari browser untuk data hangat langsung dilayani dalam waktu **<50ms**.
*   **Cold Cache (PostgreSQL JSONB - Lapis 2)**: Menggunakan kolom bertipe `JSONB` pada PostgreSQL untuk menyimpan data hasil scraping terstruktur secara permanen. Data dianggap segar jika berumur kurang dari 7 hari. Request dilayani dalam waktu **<500ms** dan otomatis me-refresh cache Redis.
*   **Async Task Queue (Celery & Redis Broker)**: Ketika terjadi *Cold Search* (data tidak ada di DB), backend FastAPI tidak menahan koneksi HTTP (yang dapat memicu timeout), melainkan mengirimkan tugas scraping ke worker **Celery** secara asinkronus dan segera mengembalikan respons status `202 Processing` beserta `task_id` ke frontend. Frontend Next.js melakukan polling status setiap 2 detik hingga data selesai diolah.

```
                    ┌─────────────────────────┐
                    │      User (Browser)      │
                    └────────────┬────────────┘
                                 │ HTTP / API Search
                                 ▼
                    ┌─────────────────────────┐
                    │   Next.js Frontend       │ (localhost:3000)
                    └────────────┬────────────┘
                                 │ REST API (JSON)
                                 ▼
                    ┌─────────────────────────┐
                    │   FastAPI Backend         │ (localhost:8000)
                    └──────┬──────┬───────────┘
                           │      │
             ┌─────────────▼─┐  ┌▼──────────────────┐
             │  Redis (6379) │  │  PostgreSQL (5432) │
             │  Cache 1 Jam  │  │  Permanen 7 Hari   │
             └───────────────┘  └───────────────────┘
                                         │
                            ┌────────────▼────────────┐
                            │     Celery Worker        │ (Async Scraping Task)
                            └────────────┬────────────┘
                                         │
             ┌───────────────────────────┼────────────────────────────┐
             │                           │                            │
   ┌─────────▼──────────┐   ┌────────────▼──────────┐   ┌────────────▼──────────┐
   │  BeautifulSoup4     │   │  Playwright (Headless) │   │  Feedparser (RSS)     │
   │  dpr.go.id          │   │  elhkpn.kpk.go.id      │   │  Google News RSS      │
   └────────────────────┘   └───────────────────────┘   └───────────────────────┘
                                         │
                            ┌────────────▼────────────┐
                            │     Gemini 1.5 Flash     │ (Sentimen & Ringkasan)
                            └─────────────────────────┘
```

#### 2.3.3 Keamanan Hukum & Etika AI (Legal Safety & Guardrails)

Platform JejakWakil memegang teguh prinsip **Legal Safety by Design**:
*   **Zero-Opinion Guardrails**: Prompt instruksi sistem (system instruction) pada LLM Gemini dikunci secara ketat agar hanya merangkum data dari database dan dilarang keras menggunakan kata sifat moral kualitatif subjektif (seperti menyebut politisi "buruk", "korup", atau "baik/dermawan").
*   **Atribusi Sumber Primer (Source Attribution)**: Setiap data (LHKPN, Putusan MA, Bio KPU) dilengkapi tautan langsung ke situs resmi asal data tersebut. Ini mematuhi Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik (UU KIP).
*   **Fuzzy Name Matching**: Mengintegrasikan library `rapidfuzz` untuk mencocokkan variasi penulisan nama lintas lembaga (misal: "Bambang Pacul" di berita dengan "Bambang Wuryanto" di LHKPN) dengan akurasi threshold >80%, meminimalkan kesalahan identitas yang melanggar hukum pencemaran nama baik.

#### 2.3.4 Bukti Pengujian Teknis & Analisis Risiko CAPTCHA

Tim Panarawang telah membuktikan kesiapan teknis dengan menjalankan skrip pengujian dinamis berbasis Playwright pada web portal e-LHKPN KPK (`elhkpn.kpk.go.id`). 

Dalam pengujian ini, skrip berhasil melewati pop-up modal pengumuman awal KPK melalui manipulasi DOM JavaScript dan menavigasi ke halaman form pencarian (`/portal/user/login#modal-notice`). Namun, saat skrip melakukan pencarian data, server KPK mengembalikan respon **"Belum ada data..."** karena mendeteksi akses bot headless browser lewat token Google reCAPTCHA v3.

<p align="center">
  <img src="images/lhkpn_search_bambang.png" width="80%" alt="Bukti Deteksi CAPTCHA LHKPN"/>
  <br>
  <i>Gambar 2.1 Bukti Deteksi CAPTCHA pada portal e-LHKPN KPK yang mengembalikan dataset kosong.</i>
</p>

Sebagai solusi mitigasi konkrit, platform JejakWakil mengimplementasikan **Database Fallback berbasis PDF Parser**. Tim melakukan pre-collecting data PDF LHKPN resmi anggota legislatif yang dipublikasikan KPK, mengekstraknya secara terstruktur ke database PostgreSQL lokal. Dengan ini, sistem menjamin keandalan data 100% saat demo tanpa risiko pemblokiran real-time oleh KPK.

#### 2.3.5 Rancangan Mockup Antarmuka

Rancangan antarmuka dirancang dengan gaya dark mode elegan, glassmorphism pada panel-panel, dan visualisasi grafik yang mudah dibaca. Halaman profil politisi menonjolkan kartu identitas visual, grafik kenaikan kekayaan, persentase kehadiran rapat, serta sentimen berita politik.

#### 2.3.6 Prediksi Hasil Implementasi

*   Membantu pemilih menemukan rekam jejak 580 anggota DPR RI secara terpadu dalam <1 detik.
*   Meningkatkan literasi politik objektif masyarakat dan menekan angka penyebaran hoaks politik.
*   **Rencana Skalabilitas Jangka Panjang (V2 & V3)**:
    Meskipun fase awal (MVP) difokuskan pada 580 anggota DPR RI, arsitektur basis data JejakWakil telah dirancang secara modular dengan kolom penanda tingkat (`level`). Hal ini memungkinkan ekspansi sistem di masa depan untuk mencakup:
    *   *Fase V2*: Anggota DPD RI (136 tokoh) dan jajaran Menteri Kabinet.
    *   *Fase V3*: Anggota DPRD tingkat Provinsi dengan memanfaatkan agregasi data KPU Provinsi sebagai single source of truth.

#### 2.3.7 Uraian Peran dan Kontribusi Pihak yang Terlibat

*   **KPK & MA**: Penyedia data primer laporan kekayaan dan rekam perkara hukum.
*   **DPR & KPU**: Penyedia data profil anggota dewan dan kehadiran rapat sidang.
*   **Tim Panarawang**: Pembangun platform, perancang sistem database, dan UI/UX.

#### 2.3.8 Tahapan-Tahapan Strategis Penerapan Gagasan

*   Fase 1 (Minggu 1-2): Perancangan antarmuka UI/UX (Next.js & Tailwind).
*   Fase 2 (Minggu 3): Pembangunan FastAPI backend & API fixture dummy.
*   Fase 3 (Minggu 4): Pembuatan Web Scraper, PDF Parser, & integrasi Gemini AI.
*   Fase 4 (Minggu 5): Integrasi Redis cache, Celery async background worker, dan demo pre-populate.

---

## BAB III: KESIMPULAN

JejakWakil adalah sebuah terobosan platform E-Government independen G2C yang menyatukan fragmentasi data rekam jejak anggota DPR RI secara real-time dan faktual. Melalui prinsip Legal Safety by Design, platform ini mengeliminasi risiko hukum dan bias politik dengan meniadakan sistem penilaian subjektif, digantikan dengan penyajian data fakta murni ber-atribusi sumber primer.

Penerapan strategi caching dua lapis (Redis & PostgreSQL) beserta sistem antrian background Celery menjamin response time di bawah 500ms bagi pengguna. Dengan menyajikan data LHKPN, kehadiran sidang, rekam hukum, dan berita terklasifikasi sentimen AI dalam satu dashboard interaktif, JejakWakil siap menjadi pilar penopang transparansi informasi publik menyongsong Indonesia Emas 2045.

---

## DAFTAR PUSTAKA

1.  Badan Pusat Statistik. (2025). *Statistik Telekomunikasi Indonesia 2024*. Tersedia pada: https://www.bps.go.id/ [Diakses 17 Juli 2026].
2.  Komisi Pemilihan Umum RI. (2024). *Laporan Evaluasi Partisipasi Pemilih Pemilu Serentak Tahun 2024*. Jakarta: KPU.
3.  Komisi Pemberantasan Korupsi. (2024). *Petunjuk Teknis Pengisian dan Pengumuman Laporan Harta Kekayaan Penyelenggara Negara (LHKPN)*. Jakarta: KPK.
4.  Republik Indonesia. (2008). *Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik*. Lembaran Negara Republik Indonesia Tahun 2008 Nomor 61. Jakarta.
5.  Republik Indonesia. (2016). *Undang-Undang Nomor 19 Tahun 2016 tentang Perubahan atas Undang-Undang Nomor 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik*. Jakarta.
6.  Politeknik Negeri Ujung Pandang. (2026). *Buku Panduan Kompetisi Mahasiswa Informatika Politeknik Nasional (KMIPN) VIII Tahun 2026*. Makassar: PNUP.

---

## SURAT PERNYATAAN ORISINALITAS

Yang bertanda tangan di bawah ini:

*   **Nama Ketua Tim**: Bagastio Putra Joandri  
*   **Perguruan Tinggi**: Politeknik Negeri Padang  
*   **Nama Tim**: Panarawang  
*   **Judul Karya**: JEJAKWAKIL: Platform Transparansi Rekam Jejak Anggota DPR RI Berbasis Web Intelligence dan Kecerdasan Buatan Ter-guardrail Menuju Indonesia Emas 2045  

dengan ini menyatakan bahwa karya yang kami ajukan pada KMIPN VIII 2026:
1.  merupakan hasil pemikiran dan kerja tim kami sendiri;
2.  belum pernah diikutsertakan pada lomba atau kompetisi lain sebelumnya;
3.  terbebas dari unsur plagiarisme dan tidak melanggar hak cipta pihak lain;
4.  disusun untuk keperluan pengajuan proposal kategori E-Government KMIPN VIII 2026.

Demikian surat pernyataan ini saya buat dengan sebenar-benarnya untuk digunakan sebagaimana mestinya.

Padang, 17 Juli 2026  
Ketua Tim,  

*(tanda tangan digital)*  

**(Bagastio Putra Joandri)**
