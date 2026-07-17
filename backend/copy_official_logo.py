import os
import shutil

BRAIN_DIR = r"C:\Users\M S I\.gemini\antigravity\brain\5e6e8430-6f79-41d0-bedc-15bd0ffcc17a"
FRONTEND_IMAGES = r"D:\project\lomba\jejakwakil\frontend\public\images"

# Tentukan file logo resmi terbaru hasil generator
gen_logo_path = None
for f in os.listdir(BRAIN_DIR):
    if f.startswith("jejakwakil_official_logo") and f.endswith(".png"):
        gen_logo_path = os.path.join(BRAIN_DIR, f)
        break

def main():
    os.makedirs(FRONTEND_IMAGES, exist_ok=True)
    if gen_logo_path and os.path.exists(gen_logo_path):
        dest_logo = os.path.join(FRONTEND_IMAGES, "logo.png")
        shutil.copy(gen_logo_path, dest_logo)
        print(f"[+] Sukses menyalin logo resmi ke: {dest_logo}")
    else:
        print("[-] Gagal mendeteksi berkas logo resmi hasil generator.")

if __name__ == "__main__":
    main()
