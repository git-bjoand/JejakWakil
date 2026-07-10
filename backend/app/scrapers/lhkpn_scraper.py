"""
Scraper: LHKPN - Laporan Harta Kekayaan Penyelenggara Negara
Sumber: https://elhkpn.kpk.go.id
"""
import httpx
from typing import List, Dict, Optional

BASE_URL = "https://elhkpn.kpk.go.id"

async def scrape_lhkpn(nama: str) -> Optional[Dict]:
    """
    Ambil data LHKPN dari KPK berdasarkan nama.
    Returns harta kekayaan per tahun untuk divisualisasikan.
    """
    # TODO: implement
    return None

async def calculate_wealth_delta(lhkpn_data: List[Dict]) -> Dict:
    """
    Hitung perubahan harta dari tahun ke tahun.
    """
    return {}
