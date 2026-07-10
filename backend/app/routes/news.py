from fastapi import APIRouter

router = APIRouter()

@router.get("/{politician_name}")
async def get_news(politician_name: str):
    """
    Ambil berita terkini tentang politisi dari Google News RSS.
    Otomatis diklasifikasikan: positif / negatif / netral.
    """
    # TODO: implement scraping Google News RSS + Gemini classification
    return {
        "politician": politician_name,
        "positive": [],
        "negative": [],
        "neutral": []
    }
