"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { mockPoliticians, Politician } from "../lib/mockData";
import { Search, Filter, Shield, Award, Users, Landmark, AlertCircle, ArrowRight, Newspaper, FileText, CheckCircle, ChevronLeft, ChevronRight, Calendar, Scale, BarChart3, Fingerprint } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedParty, setSelectedParty] = useState("Semua");
  const [selectedCommission, setSelectedCommission] = useState("Semua");
  const [selectedProvince, setSelectedProvince] = useState("Semua");
  const [filteredPoliticians, setFilteredPoliticians] = useState<Politician[]>(mockPoliticians);

  // States untuk Slider Background Hero (Hanya gambar yang bergeser di sebelah kanan)
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideImages = [
    "/images/dpr_bg.png",
    "/images/istana_bg.png"
  ];

  // Auto slide gambar di sisi kanan (setiap 5 detik)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slideImages.length]);

  // Filter Logic (dengan debounce input 300ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      const results = mockPoliticians.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.dapil.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesParty = selectedParty === "Semua" || p.party === selectedParty;
        const matchesCommission =
          selectedCommission === "Semua" || p.commission === selectedCommission;
        const matchesProvince =
          selectedProvince === "Semua" || p.province === selectedProvince;

        return matchesSearch && matchesParty && matchesCommission && matchesProvince;
      });
      setFilteredPoliticians(results);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchQuery, selectedParty, selectedCommission, selectedProvince]);

  // Ambil daftar unique partai, komisi, dan provinsi untuk dropdown
  const parties = ["Semua", ...Array.from(new Set(mockPoliticians.map((p) => p.party)))];
  const commissions = ["Semua", ...Array.from(new Set(mockPoliticians.map((p) => p.commission)))];
  const provinces = ["Semua", ...Array.from(new Set(mockPoliticians.map((p) => p.province)))];

  // Data Berita Parlemen Terkini (Simulasi Live Feed)
  const [hotNews] = useState([
    {
      judul: "DPR RI Selaraskan Pembahasan Rencana Undang-Undang Hukum Nasional Bersama Kejaksaan Agung",
      media: "Antara News",
      tanggal: "17 Juli 2026",
      image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&auto=format&fit=crop",
      snippet: "Sidang paripurna Komisi III DPR RI membahas penguatan instrumen hukum nasional dan pencegahan tindak pidana korupsi lintas daerah secara intensif."
    },
    {
      judul: "Ketua DPR Tekankan Pentingnya Evaluasi Penggunaan Anggaran Pendidikan 20% APBN",
      media: "Detikcom",
      tanggal: "17 Juli 2026",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200&auto=format&fit=crop",
      snippet: "DPR mendorong verifikasi penyaluran anggaran agar tepat sasaran di daerah tertinggal."
    },
    {
      judul: "DPR RI Pimpin Delegasi Kerjasama Bilateral Energi Bersama Parlemen Uni Eropa",
      media: "Kompas",
      tanggal: "16 Juli 2026",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&auto=format&fit=crop",
      snippet: "Komisi VII DPR RI menyepakati poin transisi energi berkelanjutan menuju target emisi nol bersih."
    },
    {
      judul: "Badan Legislasi DPR RI Bahas Draf Regulasi Baru Keamanan Siber Nasional",
      media: "Tempo",
      tanggal: "15 Juli 2026",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&auto=format&fit=crop",
      snippet: "Rapat kerja Komisi I dan Kemenkominfo menyepakati penajaman sanksi bagi penyalahgunaan data."
    }
  ]);

  const [isLoadingNews, setIsLoadingNews] = useState(false);

  // Simulasikan pemanggilan real-time feed politik saat halaman dimuat
  useEffect(() => {
    setIsLoadingNews(true);
    const timer = setTimeout(() => {
      setIsLoadingNews(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      {/* 1. Hero Section Split 2-Kolom (Khas DPR RI: Aksen Emas & Latar Belakang Gradasi 50/50) */}
      <section className="w-full max-w-[1360px] mx-auto rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col md:flex-row overflow-hidden h-auto md:h-[350px]">

        {/* Kolom Kiri: Teks Tetap, Gradasi Navy Halus, Aksen Emas (50% Lebar) */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 flex flex-col justify-between space-y-5 bg-gradient-to-br from-white to-[#0A2540]/5">
          <div className="space-y-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0A2540]/10 text-[#0A2540]">
                Portal Keterbukaan Informasi Publik
              </span>
              <p className="text-[10px] text-[#64748B] font-extrabold tracking-widest uppercase">
                INTEGRATED LEGISLATIVE TRACKING SYSTEM
              </p>
            </div>

            {/* Judul Utama dengan Garis Aksen Emas Vertikal khas Web DPR RI */}
            <div className="border-l-4 border-[#D97706] pl-3.5 space-y-0.5">
              <h1 className="text-2xl sm:text-3.2xl font-black tracking-tight text-[#0F172A] leading-none">
                TRANSPARANSI DATA &
              </h1>
              <h2 className="text-2xl sm:text-3.2xl font-black tracking-tight text-[#0A2540] leading-none">
                REKAM JEJAK PARLEMEN
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#475569] font-bold leading-relaxed text-justify">
              Selamat datang di portal independen monitoring kinerja legislatif. Akses data valid mengenai kehadiran sidang paripurna dewan, pelaporan e-LHKPN KPK, serta rekam perkara hukum MA secara terbuka demi mewujudkan demokrasi yang transparan.
            </p>
          </div>

          {/* Statistik Cepat */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center font-bold text-[10px] sm:text-xs">
            <div className="p-1.5 bg-white border border-slate-200 rounded shadow-sm">
              <span className="text-[#0A2540] text-sm sm:text-base font-black block">580</span>
              <span className="text-[8px] text-[#64748B] uppercase tracking-wider">Anggota Dewan</span>
            </div>
            <div className="p-1.5 bg-white border border-slate-200 rounded shadow-sm">
              <span className="text-[#0A2540] text-sm sm:text-base font-black block">11</span>
              <span className="text-[8px] text-[#64748B] uppercase tracking-wider">Komisi Kerja</span>
            </div>
            <div className="p-1.5 bg-white border border-slate-200 rounded shadow-sm">
              <span className="text-[#0A2540] text-sm sm:text-base font-black block">100%</span>
              <span className="text-[8px] text-[#64748B] uppercase tracking-wider">Data Faktual</span>
            </div>
            <div className="p-1.5 bg-white border border-slate-200 rounded shadow-sm">
              <span className="text-[#0A2540] text-sm sm:text-base font-black block">&lt; 1 Detik</span>
              <span className="text-[8px] text-[#64748B] uppercase tracking-wider">Kecepatan Muat</span>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Slider Gambar Gedung Penuh (DPR & Istana - 50% Lebar) */}
        <div className="w-full md:w-1/2 h-[200px] md:h-full relative overflow-hidden bg-slate-100 shrink-0 border-t md:border-t-0 md:border-l border-slate-200">
          {slideImages.map((img, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              style={{
                backgroundImage: `url('${img}')`,
              }}
            />
          ))}

          {/* Indikator Slider & Tombol Manual Sisi Kanan */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-3 bg-white/80 backdrop-blur px-2.5 py-1.5 rounded border border-slate-200 shadow-sm text-xs font-bold">
            {/* Dots */}
            <div className="flex gap-1.5">
              {slideImages.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setCurrentSlide(dotIdx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${dotIdx === currentSlide ? "bg-[#0A2540] w-3" : "bg-[#0A2540]/30"
                    }`}
                />
              ))}
            </div>
            {/* Manual arrows */}
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slideImages.length) % slideImages.length)}
                className="p-0.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-[#0A2540]"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slideImages.length)}
                className="p-0.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-[#0A2540]"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Menu Layanan Akses Informasi Cepat (Mengadaptasi Menu Ikon Beranda dpr.go.id) */}
      <section className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href="/analytics" className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-3 hover:border-[#0A2540] transition-colors group">
          <div className="w-10 h-10 rounded bg-[#0A2540]/5 flex items-center justify-center text-[#0A2540] group-hover:bg-[#0A2540] group-hover:text-white transition-colors shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-[#0F172A]">Keaktifan Rapat</h4>
            <p className="text-[10px] text-[#64748B] font-bold">Rasio presensi sidang komisi</p>
          </div>
        </Link>

        <a href="#search-section" className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-3 hover:border-[#0A2540] transition-colors group">
          <div className="w-10 h-10 rounded bg-[#0A2540]/5 flex items-center justify-center text-[#0A2540] group-hover:bg-[#0A2540] group-hover:text-white transition-colors shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-[#0F172A]">Laporan Harta</h4>
            <p className="text-[10px] text-[#64748B] font-bold">Tren nominal kekayaan LHKPN</p>
          </div>
        </a>

        <Link href="/about" className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-3 hover:border-[#0A2540] transition-colors group">
          <div className="w-10 h-10 rounded bg-[#0A2540]/5 flex items-center justify-center text-[#0A2540] group-hover:bg-[#0A2540] group-hover:text-white transition-colors shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-[#0F172A]">Kepatuhan Hukum</h4>
            <p className="text-[10px] text-[#64748B] font-bold">Rekam amar putusan Mahkamah Agung</p>
          </div>
        </Link>

        <Link href="/about" className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-3 hover:border-[#0A2540] transition-colors group">
          <div className="w-10 h-10 rounded bg-[#0A2540]/5 flex items-center justify-center text-[#0A2540] group-hover:bg-[#0A2540] group-hover:text-white transition-colors shrink-0">
            <Fingerprint className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-[#0F172A]">Formulir G2C</h4>
            <p className="text-[10px] text-[#64748B] font-bold">Aduan verifikasi koreksi data</p>
          </div>
        </Link>
      </section>

      {/* 3. Informasi Sumber Data Resmi (Tabel Validitas) */}
      <section className="max-w-7xl mx-auto p-4 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
        <h3 className="text-xs font-extrabold text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1">
          <FileText className="w-3.5 h-3.5" /> Referensi & Validitas Sumber Data Platform
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-semibold text-[#475569]">
          <div className="flex items-center gap-2 p-2 bg-[#F8FAFC] rounded border border-slate-100">
            <CheckCircle className="w-4 h-4 text-[#0A2540] shrink-0" />
            <div>
              <p className="text-[#0F172A] font-bold">Profil & Biodata</p>
              <p className="text-[10px] text-[#64748B]">Situs Resmi DPR / KPU</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#F8FAFC] rounded border border-slate-100">
            <CheckCircle className="w-4 h-4 text-[#0A2540] shrink-0" />
            <div>
              <p className="text-[#0F172A] font-bold">Tren Harta (LHKPN)</p>
              <p className="text-[10px] text-[#64748B]">e-LHKPN KPK RI</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#F8FAFC] rounded border border-slate-100">
            <CheckCircle className="w-4 h-4 text-[#0A2540] shrink-0" />
            <div>
              <p className="text-[#0F172A] font-bold">Presensi Sidang</p>
              <p className="text-[10px] text-[#64748B]">Sekretariat Jenderal DPR</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#F8FAFC] rounded border border-slate-100">
            <CheckCircle className="w-4 h-4 text-[#0A2540] shrink-0" />
            <div>
              <p className="text-[#0F172A] font-bold">Putusan Perkara</p>
              <p className="text-[10px] text-[#64748B]">Direktori Putusan MA</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Panel Pencarian & Penyaringan Data */}
      <section id="search-section" className="max-w-7xl mx-auto space-y-3">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
          <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-1.5">
            <Search className="w-4 h-4 text-[#0A2540]" /> Saring & Cari Anggota Dewan
          </h2>
        </div>

        {/* Input Text Box */}
        <div className="relative rounded border border-slate-300 overflow-hidden bg-white shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64748B]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-4 py-3 bg-transparent text-[#0F172A] placeholder-[#64748B] focus:ring-1 focus:ring-[#0A2540] focus:outline-none font-semibold text-sm"
            placeholder="Ketik nama legislator atau daerah pemilihan (dapil) untuk menyaring..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Multi Dropdown Filter */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded border border-slate-200 bg-white">
          <div className="flex flex-col gap-1 text-[11px] font-bold text-[#0A2540]">
            <span>1. PARTAI POLITIK</span>
            <select
              className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
              value={selectedParty}
              onChange={(e) => setSelectedParty(e.target.value)}
            >
              {parties.map((party) => (
                <option key={party} value={party}>
                  {party}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1 text-[11px] font-bold text-[#0A2540]">
            <span>2. KOMISI DPR RI</span>
            <select
              className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
              value={selectedCommission}
              onChange={(e) => setSelectedCommission(e.target.value)}
            >
              {commissions.map((comm) => (
                <option key={comm} value={comm}>
                  {comm}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1 text-[11px] font-bold text-[#0A2540]">
            <span>3. PROVINSI DAPIL</span>
            <select
              className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
            >
              {provinces.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* 5. Hasil Grid Anggota DPR (Padat & Rapih) */}
      <section className="space-y-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 text-xs font-bold text-[#0A2540]">
          <span>Daftar Anggota DPR Terfilter ({filteredPoliticians.length})</span>
          <span>Klik Tokoh untuk Detil Rekam Jejak</span>
        </div>

        {filteredPoliticians.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPoliticians.map((politician) => (
              <Link
                key={politician.slug}
                href={`/politician/${politician.slug}`}
                className="group flex flex-col justify-between p-4 rounded bg-white border border-slate-200 shadow-sm transition-all hover:border-[#0A2540] hover:bg-slate-50/50"
              >
                <div className="flex items-start gap-3">
                  {/* Foto Resmi Tokoh (Local Image / Fallback) */}
                  <div className="w-12 h-16 rounded border border-slate-200 overflow-hidden flex-shrink-0 relative bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={politician.photo_url}
                      alt={politician.name}
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center font-extrabold text-sm text-[#0A2540] bg-[#0A2540]/5 -z-10">
                      {politician.name.substring(0, 2)}
                    </div>
                  </div>
                  <div className="space-y-0.5 flex-grow">
                    <h3 className="font-bold text-xs sm:text-sm text-[#0F172A] group-hover:text-[#0A2540] transition-colors leading-tight">
                      {politician.name}
                    </h3>
                    <p className="text-[11px] text-[#0A2540] font-bold">
                      {politician.party}
                    </p>
                    <p className="text-[10px] text-[#64748B] font-semibold leading-tight">
                      Dapil: {politician.dapil}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4 pt-2 border-t border-slate-100 text-[10px] text-[#64748B] font-bold">
                  <div>
                    Kehadiran: <span className="text-[#0F172A] font-extrabold">{politician.attendance_data.persentase}%</span>
                  </div>
                  <div>
                    Harta LHKPN: <span className="text-[#0F172A] font-extrabold">Rp {(politician.lhkpn_data[politician.lhkpn_data.length - 1].total_harta / 1e9).toFixed(1)} M</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 max-w-md mx-auto space-y-2 border border-dashed border-slate-200 rounded bg-white">
            <AlertCircle className="w-8 h-8 text-[#0A2540] mx-auto" />
            <h3 className="font-bold text-sm text-[#0F172A]">Tokoh Tidak Ditemukan</h3>
            <p className="text-xs text-[#64748B] px-4 font-semibold">
              Gunakan nama lain, pastikan ejaan sesuai, atau sesuaikan saringan partai/komisi dewan Anda.
            </p>
          </div>
        )}
      </section>

      {/* 6. Umpan Berita Parlemen Terkini (Tata Letak 2/3 - 1/3) */}
      <section className="space-y-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between border-b-2 border-[#0A2540] pb-1 text-xs font-bold text-[#0A2540]">
          <h3 className="font-extrabold text-sm text-[#0F172A] flex items-center gap-1.5">
            <Newspaper className="w-4 h-4 text-[#0A2540]" /> Berita DPR RI / Parlemen Terkini
          </h3>
          <span className="text-[10px] bg-[#0A2540]/10 text-[#0A2540] px-2 py-0.5 rounded font-black tracking-wider uppercase">Live Feed Ter-update</span>
        </div>

        {isLoadingNews ? (
          <div className="text-center py-10 font-bold text-xs text-[#64748B]">
            Memuat Data Berita Terkini...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sisi Kiri: Headline Utama (Featured News - 2/3 Lebar) */}
            <div className="lg:col-span-2 flex flex-col justify-between p-4 rounded border border-slate-200 bg-white shadow-sm space-y-4 hover:border-[#0A2540] transition-colors">
              <div className="space-y-3">
                {/* Large Cover Image */}
                <div className="w-full h-[200px] sm:h-[260px] rounded overflow-hidden relative bg-slate-100 border border-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hotNews[0].image}
                    alt={hotNews[0].judul}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#0A2540] text-[#F8FAFC] text-[9px] font-black uppercase px-2 py-0.5 rounded shadow">
                    HEADLINE UTAMA
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-[#64748B] font-extrabold">
                    <span className="text-[#0A2540]">{hotNews[0].media}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">{hotNews[0].tanggal}</span>
                  </div>
                  <h4 className="font-black text-base sm:text-xl text-[#0F172A] hover:text-[#0A2540] transition-colors leading-tight">
                    <a href="#" onClick={(e) => e.preventDefault()}>{hotNews[0].judul}</a>
                  </h4>
                  <p className="text-xs sm:text-sm text-[#475569] font-medium leading-relaxed text-justify">
                    {hotNews[0].snippet} Portal berita e-Government DPR RI menyajikan rangkuman peristiwa legislasi dan rapat koordinasi antar komisi kerja parlemen ter-update secara berkala.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
                <a href="#" onClick={(e) => e.preventDefault()} className="text-[#0A2540] hover:underline">
                  Buka Artikel Lengkap ↗
                </a>
                <span className="text-[10px] text-[#64748B]">Editor: Admin Portal</span>
              </div>
            </div>

            {/* Sisi Kanan: Daftar Berita Lainnya (1/3 Lebar - Stack 3 Baris Runtut) */}
            <div className="space-y-4">
              {hotNews.slice(1).map((news, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded border border-slate-200 bg-white hover:border-[#0A2540] transition-colors shadow-sm flex gap-3 text-xs"
                >
                  {/* Thumbnail Kecil di Kiri */}
                  <div className="w-16 h-16 rounded overflow-hidden relative bg-slate-50 shrink-0 border border-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={news.image}
                      alt={news.judul}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Detil Info di Kanan */}
                  <div className="space-y-1 flex-grow">
                    <div className="flex items-center gap-1.5 text-[9px] text-[#64748B] font-extrabold">
                      <span className="text-[#0A2540]">{news.media}</span>
                      <span>·</span>
                      <span>{news.tanggal}</span>
                    </div>
                    <h5 className="font-bold text-[11px] sm:text-xs text-[#0F172A] hover:text-[#0A2540] transition-colors leading-snug line-clamp-2">
                      <a href="#" onClick={(e) => e.preventDefault()}>{news.judul}</a>
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 7. Banner Promosi Global Analytics */}
      <section className="bg-gradient-to-r from-[#0A2540]/5 to-[#0A2540]/10 border border-[#0A2540]/10 rounded-xl p-5 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 flex-grow text-center md:text-left">
          <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-[#0A2540]/10 text-[#0A2540]">
            Global Aggregate Insights
          </span>
          <h3 className="text-base font-extrabold text-[#0F172A]">
            Pantau Kinerja & Statistik Parlemen Secara Kolektif
          </h3>
          <p className="text-xs text-[#64748B] font-semibold max-w-xl">
            Akses grafik perbandingan keaktifan sidang Komisi I - XI, total aset LHKPN gabungan seluruh anggota dewan, dan rasio sentimen berita nasional.
          </p>
        </div>
        <Link
          href="/analytics"
          className="px-4 py-2.5 bg-[#0A2540] text-[#F8FAFC] rounded font-bold text-xs hover:bg-[#0A2540]/90 transition-colors flex items-center justify-center gap-1.5 shrink-0 group shadow-sm shadow-[#0A2540]/15"
        >
          <Landmark className="w-3.5 h-3.5" /> Buka Analisis Global
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </section>
    </div>
  );
}
