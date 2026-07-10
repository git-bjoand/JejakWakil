from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routes import politician, search, news

app = FastAPI(
    title="JejakWakil API",
    description="API untuk platform transparansi rekam jejak wakil rakyat Indonesia",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search.router, prefix="/api/search", tags=["Search"])
app.include_router(politician.router, prefix="/api/politician", tags=["Politician"])
app.include_router(news.router, prefix="/api/news", tags=["News"])

@app.get("/")
def root():
    return {"message": "JejakWakil API is running 🚀"}

@app.get("/health")
def health():
    return {"status": "ok"}
