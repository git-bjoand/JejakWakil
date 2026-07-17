import re
from typing import Dict, Optional

def parse_lhkpn_pdf_text(pdf_text: str) -> Dict:
    """
    Mengurai teks hasil ekstraksi PDF LHKPN KPK untuk mengambil data terstruktur.
    """
    parsed_data = {
        "nama": None,
        "lembaga": "DPR RI",
        "tahun": null,
        "tanah_bangunan": 0,
        "alat_transportasi": 0,
        "harta_bergerak": 0,
        "surat_berharga": 0,
        "kas_setara": 0,
        "harta_lainnya": 0,
        "sub_total": 0,
        "hutang": 0,
        "total_harta": 0
    }

    # 1. Cari Tahun Laporan (biasanya tertera sebagai "Tahun: 2023" atau "Tahun Kepatuhan: 2023")
    tahun_match = re.search(r"Tahun\s*:\s*(\d{4})", pdf_text)
    if tahun_match:
        parsed_data["tahun"] = int(tahun_match.group(1))

    # 2. Cari Nama Penyelenggara (baris setelah Nama atau format 'Nama : ...')
    nama_match = re.search(r"Nama\s*:\s*([A-Za-z\s.,]+)", pdf_text)
    if nama_match:
        parsed_data["nama"] = nama_match.group(1).strip()

    # Helper function untuk mengekstrak nominal angka rupiah
    def extract_nominal(pattern: str, text: str) -> int:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            # Ambil angka nominal, hilangkan titik pembatas dan karakter non-digit
            num_str = re.sub(r"[^\d]", "", match.group(1))
            return int(num_str) if num_str else 0
        return 0

    # 3. Cari Sub-Total Harta
    # Pola: "A. TANAH DAN BANGUNAN Rp. 10.000.000"
    parsed_data["tanah_bangunan"] = extract_nominal(r"A\.\s*TANAH\s*DAN\s*BANGUNAN\s*Rp\.\s*([\d.]+)", pdf_text)
    parsed_data["alat_transportasi"] = extract_nominal(r"B\.\s*ALAT\s*TRANSPORTASI\s*DAN\s*MESIN\s*Rp\.\s*([\d.]+)", pdf_text)
    parsed_data["harta_bergerak"] = extract_nominal(r"C\.\s*HARTA\s*BERGERAK\s*LAINNYA\s*Rp\.\s*([\d.]+)", pdf_text)
    parsed_data["surat_berharga"] = extract_nominal(r"D\.\s*SURAT\s*BERHARGA\s*Rp\.\s*([\d.]+)", pdf_text)
    parsed_data["kas_setara"] = extract_nominal(r"E\.\s*KAS\s*DAN\s*SETARA\s*KAS\s*Rp\.\s*([\d.]+)", pdf_text)
    parsed_data["harta_lainnya"] = extract_nominal(r"F\.\s*HARTA\s*LAINNYA\s*Rp\.\s*([\d.]+)", pdf_text)
    
    # 4. Cari Sub Total & Hutang
    parsed_data["sub_total"] = extract_nominal(r"SUB\s*TOTAL\s*Rp\.\s*([\d.]+)", pdf_text)
    parsed_data["hutang"] = extract_nominal(r"III\.\s*HUTANG\s*Rp\.\s*([\d.]+)", pdf_text)
    
    # 5. Cari Total Harta Kekayaan Bersih (Total Harta = Sub Total - Hutang)
    # KPK biasanya merinci "TOTAL HARTA KEKAYAAN (II-III) Rp. X.XXX.XXX.XXX"
    total_match = re.search(r"TOTAL\s*HARTA\s*KEKAYAAN\s*\(II-III\)\s*Rp\.\s*([\d.]+)", pdf_text, re.IGNORECASE)
    if total_match:
        num_str = re.sub(r"[^\d]", "", total_match.group(1))
        parsed_data["total_harta"] = int(num_str) if num_str else 0
    else:
        # Fallback perhitungan matematis jika teks di pdf terpotong
        calculated = parsed_data["sub_total"] - parsed_data["hutang"]
        parsed_data["total_harta"] = calculated if calculated > 0 else 0

    return parsed_data

def run_pdf_extractor_example(pdf_path: str) -> Optional[Dict]:
    """
    Contoh eksekutor menggunakan pypdf untuk membaca file PDF lokal 
    dan merangkum datanya menggunakan parse_lhkpn_pdf_text.
    """
    try:
        from pypdf import PdfReader
        
        reader = PdfReader(pdf_path)
        full_text = ""
        for page in reader.pages:
            text = page.extract_text()
            if text:
                full_text += text + "\n"
        
        return parse_lhkpn_pdf_text(full_text)
    except Exception as e:
        print(f"Gagal memproses file PDF LHKPN: {e}")
        return None
