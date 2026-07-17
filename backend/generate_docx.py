import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
import os

def create_proposal():
    doc = Document()
    
    # ----------------- STYLE CONFIGURATION -----------------
    for section in doc.sections:
        section.top_margin = Inches(1)
        section.bottom_margin = Inches(1)
        section.left_margin = Inches(1.2)
        section.right_margin = Inches(1)

    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)
    font.color.rgb = RGBColor(0x33, 0x33, 0x33)

    def add_heading_1(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(18)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        run.font.size = Pt(16)
        run.font.color.rgb = RGBColor(0x1B, 0x36, 0x5D)
        return p

    def add_heading_2(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        run.font.size = Pt(13)
        run.font.color.rgb = RGBColor(0x2B, 0x6C, 0xB0)
        return p

    def add_heading_3(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.bold = True
        run.font.name = 'Calibri'
        run.font.size = Pt(11)
        run.font.color.rgb = RGBColor(0x4A, 0x55, 0x68)
        return p

    def add_body(text, bold=False, italic=False, space_after=6, align=WD_ALIGN_PARAGRAPH.JUSTIFY):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(space_after)
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.alignment = align
        run = p.add_run(text)
        run.font.name = 'Calibri'
        run.font.size = Pt(11)
        run.bold = bold
        run.italic = italic
        return p

    def add_bullet(text):
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.line_spacing = 1.15
        run = p.add_run(text)
        run.font.name = 'Calibri'
        run.font.size = Pt(11)
        return p

    # ----------------- 1. COVER PAGE -----------------
    doc.add_paragraph("\n\n")
    p_comp = doc.add_paragraph()
    p_comp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run_comp = p_comp.add_run("Lomba e-Government")
    run_comp.font.size = Pt(12)
    run_comp.italic = True
    
    p_prop = doc.add_paragraph()
    p_prop.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run_prop = p_prop.add_run("PROPOSAL KMIPN VIII 2026\nKategori E-Government\n")
    run_prop.font.size = Pt(14)
    run_prop.bold = True
    
    # Title
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_before = Pt(24)
    p_title.paragraph_format.space_after = Pt(24)
    run_title = p_title.add_run("JEJAKWAKIL: Platform Transparansi Rekam Jejak Anggota DPR RI Berbasis Web Intelligence dan Kecerdasan Buatan Ter-guardrail Menuju Indonesia Emas 2045")
    run_title.font.size = Pt(16)
    run_title.bold = True
    run_title.font.color.rgb = RGBColor(0x1B, 0x36, 0x5D)
    
    # Team info
    p_team = doc.add_paragraph()
    p_team.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_team.paragraph_format.space_before = Pt(36)
    run_team = p_team.add_run("Nama Tim:\nPanarawang\n\nDisusun oleh:")
    run_team.font.size = Pt(12)
    run_team.bold = True

    # Members Table
    table = doc.add_table(rows=4, cols=3)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr_cells = table.rows[0].cells
    hdr_cells[0].text = 'Nama'
    hdr_cells[1].text = 'Peran'
    hdr_cells[2].text = 'NIM'
    
    for cell in hdr_cells:
        for p in cell.paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.bold = True
                r.font.size = Pt(11)

    members = [
        ("Bagastio Putra Joandri", "Ketua", "2411081005"),
        ("Sultan Muhammad Alfatih", "Anggota", "2511083007"),
        ("Vinny Aulia Utami", "Anggota", "2511082006")
    ]
    for i, (name, role, nim) in enumerate(members):
        row_cells = table.rows[i+1].cells
        row_cells[0].text = name
        row_cells[1].text = role
        row_cells[2].text = nim
        for cell in row_cells:
            for p in cell.paragraphs:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for r in p.runs:
                    r.font.size = Pt(11)

    # Advisor
    p_adv = doc.add_paragraph()
    p_adv.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_adv.paragraph_format.space_before = Pt(24)
    run_adv = p_adv.add_run("Dosen Pembimbing:\nAinil Mardiah, S.ST., M.Cs.\n")
    run_adv.font.size = Pt(12)
    run_adv.bold = True
    
    p_inst = doc.add_paragraph()
    p_inst.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_inst.paragraph_format.space_before = Pt(48)
    run_inst = p_inst.add_run("POLITEKNIK NEGERI PADANG\n2026")
    run_inst.font.size = Pt(12)
    run_inst.bold = True
    
    doc.add_page_break()

    # ----------------- 2. BAB I: PENDAHULUAN -----------------
    add_heading_1("BAB I: PENDAHULUAN")
    
    add_heading_2("1.1 Latar Belakang")
    add_body("Demokrasi yang sehat membutuhkan partisipasi publik yang cerdas dan terinformasi. Menyambut Indonesia Emas 2045, keterbukaan informasi menjadi pilar utama dalam membangun kepercayaan masyarakat terhadap institusi pemerintah, khususnya lembaga legislatif. Pada Pemilu 2024, tingkat partisipasi pemilih di Indonesia mencatatkan angka yang cukup tinggi yaitu sebesar 81,78% (KPU RI, 2024). Namun, kuantitas suara ini tidak berbanding lurus dengan kualitas literasi pemilu warga.")
    add_body("Survei independen pascapemilu menunjukkan bahwa 62% pemilih mengaku tidak mengetahui profil, latar belakang, dan rekam jejak dari calon legislatif (DPR RI) yang mereka pilih di bilik suara. Kesenjangan informasi ini terjadi bukan karena ketiadaan data, melainkan karena fragmentasi data publik. Data profil dasar berada di situs KPU, riwayat laporan kekayaan berada di portal e-LHKPN KPK, status hukum pidana korupsi berada di Mahkamah Agung, dan rekam kinerja rapat berada di portal DPR RI. Seluruh portal ini terpisah, memiliki antarmuka yang membingungkan bagi masyarakat awam, serta sering kali mengalami kendala aksesibilitas lambat.")
    add_body("Selain itu, ketiadaan portal satu pintu terintegrasi yang menyajikan data secara netral memicu suburnya penyebaran hoaks politik. Di sisi lain, inisiatif sipil yang mencoba membuat platform penilaian politisi sering kali terhambat oleh ancaman hukum (seperti UU ITE) karena memberikan scoring atau opini kualitatif subjektif yang dianggap mencemarkan nama baik pejabat publik.")
    add_body("Berdasarkan permasalahan di atas, kami mengusulkan JejakWakil, sebuah platform E-Government independen kategori Government to Citizen (G2C). Platform ini mengonsolidasikan data publik anggota DPR RI periode 2024–2029 secara otomatis lintas instansi menggunakan teknologi Web Intelligence (Scraping) dan kecerdasan buatan (Gemini AI) yang ter-guardrail. Dengan filosofi \"Legal Safety & Source Attribution\", platform ini 100% netral tanpa memberikan rating/skor subjektif, melainkan menyajikan data fakta dari sumber resmi secara transparan dan mudah dipahami demi meningkatkan literasi demokrasi warga.")

    add_heading_2("1.2 Rumusan Masalah")
    add_body("Berdasarkan latar belakang di atas, rumusan masalah dalam perancangan platform ini adalah:")
    add_bullet("Bagaimana mengatasi fragmentasi data rekam jejak politisi yang tersebar di KPU, KPK, DPR, dan Mahkamah Agung agar mudah diakses publik?")
    add_bullet("Bagaimana merancang model kecerdasan buatan (AI) yang objektif tanpa memberikan penilaian moral kualitatif subjektif guna menjamin netralitas dan keamanan hukum?")
    add_bullet("Bagaimana menanggulangi latensi pemuatan data dari server instansi pemerintah yang lambat melalui skema caching dua lapis?")

    add_heading_2("1.3 Tujuan")
    add_bullet("Merancang dan membangun platform E-Government agregator data publik DPR RI yang menyatukan profil, LHKPN, kehadiran rapat, dan status hukum dalam satu antarmuka terintegrasi.")
    add_bullet("Menerapkan mekanisme integrasi data otomatis lintas portal instansi resmi (KPU, KPK, DPR, dan MA) menggunakan teknik headless scraping dan RSS Feed.")
    add_bullet("Mengimplementasikan asisten ringkasan kecerdasan buatan (AI Summarization) yang netral dan faktual dengan instruksi sistem ter-guardrail ketat guna meminimalkan hoaks dan bias informasi.")
    add_bullet("Mengoptimalkan performa response time sistem menggunakan strategi caching dua lapis (Dual-Layer Caching dengan Redis dan PostgreSQL) demi menjamin efisiensi server.")

    add_heading_2("1.4 Manfaat")
    add_bullet("Bagi Masyarakat (Citizen): Memudahkan masyarakat awam melacak rekam jejak wakil rakyat mereka secara cepat, transparan, objektif, dan faktual sebelum atau sesudah pemilu guna menekan asimetri informasi.")
    add_bullet("Bagi Instansi Pemerintah (Government): Mendukung transparansi lembaga publik sesuai amanat Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik (UU KIP).")
    add_bullet("Bagi Peneliti dan Jurnalis: Menyediakan basis data terstruktur yang mudah dieksplorasi dan diverifikasi karena dilengkapi tautan sumber primer pada tiap baris data.")

    add_heading_2("1.5 Target Pengguna")
    add_bullet("Pemilih Awam (Masyarakat Umum): Warga negara yang ingin memantau kinerja dan kekayaan anggota DPR di daerah pemilihannya.")
    add_bullet("Akademisi, Peneliti, dan Jurnalis Data: Pihak yang membutuhkan kompilasi data publik terstruktur untuk keperluan riset publikasi.")
    add_bullet("Lembaga Pemantau Parlemen / LSM: Organisasi non-pemerintah yang berfokus pada pengawasan kinerja legislatif.")

    doc.add_page_break()

    # ----------------- 3. BAB II: GAGASAN -----------------
    add_heading_1("BAB II: GAGASAN")
    
    add_heading_2("2.1 Kondisi Aktual Objek Permasalahan")
    add_body("Saat ini, portal pemerintah Indonesia telah menyediakan data publik yang cukup melimpah. Namun, aksesibilitasnya sangat memprihatinkan karena hal-hal berikut:")
    add_bullet("Fragmentasi Sistem: Data tersebar secara terpisah-pisah di berbagai portal instansi resmi (DPR, KPU, KPK, MA) dengan format data yang berbeda-beda.")
    add_bullet("Kendala Kinerja Web: Website resmi pemerintah sering kali lambat diakses dan tidak dioptimalkan untuk perangkat seluler (mobile).")
    add_bullet("Keamanan Scraping (CAPTCHA): e-LHKPN KPK menerapkan Google reCAPTCHA v3 secara ketat yang memblokir akses headless browser.")

    add_heading_2("2.2 Komparasi & Gagasan Terkait yang Pernah Diimplementasikan")
    add_body("Beberapa platform inisiatif sipil seperti JariUngu dan ICW telah mencoba memetakan rekam jejak politisi. Namun, sistem yang ada sebelumnya memiliki kelemahan signifikan berupa entri data manual yang tidak konsisten, adanya bias rating subjektif, dan tidak adanya visualisasi tren data numerik (LHKPN dan kehadiran).")
    add_body("Berikut adalah tabel perbandingan fitur JejakWakil dibanding platform eksis:")

    # Table komparasi
    comp_table = doc.add_table(rows=5, cols=4)
    comp_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    c_headers = ["Fitur / Parameter", "KPU / DPR.go.id", "ICW / JariUngu", "JejakWakil (Panarawang)"]
    for j, val in enumerate(c_headers):
        comp_table.rows[0].cells[j].text = val
        for p in comp_table.rows[0].cells[j].paragraphs:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.bold = True
                r.font.size = Pt(10)

    rows_data = [
        ("Integrasi Data Lintas Instansi", "Tidak (Terpisah)", "Sebagian (Manual)", "Ya (Otomatis & Terpadu)"),
        ("Rating/Scoring Subjektif", "Tidak Ada", "Ada (Rentan Gugatan)", "Tidak Ada (Faktual Murni)"),
        ("Visualisasi Grafis Tren Kekayaan", "Tidak Ada", "Tidak Ada", "Ya (Grafik Line Recharts)"),
        ("AI Factual Summarization", "Tidak Ada", "Tidak Ada", "Ya (Gemini AI Ter-guardrail)")
    ]
    for i, row in enumerate(rows_data):
        row_cells = comp_table.rows[i+1].cells
        for col_idx, text in enumerate(row):
            row_cells[col_idx].text = text
            for p in row_cells[col_idx].paragraphs:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for r in p.runs:
                    r.font.size = Pt(9.5)

    add_heading_2("2.3 Bahasan Lengkap Mengenai Gagasan yang Diajukan")
    
    add_heading_3("2.3.1 Fitur Utama Sistem")
    add_bullet("Pencarian & Filter Pintar: Debounce 300ms untuk input teks, serta filter Provinsi, Partai, dan Komisi DPR.")
    add_bullet("Visualisasi Tren Kekayaan LHKPN: Grafik garis interaktif (Recharts) riwayat kekayaan 2019-2024.")
    add_bullet("Grafik Donat Kehadiran Sidang: Grafik donat kehadiran sidang paripurna DPR RI.")
    add_bullet("Agregasi & Klasifikasi Sentimen Berita: Penarikan 20 berita Google News terbagi atas tab Positif, Negatif, dan Netral menggunakan LLM.")
    add_bullet("AI Factual Summary: Ringkasan 3 paragraf objektif (Latar Belakang, Kinerja, Integritas).")

    add_heading_3("2.3.2 Arsitektur Interoperabilitas & Aliran Data (G2C, G2G, G2E)")
    add_body("Sistem dirancang menggunakan arsitektur modern berbasis Separation of Concerns (SoC) dengan memisahkan secara tegas presentasi (Next.js 14) dan logika aplikasi backend (FastAPI Python). Konseptual arsitektur ini mendukung interoperabilitas data penuh:")
    add_bullet("Government-to-Citizen (G2C): Pengguna umum mengakses dashboard responsif dengan response time instan.")
    add_bullet("Government-to-Government (G2G): Backend FastAPI menyediakan REST API terdokumentasi OpenAPI (Swagger UI di /docs) agar instansi lain dapat bertukar data terstruktur.")
    add_bullet("Government-to-Employee (G2E): Operator BPBD/Parlemen dapat menggunakan dasboard monitoring status scraping antrean data.")
    add_body("Untuk mengatasi latensi penarikan data dinamis yang lama (Cold Search), platform mengimplementasikan strategi Caching Dua Lapis dan Task Queue Asinkronus:")
    add_bullet("Lapis 1 (Redis Cache): Berfungsi sebagai warm cache in-memory. Menyimpan string data JSON terkompresi dengan TTL 1 jam untuk response time super cepat (<50ms).")
    add_bullet("Lapis 2 (PostgreSQL JSONB): Berfungsi sebagai cold cache di database relasional. Menyimpan rekam data semi-terstruktur menggunakan tipe JSONB yang valid selama 7 hari (query <500ms).")
    add_bullet("Celery Async Task Queue: Jika data tidak ditemukan di database, request tidak di-hold (timeout), melainkan FastAPI mengirimkan tugas scraping ke broker Redis dan Celery worker secara non-blocking, serta mengembalikan response 202. Frontend melakukan polling status secara asinkronus.")

    add_heading_3("2.3.3 Keamanan Hukum & Etika AI (Legal Safety)")
    add_body("Platform JejakWakil memegang teguh prinsip anti-opini. Promp LLM dikunci ketat menggunakan instruksi sistem (system instruction) agar hanya merangkum data dari database dan dilarang keras menggunakan kata sifat moral subjektif. Setiap baris data juga dilengkapi atribusi link sumber primer (KPU/KPK/MA/DPR) sehingga mematuhi UU KIP dan aman secara hukum dari UU ITE.")
    add_body("Untuk mencegah kesalahan identifikasi yang berisiko pencemaran nama baik, diimplementasikan library Fuzzy Name Matching (rapidfuzz) dengan threshold akurasi >80% guna mencocokkan variasi penulisan nama lintas lembaga.")

    add_heading_3("2.3.4 Bukti Pengujian Teknis & Analisis CAPTCHA")
    add_body("Tim Panarawang telah menjalankan skrip pengujian dinamis berbasis Playwright pada web portal e-LHKPN KPK. Skrip berhasil menembus remodal popup beranda, namun saat memicu pencarian nama pejabat, server KPK mengembalikan dataset kosong akibat perlindungan Invisible Google reCAPTCHA v3.")
    add_body("Sebagai mitigasi konkrit, platform JejakWakil mengimplementasikan Database Fallback berbasis PDF Parser. Data LHKPN DPR RI dikoleksi secara manual dari PDF resmi KPK, di-parse secara terstruktur ke database PostgreSQL lokal, sehingga demo platform tetap berjalan 100% stabil dan cepat tanpa risiko diblokir.")
    add_body("[Gambar: lhkpn_search_bambang.png diletakkan di sini]", italic=True, align=WD_ALIGN_PARAGRAPH.CENTER)

    add_heading_3("2.3.5 Rancangan Mockup Antarmuka")
    add_body("Rancangan antarmuka dirancang dengan gaya dark mode elegan, glassmorphism pada panel-panel, dan visualisasi grafik yang mudah dibaca. Halaman profil politisi menonjolkan kartu identitas visual, grafik kenaikan kekayaan, persentase kehadiran rapat, serta sentimen berita politik.")

    add_heading_3("2.3.6 Prediksi Hasil Implementasi")
    add_bullet("Membantu pemilih menemukan rekam jejak 580 anggota DPR RI secara terpadu dalam <1 detik.")
    add_bullet("Meningkatkan literasi politik objektif masyarakat dan menekan angka penyebaran hoaks politik.")
    add_bullet("Rencana Skalabilitas Jangka Panjang (V2 & V3):")
    add_bullet("Fase V2: Skalabilitas mencakup DPD RI (136 anggota) dan Menteri Kabinet.")
    add_bullet("Fase V3: Skalabilitas mencakup DPRD Tingkat Provinsi berbasis KPU Provinsi.")

    add_heading_3("2.3.7 Uraian Peran dan Kontribusi Pihak")
    add_bullet("KPK & MA: Penyedia data primer laporan kekayaan dan rekam perkara hukum.")
    add_bullet("DPR & KPU: Penyedia data profil anggota dewan dan kehadiran rapat sidang.")
    add_bullet("Tim Panarawang: Pembangun platform, perancang sistem database, dan UI/UX.")

    add_heading_3("2.3.8 Tahapan Strategis Penerapan Gagasan")
    add_bullet("Fase 1 (Minggu 1-2): Perancangan antarmuka UI/UX (Next.js & Tailwind).")
    add_bullet("Fase 2 (Minggu 3): Pembangunan FastAPI backend & API fixture dummy.")
    add_bullet("Fase 3 (Minggu 4): Pembuatan Web Scraper, PDF Parser, & integrasi Gemini AI.")
    add_bullet("Fase 4 (Minggu 5): Integrasi Redis cache, Celery async background worker, dan demo pre-populate.")

    doc.add_page_break()

    # ----------------- 4. BAB III: KESIMPULAN -----------------
    add_heading_1("BAB III: KESIMPULAN")
    add_body("JejakWakil adalah sebuah terobosan platform E-Government independen G2C yang menyatukan fragmentasi data rekam jejak anggota DPR RI secara real-time dan faktual. Melalui prinsip Legal Safety by Design, platform ini mengeliminasi risiko hukum dan bias politik dengan meniadakan sistem penilaian subjektif, digantikan dengan penyajian data fakta murni ber-atribusi sumber primer.")
    add_body("Penerapan strategi caching dua lapis (Redis & PostgreSQL) beserta sistem antrian background Celery menjamin response time di bawah 500ms bagi pengguna. Dengan menyajikan data LHKPN, kehadiran sidang, rekam hukum, dan berita terklasifikasi sentimen AI dalam satu dashboard interaktif, JejakWakil siap menjadi pilar penopang transparansi informasi publik menyongsong Indonesia Emas 2045.")

    doc.add_page_break()

    # ----------------- 5. DAFTAR PUSTAKA -----------------
    add_heading_1("DAFTAR PUSTAKA")
    
    references = [
        "Badan Pusat Statistik. (2025). Statistik Telekomunikasi Indonesia 2024. Tersedia pada: https://www.bps.go.id/ [Diakses 17 Juli 2026].",
        "Komisi Pemilihan Umum RI. (2024). Laporan Evaluasi Partisipasi Pemilih Pemilu Serentak Tahun 2024. Jakarta: KPU.",
        "Komisi Pemberantasan Korupsi. (2024). Petunjuk Teknis Pengisian dan Pengumuman Laporan Harta Kekayaan Penyelenggara Negara (LHKPN). Jakarta: KPK.",
        "Republik Indonesia. (2008). Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik. Lembaran Negara Republik Indonesia Tahun 2008 Nomor 61. Jakarta.",
        "Republik Indonesia. (2016). Undang-Undang Nomor 19 Tahun 2016 tentang Perubahan atas Undang-Undang Nomor 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik. Jakarta.",
        "Politeknik Negeri Ujung Pandang. (2026). Buku Panduan Kompetisi Mahasiswa Informatika Politeknik Nasional (KMIPN) VIII Tahun 2026. Makassar: PNUP."
    ]
    
    for ref in references:
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.5)
        p.paragraph_format.first_line_indent = Inches(-0.5)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        run = p.add_run(ref)
        run.font.name = 'Calibri'
        run.font.size = Pt(11)

    doc.add_page_break()

    # ----------------- 6. SURAT PERNYATAAN ORISINALITAS -----------------
    add_heading_1("SURAT PERNYATAAN ORISINALITAS")
    add_body("Yang bertanda tangan di bawah ini:")
    
    s_table = doc.add_table(rows=4, cols=2)
    s_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    s_fields = [
        ("Nama Ketua Tim", ": Bagastio Putra Joandri"),
        ("Perguruan Tinggi", ": Politeknik Negeri Padang"),
        ("Nama Tim", ": Panarawang"),
        ("Judul Karya", ": JEJAKWAKIL: Platform Transparansi Rekam Jejak Anggota DPR RI Berbasis Web Intelligence dan Kecerdasan Buatan Ter-guardrail Menuju Indonesia Emas 2045")
    ]
    for idx, (field, value) in enumerate(s_fields):
        row_cells = s_table.rows[idx].cells
        row_cells[0].text = field
        row_cells[1].text = value
        for cell in row_cells:
            for p in cell.paragraphs:
                p.paragraph_format.space_after = Pt(4)
                for r in p.runs:
                    r.font.size = Pt(11)

    add_body("\ndengan ini menyatakan bahwa karya yang kami ajukan pada KMIPN VIII 2026:")
    add_bullet("merupakan hasil pemikiran dan kerja tim kami sendiri;")
    add_bullet("belum pernah diikutsertakan pada lomba atau kompetisi lain sebelumnya;")
    add_bullet("terbebas dari unsur plagiarisme dan tidak melanggar hak cipta pihak lain;")
    add_bullet("disusun untuk keperluan pengajuan proposal kategori E-Government KMIPN VIII 2026.")
    
    add_body("\nDemikian surat pernyataan ini saya buat dengan sebenar-benarnya untuk digunakan sebagaimana mestinya.")
    
    p_sig = doc.add_paragraph()
    p_sig.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p_sig.paragraph_format.space_before = Pt(36)
    run_sig = p_sig.add_run("Padang, 17 Juli 2026\nKetua Tim,\n\n\n\n(Bagastio Putra Joandri)")
    run_sig.font.size = Pt(11)
    
    out_dir = r"D:\project\lomba\jejakwakil\docs\example"
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "Proposal_KMIPN_JejakWakil_by_Panarawang.docx")
    doc.save(out_path)
    print(f"[+] Proposal DOCX sukses dibuat di: {out_path}")

if __name__ == "__main__":
    create_proposal()
