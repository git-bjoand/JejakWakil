import os
import shutil
import urllib.request

# Konfigurasi path
FRONTEND_PUBLIC = r"D:\project\lomba\jejakwakil\frontend\public"
IMAGES_DIR = os.path.join(FRONTEND_PUBLIC, "images")
TOKOH_DIR = os.path.join(IMAGES_DIR, "tokoh")

# Tentukan file gambar hasil generator (cari file paling baru dengan nama dpr_building_bg)
BRAIN_DIR = r"C:\Users\M S I\.gemini\antigravity\brain\5e6e8430-6f79-41d0-bedc-15bd0ffcc17a"
gen_bg_path = None
for f in os.listdir(BRAIN_DIR):
    if f.startswith("dpr_building_bg") and f.endswith(".png"):
        gen_bg_path = os.path.join(BRAIN_DIR, f)
        break

# Jalur gambar tokoh resmi Wikipedia
tokoh_urls = {
    "puan-maharani.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Puan_Maharani_Official_Portrait.jpg",
    "bambang-wuryanto.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Bambang_Wuryanto_DPR.jpg",
    "sufmi-dasco-ahmad.jpg": "https://upload.wikimedia.org/wikipedia/commons/8/87/Dasco_Ahmad_DPR.jpg",
    "rano-karno.jpg": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Rano_Karno_2019.jpg",
    "fadli-zon.jpg": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Fadli_Zons.jpg",
    "muhaimin-iskandar.jpg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Muhaimin_Iskandar_Official_Portrait.jpg",
    "edhie-baskoro.jpg": "https://upload.wikimedia.org/wikipedia/commons/a/af/Edhie_Baskoro_Yudhoyono_DPR.jpg",
    "meutya-hafid.jpg": "https://upload.wikimedia.org/wikipedia/commons/2/23/Meutya_Hafid_DPR.jpg",
    "habiburokhman.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Habiburokhman.jpg",
    "budi-budiman.jpg": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Budi_Budiman.jpg"
}

def setup():
    # Buat direktori jika belum ada
    os.makedirs(TOKOH_DIR, exist_ok=True)
    print("[+] Direktori gambar siap.")

    # 1. Salin background gedung DPR
    if gen_bg_path and os.path.exists(gen_bg_path):
        dest_bg = os.path.join(IMAGES_DIR, "dpr_bg.png")
        shutil.copy(gen_bg_path, dest_bg)
        print(f"[+] Berhasil menyalin background ke: {dest_bg}")
    else:
        print("[-] Gagal mendeteksi gambar generator background.")

    # 2. Download foto tokoh
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    for filename, url in tokoh_urls.items():
        dest_path = os.path.join(TOKOH_DIR, filename)
        if os.path.exists(dest_path):
            print(f"[~] File {filename} sudah ada lokal, skip.")
            continue
        try:
            print(f"[*] Mengunduh {filename} dari Wikipedia...")
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response, open(dest_path, 'wb') as out_file:
                shutil.copyfileobj(response, out_file)
            print(f"[+] Sukses mengunduh {filename}")
        except Exception as e:
            print(f"[-] Gagal mengunduh {filename}: {e}")

if __name__ == "__main__":
    setup()
