import os
import urllib.request
import shutil

dest_path = r"D:\project\lomba\jejakwakil\frontend\public\images\tokoh\bambang-wuryanto.jpg"
fallback_url = "https://upload.wikimedia.org/wikipedia/commons/2/2f/Bambang_Wuryanto.jpg"

def main():
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    
    print(f"[*] Mengunduh potret Bambang Wuryanto dari {fallback_url}")
    try:
        req = urllib.request.Request(fallback_url, headers=headers)
        with urllib.request.urlopen(req) as resp, open(dest_path, 'wb') as out_file:
            shutil.copyfileobj(resp, out_file)
        print("[+] Sukses mengunduh foto Bambang Wuryanto")
    except Exception as e:
        print(f"[-] Gagal mengunduh: {e}")

if __name__ == "__main__":
    main()
