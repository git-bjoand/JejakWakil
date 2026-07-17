# 🚀 Panduan Setup Lokal — JejakWakil

Panduan ini menggunakan **Laragon** sebagai server lokal Windows (PostgreSQL + Redis sudah terintegrasi). Ikuti langkah-langkah ini secara berurutan.

---

## Prasyarat

Pastikan semua software berikut sudah terinstall sebelum mulai:

| Software | Versi | Download |
|---|---|---|
| **Node.js** | LTS (v20+) | https://nodejs.org |
| **Python** | 3.10+ | https://www.python.org/downloads |
| **Laragon** | Full (sudah include Apache + MySQL) | https://laragon.org/download |
| **Git** | Terbaru | https://git-scm.com |

> **Saat install Python**: Centang **"Add Python to PATH"** agar bisa dijalankan dari terminal manapun.

---

## Langkah 1: Setup Database (PostgreSQL via Laragon)

Laragon belum include PostgreSQL secara default — perlu ditambahkan manual:

1. Download binary PostgreSQL (format `.zip`) dari:
   👉 https://www.enterprisedb.com/download-postgresql-binaries
   *(Pilih versi 15 atau 16, Windows x64)*

2. Ekstrak ke `C:\laragon\bin\postgresql\pgsql\`

3. Restart Laragon → klik kanan → **Menu → Database → PostgreSQL** → pilih versi yang baru ditambahkan

4. Klik **Start All** di Laragon

5. Buat database lewat terminal Laragon:
   ```bash
   psql -U postgres
   CREATE DATABASE jejakwakil;
   \q
   ```

**Kredensial default Laragon PostgreSQL:**
```
Host:     localhost
Port:     5432
User:     postgres
Password: (kosong)
Database: jejakwakil
```

---

## Langkah 2: Setup Redis (Windows)

1. Download installer Redis untuk Windows dari:
   👉 https://github.com/tporadowski/redis/releases
   *(Download file `.msi`, contoh: `Redis-x64-5.0.14.msi`)*

2. Install — saat instalasi, centang:
   **"Add the Redis installation folder to the PATH environment variable"**

3. Redis otomatis berjalan sebagai Windows Service setelah install

4. Verifikasi Redis aktif:
   ```bash
   redis-cli ping
   # Output yang benar: PONG
   ```

---

## Langkah 3: Setup Backend (FastAPI)

```bash
# Masuk ke folder backend
cd D:/project/lomba/jejakwakil/backend

# Buat virtual environment Python
python -m venv venv

# Aktifkan venv (Windows)
venv\Scripts\activate
# Prompt akan berubah menjadi: (venv) D:\...\backend>

# Install semua dependencies
pip install -r requirements.txt

# Install Playwright browser (diperlukan untuk scraping e-LHKPN & MA)
playwright install chromium
```

### Konfigurasi Environment Backend

Buat file `backend/.env` dengan isi:
```env
DATABASE_URL=postgresql://postgres:@localhost:5432/jejakwakil
REDIS_URL=redis://localhost:6379
GEMINI_API_KEY=isi_api_key_gemini_kamu_di_sini
CORS_ORIGINS=["http://localhost:3000"]
```

> **Cara dapat Gemini API Key (gratis):**
> 1. Buka https://aistudio.google.com/app/apikey
> 2. Login dengan akun Google
> 3. Klik "Create API Key"
> 4. Copy dan paste ke file `.env`

### Inisialisasi Database

```bash
# Pastikan venv aktif dan PostgreSQL Laragon sudah running
python -m app.core.init_db
# Output yang benar: "✅ Tabel berhasil dibuat."
```

### Jalankan Server Backend

```bash
uvicorn app.main:app --reload --port 8000
```

Buka di browser: http://localhost:8000/docs
*(Swagger UI otomatis — bisa test semua endpoint di sini)*

---

## Langkah 4: Setup Frontend (Next.js)

```bash
# Masuk ke folder frontend
cd D:/project/lomba/jejakwakil/frontend

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

### Konfigurasi Environment Frontend

Buat file `frontend/.env.local` dengan isi:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Buka di browser: http://localhost:3000

---

## Langkah 5: Verifikasi Semua Komponen

Buka browser dan cek semua URL berikut:

| Komponen | URL | Status yang Diharapkan |
|---|---|---|
| Frontend | http://localhost:3000 | Halaman beranda JejakWakil |
| Backend API | http://localhost:8000 | `{"message": "JejakWakil API is running 🚀"}` |
| Swagger UI | http://localhost:8000/docs | Halaman dokumentasi interaktif |
| Health Check | http://localhost:8000/health | `{"status": "ok"}` |

---

## Troubleshooting Umum

### PostgreSQL tidak bisa connect
```bash
# Cek apakah PostgreSQL berjalan di port 5432
netstat -an | findstr 5432
# Harus ada baris dengan status LISTENING
```

### Redis tidak merespons
```bash
# Cek service Windows
Get-Service -Name Redis*
# Jika stopped, jalankan:
Start-Service Redis
```

### `pip install` gagal
```bash
# Pastikan venv sudah aktif (ada tulisan "(venv)" di awal prompt)
# Jika tidak, aktifkan dulu:
venv\Scripts\activate
pip install -r requirements.txt
```

### `playwright install` gagal
```bash
# Coba dengan flag --with-deps
playwright install chromium --with-deps
```

---

## Urutan Menjalankan Ulang (Setiap Buka Komputer)

```bash
# 1. Nyalakan Laragon (Start All) → PostgreSQL + Redis aktif

# 2. Terminal 1: Backend
cd D:/project/lomba/jejakwakil/backend
venv\Scripts\activate
uvicorn app.main:app --reload --port 8000

# 3. Terminal 2: Celery Worker (untuk background tasks)
cd D:/project/lomba/jejakwakil/backend
venv\Scripts\activate
celery -A app.core.celery_app worker --loglevel=info

# 4. Terminal 3: Frontend
cd D:/project/lomba/jejakwakil/frontend
npm run dev
```
