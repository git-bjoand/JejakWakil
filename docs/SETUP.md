# Panduan Setup JejakWakil

## Prasyarat yang Harus Diinstall Dulu

### 1. Node.js (untuk Frontend)
- Download: https://nodejs.org/en (versi LTS)
- Cek: `node -v` dan `npm -v`

### 2. Python 3.11+ (untuk Backend)
- Download: https://www.python.org/downloads/
- Cek: `python --version`
- **PENTING**: Centang "Add Python to PATH" saat install

### 3. PostgreSQL (Database)
- Download: https://www.postgresql.org/download/windows/
- Ingat password yang lo set saat install

### 4. Redis (Cache)
- Windows: https://github.com/microsoftarchive/redis/releases
- Atau pakai WSL: `sudo apt install redis`

---

## Setup Frontend (Next.js)

```bash
cd D:/project/lomba/jejakwakil/frontend
npm install
npm run dev
```
Buka: http://localhost:3000

---

## Setup Backend (FastAPI)

```bash
cd D:/project/lomba/jejakwakil/backend

# Buat virtual environment
python -m venv venv

# Aktifkan venv
venv\Scripts\activate        # Windows
# atau
source venv/bin/activate     # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Jalankan server
uvicorn app.main:app --reload --port 8000
```
Buka: http://localhost:8000/docs

---

## Setup Environment Variables

### Backend: buat file `.env` di folder `backend/`
```env
DATABASE_URL=postgresql://postgres:PASSWORD@localhost:5432/jejakwakil
REDIS_URL=redis://localhost:6379
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend: buat file `.env.local` di folder `frontend/`
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Setup Database

```bash
# Masuk ke PostgreSQL
psql -U postgres

# Buat database
CREATE DATABASE jejakwakil;
\q

# Jalankan migrasi
cd D:/project/lomba/jejakwakil/backend
python -m app.core.init_db
```

---

## Cara Dapat Gemini API Key (Gratis)
1. Buka: https://aistudio.google.com/app/apikey
2. Login Google
3. Klik "Create API Key"
4. Copy ke file `.env`

---

## Cek Semua Jalan
```
✅ Frontend: http://localhost:3000
✅ Backend:  http://localhost:8000/docs
✅ Database: PostgreSQL running
✅ Cache:    Redis running
```
