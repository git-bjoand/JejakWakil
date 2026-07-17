# 👤 User Flow — JejakWakil

Dokumen ini menggambarkan perjalanan pengguna (user journey) di setiap skenario penggunaan platform JejakWakil.

---

## Persona Pengguna

| Persona | Deskripsi | Tujuan Utama |
|---|---|---|
| **Pemilih Awam** | Warga yang ingin tahu rekam jejak wakilnya sebelum/sesudah pemilu | Cari satu nama, lihat data kekayaan dan berita |
| **Jurnalis / Peneliti** | Butuh data cepat dan terverifikasi untuk referensi | Filter berdasarkan partai/komisi, baca ringkasan AI |
| **Aktivis / LSM** | Memantau kehadiran dan integritas wakil rakyat | Lihat kehadiran sidang dan kasus hukum |
| **Mahasiswa** | Riset untuk tugas atau skripsi | Eksplorasi banyak profil, komparasi data antar tahun |

---

## Alur 1: Pencarian Nama Langsung

**Skenario**: Pemilih awam ingin tahu profil wakil dapilnya.

```
[Beranda]
    │
    ├─ User mengetik nama di SearchBar
    │  (contoh: "Puan Maharani")
    │
    ├─ Debounce 300ms → API /search dipanggil
    │
    ├─ Hasil muncul sebagai kartu-kartu:
    │   ┌─────────────────────────────┐
    │   │ 📷 Foto                      │
    │   │ Puan Maharani               │
    │   │ PDI Perjuangan · Jateng V   │
    │   │ Pimpinan DPR                │
    │   └─────────────────────────────┘
    │
    └─ User klik kartu → navigasi ke /politician/puan-maharani
```

**Di Halaman Profil:**

```
[Halaman Profil]
    │
    ├─ BioCard: foto, nama, partai, dapil, komisi, periode
    │   └─ Tautan: "Sumber: dpr.go.id ↗"
    │
    ├─ Tab / Section LHKPN:
    │   └─ Grafik garis tren kekayaan 2019–2024 (dalam Miliar Rp)
    │      └─ Tautan: "Sumber: elhkpn.kpk.go.id ↗"
    │
    ├─ Tab / Section Kehadiran:
    │   └─ Donat chart: Hadir 87.5% · Izin 8.3% · Alpa 4.2%
    │      └─ Tautan: "Sumber: dpr.go.id ↗"
    │
    ├─ Tab / Section Status Hukum:
    │   ├─ (Jika ada kasus) → daftar perkara + nomor putusan MA
    │   └─ (Jika bersih) → badge "Tidak ditemukan rekam kasus"
    │      └─ Tautan: "Sumber: putusan.mahkamahagung.go.id ↗"
    │
    ├─ Tab / Section Berita:
    │   ├─ Tab [Positif] — kartu berita hijau
    │   ├─ Tab [Netral]  — kartu berita abu-abu (default)
    │   └─ Tab [Negatif] — kartu berita merah
    │      └─ Tautan: "Sumber: Google News ↗"
    │
    └─ Panel Ringkasan AI:
        ├─ Label: "⚡ Diringkas secara Faktual oleh Gemini AI"
        ├─ Paragraf 1: Latar Belakang
        ├─ Paragraf 2: Rekam Kinerja
        └─ Paragraf 3: Rekam Integritas
```

---

## Alur 2: Filter berdasarkan Partai / Dapil / Komisi

**Skenario**: Jurnalis ingin melihat semua anggota Komisi III dari PKS.

```
[Beranda]
    │
    ├─ User buka FilterPanel (tanpa mengetik nama)
    │
    ├─ Pilih filter:
    │   ├─ Partai: PKS
    │   └─ Komisi: Komisi III (Hukum & HAM)
    │
    ├─ API /search?party=PKS&commission=III dipanggil
    │
    └─ Grid hasil menampilkan semua anggota yang cocok
        └─ User klik salah satu → halaman profil
```

---

## Alur 3: Cold Search (Politisi Belum Ada di Database)

**Skenario**: User mencari politisi yang belum pernah dicari sebelumnya.

```
[User klik profil / search nama baru]
    │
    ├─ Backend: data tidak ada di Redis maupun PostgreSQL
    │
    ├─ Tampilan berubah ke STATE LOADING:
    │   ┌──────────────────────────────────────┐
    │   │  🔄 Sedang mengumpulkan data...       │
    │   │  Mengakses portal resmi KPU, KPK,    │
    │   │  DPR, dan Google News                │
    │   │  [Progress bar animasi]              │
    │   │  Estimasi: 15-30 detik               │
    │   └──────────────────────────────────────┘
    │
    ├─ Frontend polling GET /status setiap 2 detik
    │
    └─ Saat selesai → halaman profil lengkap muncul otomatis
        └─ Toast: "Data berhasil dimuat dari sumber resmi ✓"
```

---

## Alur 4: Data Sebagian Tidak Tersedia (Partial Data)

**Skenario**: Scraper e-LHKPN gagal (situs KPK down atau CAPTCHA).

```
[Halaman Profil]
    │
    ├─ BioCard: ✅ tampil normal
    ├─ Kehadiran: ✅ tampil normal
    │
    ├─ Section LHKPN:
    │   └─ ⚠️ "Data kekayaan tidak dapat diakses saat ini.
    │          Sumber: elhkpn.kpk.go.id [Coba lagi ↗]"
    │
    └─ Ringkasan AI:
        └─ Tetap tampil (dibuat dari data yang berhasil dikumpulkan)
            └─ "Informasi tidak memuat data LHKPN resmi terkait hal ini."
```

> **Prinsip**: Satu sumber gagal ≠ seluruh halaman error. Selalu tampilkan data parsial yang tersedia.

---

## Alur 5: Halaman Tentang Platform

**Skenario**: User ingin tahu siapa yang membuat platform ini dan apa dasarnya.

```
[Menu → Tentang]
    │
    ├─ Deskripsi platform (visi & misi)
    ├─ Tim Panarawang (foto, nama, peran)
    ├─ Dosen Pembimbing
    ├─ Disclaimer independensi (bukan afiliasi partai manapun)
    ├─ Landasan hukum: UU KIP No. 14 Tahun 2008
    └─ Tautan sumber data resmi yang digunakan
```

---

## State UI yang Perlu Diimplementasi

| State | Tampilan | Trigger |
|---|---|---|
| **Empty** | Ilustrasi + teks "Ketik nama anggota DPR..." | Saat beranda pertama dibuka |
| **Loading Search** | Skeleton card × 6 | Saat API search dipanggil |
| **No Result** | "Tidak ditemukan hasil untuk '...'" + saran | Nama tidak ada di DB |
| **Cold Search** | Progress bar + pesan estimasi waktu | Data belum ada di DB |
| **Partial Data** | Pesan per-section, section lain tetap tampil | Satu scraper gagal |
| **Full Error** | Halaman error ramah + tombol "Coba Lagi" | Backend tidak dapat diakses |
| **Success** | Halaman profil lengkap | Data berhasil dimuat |
