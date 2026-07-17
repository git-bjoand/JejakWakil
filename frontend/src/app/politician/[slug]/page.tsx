"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { mockPoliticians } from "../../../lib/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { ChevronLeft, ShieldAlert, ShieldCheck, Newspaper, AlertCircle, FileText, Landmark, Calendar, Award } from "lucide-react";

export default function PoliticianProfile() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  // Cari data politisi berdasarkan slug
  const politician = mockPoliticians.find((p) => p.slug === slug);

  if (!politician) {
    return (
      <div className="text-center py-20 max-w-md mx-auto space-y-4">
        <ShieldAlert className="w-16 h-16 text-[#0A2540] mx-auto animate-bounce" />
        <h2 className="text-2xl font-bold text-[#0F172A]">Tokoh Tidak Ditemukan</h2>
        <p className="text-sm text-[#64748B] font-semibold">
          Profil yang Anda cari tidak ada di database kami atau salah ejaan.
        </p>
        <button
          onClick={() => router.push("/")}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A2540] text-[#F8FAFC] rounded font-bold text-sm hover:bg-[#0A2540]/90 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Kembali ke Beranda
        </button>
      </div>
    );
  }

  // Persiapan data kehadiran untuk PieChart Recharts (Navy, Grey, Red-Crimson)
  const pieData = [
    { name: "Hadir", value: politician.attendance_data.hadir, color: "#0A2540" }, // Navy Blue
    { name: "Izin/Sakit", value: politician.attendance_data.izin, color: "#64748B" }, // Slate Grey
    { name: "Alpa", value: politician.attendance_data.alpa, color: "#E11D48" }, // Crimson Red
  ];

  // Format rupiah pendek untuk sumbu Y grafik LHKPN (misal 300M, 1.2T)
  const formatYAxis = (value: number) => {
    if (value >= 1e12) return `${(value / 1e12).toFixed(1)}T`;
    if (value >= 1e9) return `${(value / 1e9).toFixed(0)}M`;
    return value.toLocaleString();
  };

  const formatTooltipLhkpn = (value: number) => {
    return [`Rp ${value.toLocaleString("id-ID")}`, "Total Harta"];
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Tombol Kembali (Kompak) */}
      <button
        onClick={() => router.push("/")}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A2540] hover:text-[#0A2540]/80 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Kembali ke Daftar Pencarian
      </button>

      {/* 1. BioCard & Pendidikan (Grid Layout Padat) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Identitas Utama */}
        <div className="md:col-span-2 p-5 rounded bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 items-center sm:items-start">
          {/* Foto Resmi Tokoh */}
          <div className="w-24 h-32 rounded border border-slate-200 overflow-hidden flex-shrink-0 relative bg-slate-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={politician.photo_url}
              alt={politician.name}
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center font-extrabold text-2xl text-[#0A2540] bg-[#0A2540]/5 -z-10">
              {politician.name.substring(0, 2)}
            </div>
          </div>
          
          <div className="space-y-2.5 text-center sm:text-left flex-grow">
            <div className="space-y-0.5">
              <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-[#0A2540]/10 text-[#0A2540]">
                {politician.position}
              </span>
              <h2 className="text-lg sm:text-xl font-black text-[#0F172A] leading-tight">
                {politician.name}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#475569] font-bold">
              <div className="flex items-center justify-center sm:justify-start gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-[#0A2540]" />
                <span>Partai: {politician.party}</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0A2540]" />
                <span>Periode: {politician.period}</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#0A2540]" />
                <span>Komisi: {politician.commission}</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-1.5">
                <span className="w-3.5 text-center text-xs font-black text-[#0A2540]">D</span>
                <span>Dapil: {politician.dapil}</span>
              </div>
            </div>
            
            <p className="text-[10px] text-[#64748B] font-bold">
              Sumber Data Profil: Data Resmi Sekretariat Jenderal DPR RI ↗
            </p>
          </div>
        </div>

        {/* Riwayat Pendidikan (Panel Kaku) */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1">
            Riwayat Hidup & Pendidikan
          </h3>
          <div className="space-y-2 text-xs text-[#475569] font-semibold">
            <p>
              <span className="font-bold text-[#0F172A]">Lahir:</span>{" "}
              {politician.profile_data.tempat_lahir}, {politician.profile_data.tanggal_lahir}
            </p>
            <div className="space-y-1">
              <span className="font-bold text-[#0F172A]">Pendidikan Resmi:</span>
              <ul className="list-disc pl-4 space-y-1 text-[11px] leading-tight font-medium">
                {politician.profile_data.pendidikan.map((edu, index) => (
                  <li key={index}>
                    {edu}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AI Factual Summary Panel (Model Buletin Pengumuman) */}
      <section className="p-4 rounded border-l-4 border-l-[#0A2540] border border-slate-200 bg-white shadow-sm">
        <div className="space-y-2">
          <h3 className="font-extrabold text-[#0A2540] text-xs uppercase tracking-wider flex items-center gap-1.5">
            ⚡ Ringkasan Analitis AI Generatif (Netral)
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            {politician.ai_summary}
          </p>
          <p className="text-[9px] text-[#64748B] font-bold">
            *Diringkas secara faktual dan berimbang oleh Gemini AI berdasarkan kompilasi data LHKPN, kehadiran, dan berita resmi. Bebas dari bias penilaian subjektif.
          </p>
        </div>
      </section>

      {/* 3. Charts Grid LHKPN & Kehadiran (Panel Kompak) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* LHKPN Chart */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-1">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider">
              📈 Tren Laporan Harta e-LHKPN KPK
            </h3>
            <span className="text-[10px] font-bold text-[#64748B]">Tahun Lapor: 2019-2024</span>
          </div>
          
          <div className="h-60 w-full text-[10px] sm:text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={politician.lhkpn_data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F8FAFC" />
                <XAxis dataKey="tahun" stroke="#64748B" />
                <YAxis tickFormatter={formatYAxis} stroke="#64748B" />
                <Tooltip formatter={formatTooltipLhkpn} labelStyle={{ color: '#0F172A' }} />
                <Line
                  type="monotone"
                  dataKey="total_harta"
                  stroke="#0A2540"
                  strokeWidth={2}
                  activeDot={{ r: 5 }}
                  dot={{ r: 3, stroke: '#0A2540', strokeWidth: 1, fill: '#F8FAFC' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[9px] text-[#64748B] font-bold text-center">
            Verifikasi Kode Sumber: elhkpn.kpk.go.id ↗
          </p>
        </div>

        {/* Kehadiran Sidang Pie */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-1">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider">
              📊 Persentase Presensi Sidang Paripurna
            </h3>
            <span className="text-[10px] font-bold text-[#64748B]">Rapat Masa Sidang</span>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-around h-60">
            {/* Pie Chart */}
            <div className="w-36 h-36">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend / Detail */}
            <div className="space-y-2 text-xs font-bold text-[#475569]">
              <div className="text-center sm:text-left">
                <span className="text-2xl font-black text-[#0F172A]">
                  {politician.attendance_data.persentase}%
                </span>
                <p className="text-[9px] uppercase font-bold text-[#0A2540]">Kehadiran Rapat</p>
              </div>
              <div className="space-y-1 text-[11px]">
                {pieData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                    <span>
                      {item.name}: <span className="font-bold text-[#0F172A]">{item.value} Rapat</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-[9px] text-[#64748B] font-bold text-center">
            Verifikasi Presensi: Dokumen Setjen DPR RI ↗
          </p>
        </div>
      </section>

      {/* 4. Rekam Hukum & Perkara (Format Tabel Kaku) */}
      <section className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1">
          ⚖️ Rekam Kasus Hukum Resmi (MA & KPK)
        </h3>
        
        {politician.legal_cases.length > 0 ? (
          <div className="space-y-2">
            {politician.legal_cases.map((c, index) => (
              <div
                key={index}
                className="p-3 rounded border border-red-200 bg-red-50/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[9px] bg-red-600 text-white px-2 py-0.5 rounded uppercase tracking-wider">
                      {c.status}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-bold">No: {c.nomor}</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#0F172A] leading-snug">
                    {c.perkara}
                  </h4>
                </div>
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-red-100 text-red-700 font-bold text-[10px] hover:bg-red-200 transition-colors shrink-0"
                >
                  Buka Putusan MA ↗
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded border border-[#059669]/15 bg-[#059669]/5 flex items-center gap-3 text-xs font-semibold text-[#64748B]">
            <ShieldCheck className="w-8 h-8 text-[#059669] shrink-0" />
            <div>
              <h4 className="font-bold text-sm text-[#059669] leading-tight">
                Tercatat Bersih dari Kasus Pidana Korupsi
              </h4>
              <p className="text-[11px] leading-relaxed">
                Tidak ditemukan riwayat amar putusan bersalah atas kasus tindak pidana korupsi yang berkekuatan hukum tetap (*inkracht*) di basis data Direktori Putusan Mahkamah Agung RI.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 5. Google News Aggregator (Format Grid Card Seperti Semula) */}
      <section className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1 flex items-center gap-1.5">
          <Newspaper className="w-3.5 h-3.5" /> Agregasi Berita & Sentimen Media Terkait
        </h3>

        {politician.news_data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {politician.news_data.map((news, index) => (
              <div
                key={index}
                className="p-4 rounded border border-slate-200 bg-[#F8FAFC]/50 flex flex-col justify-between hover:border-[#0A2540] transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[#64748B] font-bold">
                      {news.media} · {news.tanggal}
                    </span>
                    <span
                      className={`text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded ${
                        news.sentimen === "POSITIF"
                          ? "bg-[#059669]/10 text-[#059669]"
                          : news.sentimen === "NEGATIF"
                          ? "bg-[#E11D48]/10 text-[#E11D48]"
                          : "bg-slate-200 text-[#475569]"
                      }`}
                    >
                      {news.sentimen}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#0F172A] leading-snug">
                    {news.judul}
                  </h4>
                </div>
                <a
                  href={news.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold text-[#0A2540] mt-3 hover:underline flex items-center gap-0.5 self-start"
                >
                  Buka Berita Asli ↗
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-[#64748B] text-xs font-semibold flex items-center justify-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-[#0A2540]" />
            <span>Belum ada agregasi berita terbaru untuk dewan ini.</span>
          </div>
        )}
      </section>
    </div>
  );
}
