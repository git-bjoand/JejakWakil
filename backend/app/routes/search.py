from fastapi import APIRouter, Query
from typing import List

router = APIRouter()

@router.get("/")
async def search_politician(q: str = Query(..., min_length=2, description="Nama politisi")):
    """
    Cari politisi berdasarkan nama.
    Mengembalikan daftar kandidat yang cocok.
    """
    # TODO: implement search logic
    return {
        "query": q,
        "results": [],
        "total": 0
    }
