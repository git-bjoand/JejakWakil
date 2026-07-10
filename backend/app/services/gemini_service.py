"""
Service: Gemini AI - Generate Summary & Klasifikasi Berita
"""
import google.generativeai as genai
from app.core.config import settings

genai.configure(api_key=settings.GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")

async def generate_politician_summary(data: dict) -> str:
    """
    Generate ringkasan AI tentang politisi berdasarkan data yang dikumpulkan.
    Objektif, berbasis fakta, tanpa opini.
    """
    prompt = f"""
    Berdasarkan data berikut tentang seorang politisi Indonesia, 
    buatkan ringkasan faktual dalam 3 paragraf pendek (Bahasa Indonesia):
    - Paragraf 1: Latar belakang & jabatan
    - Paragraf 2: Rekam kinerja (kehadiran, legislasi)
    - Paragraf 3: Catatan integritas (kasus hukum jika ada)
    
    PENTING: Hanya gunakan fakta dari data yang diberikan. 
    Jangan tambahkan opini atau penilaian.
    
    Data: {data}
    """
    response = model.generate_content(prompt)
    return response.text

async def classify_news_sentiment(title: str, content: str) -> str:
    """
    Klasifikasikan berita sebagai 'positif', 'negatif', atau 'netral'.
    Berdasarkan konteks berita tentang politisi.
    """
    prompt = f"""
    Klasifikasikan berita ini tentang seorang politisi Indonesia.
    Jawab HANYA dengan satu kata: positif / negatif / netral
    
    Judul: {title}
    Isi: {content[:500]}
    """
    response = model.generate_content(prompt)
    result = response.text.strip().lower()
    if result not in ["positif", "negatif", "netral"]:
        return "netral"
    return result
