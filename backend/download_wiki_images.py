import os
import json
import urllib.request
import urllib.parse
import shutil

# Konfigurasi path
FRONTEND_PUBLIC = r"D:\project\lomba\jejakwakil\frontend\public"
IMAGES_DIR = os.path.join(FRONTEND_PUBLIC, "images")
TOKOH_DIR = os.path.join(IMAGES_DIR, "tokoh")

# Daftar pencarian Wikipedia untuk tiap tokoh
politicians_wiki = {
    "puan-maharani": "Puan Maharani",
    "bambang-wuryanto": "Bambang Wuryanto",
    "sufmi-dasco-ahmad": "Sufmi Dasco Ahmad",
    "rano-karno": "Rano Karno",
    "fadli-zon": "Fadli Zon",
    "muhaimin-iskandar": "Muhaimin Iskandar",
    "edhie-baskoro": "Edhie Baskoro Yudhoyono",
    "meutya-hafid": "Meutya Hafid",
    "habiburokhman": "Habiburokhman",
    "budi-budiman": "Budi Budiman"
}

# Tentukan file gambar hasil generator Istana Merdeka
BRAIN_DIR = r"C:\Users\M S I\.gemini\antigravity\brain\5e6e8430-6f79-41d0-bedc-15bd0ffcc17a"
gen_istana_path = None
for f in os.listdir(BRAIN_DIR):
    if f.startswith("istana_building_bg") and f.endswith(".png"):
        gen_istana_path = os.path.join(BRAIN_DIR, f)
        break

def download_portrait(slug, title):
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
    dest_path = os.path.join(TOKOH_DIR, f"{slug}.jpg")
    
    # Query API Wikipedia untuk mendapatkan URL gambar infobox
    encoded_title = urllib.parse.quote(title)
    api_url = f"https://id.wikipedia.org/w/api.php?action=query&titles={encoded_title}&prop=pageimages&format=json&pithumbsize=500"
    
    try:
        req = urllib.request.Request(api_url, headers=headers)
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            
        pages = data.get("query", {}).get("pages", {})
        page_id = list(pages.keys())[0]
        
        if page_id == "-1":
            print(f"[-] Tokoh '{title}' tidak ditemukan di Wikipedia.")
            return False
            
        thumbnail_url = pages[page_id].get("thumbnail", {}).get("source")
        if not thumbnail_url:
            print(f"[-] Potret untuk '{title}' tidak tersedia di API Wikipedia.")
            return False
            
        # Download file gambar
        print(f"[*] Mengunduh potret {slug} dari: {thumbnail_url}")
        req_img = urllib.request.Request(thumbnail_url, headers=headers)
        with urllib.request.urlopen(req_img) as img_resp, open(dest_path, 'wb') as out_file:
            shutil.copyfileobj(img_resp, out_file)
        print(f"[+] Sukses menyimpan {slug}.jpg")
        return True
        
    except Exception as e:
        print(f"[-] Gagal memproses {slug} ({title}): {e}")
        return False

def main():
    os.makedirs(TOKOH_DIR, exist_ok=True)
    
    # 1. Salin gambar Istana Merdeka
    if gen_istana_path and os.path.exists(gen_istana_path):
        dest_istana = os.path.join(IMAGES_DIR, "istana_bg.png")
        shutil.copy(gen_istana_path, dest_istana)
        print(f"[+] Sukses menyalin Istana Merdeka ke: {dest_istana}")
    else:
        print("[-] Gagal mendeteksi gambar generator Istana Merdeka.")
        
    # 2. Unduh potret tokoh
    for slug, title in politicians_wiki.items():
        download_portrait(slug, title)

if __name__ == "__main__":
    main()
