from fastapi import APIRouter, HTTPException

router = APIRouter()

@router.get("/{politician_id}")
async def get_politician(politician_id: int):
    """Ambil profil lengkap politisi berdasarkan ID."""
    # TODO: implement
    return {"id": politician_id, "name": "Coming soon"}

@router.get("/{politician_id}/lhkpn")
async def get_lhkpn(politician_id: int):
    """Ambil data harta kekayaan (LHKPN)."""
    return {"politician_id": politician_id, "lhkpn": []}

@router.get("/{politician_id}/attendance")
async def get_attendance(politician_id: int):
    """Ambil data kehadiran sidang."""
    return {"politician_id": politician_id, "attendance": []}

@router.get("/{politician_id}/legal")
async def get_legal_cases(politician_id: int):
    """Ambil rekam kasus hukum dari KPK dan MA."""
    return {"politician_id": politician_id, "cases": []}

@router.get("/{politician_id}/summary")
async def get_ai_summary(politician_id: int):
    """Ambil ringkasan AI tentang politisi."""
    return {"politician_id": politician_id, "summary": ""}
