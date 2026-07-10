from sqlalchemy import Column, String, Integer, Float, DateTime, Text, JSON
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class Politician(Base):
    __tablename__ = "politicians"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    party = Column(String, nullable=True)
    position = Column(String, nullable=True)        # Anggota DPR, Gubernur, dll
    dapil = Column(String, nullable=True)           # Daerah Pemilihan
    period = Column(String, nullable=True)          # 2019-2024, 2024-2029
    photo_url = Column(String, nullable=True)
    profile_data = Column(JSON, nullable=True)      # Data profil lengkap dari KPU
    lhkpn_data = Column(JSON, nullable=True)        # Data harta kekayaan dari KPK
    attendance_data = Column(JSON, nullable=True)   # Data kehadiran sidang
    legal_cases = Column(JSON, nullable=True)       # Kasus hukum dari KPK/MA
    ai_summary = Column(Text, nullable=True)        # Ringkasan AI
    last_updated = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)
