import os
import urllib.request
import shutil
import time

TOKOH_DIR = r"D:\project\lomba\jejakwakil\frontend\public\images\tokoh"

# Mapping sisa tokoh yang gagal/limit ke URL langsung Wikimedia Commons
remaining_tokoh = {
    "bambang-wuryanto": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Bambang_Wuryanto%2C_Ketua_Komisi_III_DPR-RI.jpg/500px-Bambang_Wuryanto%2C_Ketua_Komisi_III_DPR-RI.jpg",
    "muhaimin-iskandar": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Muhaimin_Iskandar%2C_Wakil_Ketua_DPR.jpg/500px-Muhaimin_Iskandar%2C_Wakil_Ketua_DPR.jpg",
    "edhie-baskoro": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Edhie_Baskoro_Yudhoyono%2C_Wakil_Ketua_MPR_%282024%29.jpg/500px-Edhie_Baskoro_Yudhoyono%2C_Wakil_Ketua_MPR_%282024%29.jpg",
    "meutya-hafid": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Menteri_Komunikasi_dan_Digital_Indonesia_Meutya_Viada_Hafid.jpg/500px-Menteri_Komunikasi_dan_Digital_Indonesia_Meutya_Viada_Hafid.jpg",
    "habiburokhman": "https://upload.wikimedia.org/wikipedia/id/thumb/1/11/Habiburokhman_Ketua_Komisi_III_DPR_RI.jpeg/500px-Habiburokhman_Ketua_Komisi_III_DPR_RI.jpeg"
}

def main():
    os.makedirs(TOKOH_DIR, exist_ok=True)
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
    
    for slug, url in remaining_tokoh.items():
        dest_path = os.path.join(TOKOH_DIR, f"{slug}.jpg")
        print(f"[*] Mengunduh sisa potret: {slug} dari {url}")
        
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as resp, open(dest_path, 'wb') as out_file:
                shutil.copyfileobj(resp, out_file)
            print(f"[+] Sukses menyimpan {slug}.jpg")
            
            # Berikan jeda 2 detik untuk menghindari rate limit
            time.sleep(2)
            
        except Exception as e:
            print(f"[-] Gagal mengunduh {slug}: {e}")

if __name__ == "__main__":
    main()
