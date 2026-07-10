"""
Scraper: KPK - Data Tersangka & Terpidana Korupsi
Sumber: https://www.kpk.go.id/id/tersangka
"""
import httpx
from bs4 import BeautifulSoup
from typing import List, Dict

BASE_URL = "https://www.kpk.go.id"

async def scrape_kpk_suspects(nama: str) -> List[Dict]:
    """
    Cari nama politisi di daftar tersangka KPK.
    Returns list of matching cases.
    """
    # TODO: implement scraping
    results = []
    return results

async def scrape_kpk_convicts(nama: str) -> List[Dict]:
    """
    Cari nama politisi di daftar terpidana KPK.
    """
    results = []
    return results
