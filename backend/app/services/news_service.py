"""
Service: Google News RSS - Ambil & Klasifikasikan Berita
"""
import feedparser
from app.services.gemini_service import classify_news_sentiment
from typing import List, Dict

async def get_politician_news(nama: str) -> Dict[str, List]:
    """
    Ambil berita dari Google News RSS berdasarkan nama politisi.
    Klasifikasikan tiap berita ke: positif / negatif / netral.
    """
    query = nama.replace(" ", "+")
    rss_url = f"https://news.google.com/rss/search?q={query}&hl=id&gl=ID&ceid=ID:id"

    feed = feedparser.parse(rss_url)
    results = {"positif": [], "negatif": [], "netral": []}

    for entry in feed.entries[:20]:  # Ambil 20 berita terbaru
        sentiment = await classify_news_sentiment(
            title=entry.get("title", ""),
            content=entry.get("summary", "")
        )
        news_item = {
            "title": entry.get("title", ""),
            "url": entry.get("link", ""),
            "source": entry.get("source", {}).get("title", ""),
            "published": entry.get("published", ""),
            "sentiment": sentiment
        }
        results[sentiment].append(news_item)

    return results
