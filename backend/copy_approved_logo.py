import os
import shutil

src_logo = r"C:\Users\M S I\.gemini\antigravity\brain\5e6e8430-6f79-41d0-bedc-15bd0ffcc17a\jejakwakil_logo_straight_stamp_1784311390170.png"
dest_logo = r"D:\project\lomba\jejakwakil\frontend\public\images\logo.png"

def main():
    dest_dir = os.path.dirname(dest_logo)
    os.makedirs(dest_dir, exist_ok=True)
    if os.path.exists(src_logo):
        shutil.copy(src_logo, dest_logo)
        print(f"[+] Sukses menyalin logo disetujui ke: {dest_logo}")
    else:
        print(f"[-] Gagal mendeteksi berkas logo asal: {src_logo}")

if __name__ == "__main__":
    main()
