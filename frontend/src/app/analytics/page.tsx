"use client";

import { mockGlobalStats } from "../../lib/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Landmark, Users, TrendingUp, HelpCircle } from "lucide-react";

export default function GlobalAnalytics() {
  const stats = mockGlobalStats;

  // Persiapan data sentimen global untuk PieChart (Navy, Grey, Crimson)
  const sentimentData = [
    { name: "Positif", value: stats.sentiment_ratio.positif, color: "#0D9488" }, // Teal
    { name: "Netral", value: stats.sentiment_ratio.netral, color: "#64748B" }, // Slate
    { name: "Negatif", value: stats.sentiment_ratio.negatif, color: "#E11D48" }, // Crimson
  ];

  // Format rupiah pendek untuk total aset aggregate (misal 8.7T)
  const formatTrillion = (value: number) => {
    return `Rp ${(value / 1e12).toFixed(1)} T`;
  };

  return (
    <div className="space-y-6 max-w-[1360px] mx-auto">
      {/* Header Halaman */}
      <section className="space-y-1.5 border-b border-[#0A2540]/10 pb-2">
        <h1 className="text-2xl font-black text-[#0F172A]">
          ANALISIS STATISTIK GABUNGAN <span className="text-[#0A2540]">ANGGOTA DPR RI</span>
        </h1>
        <p className="text-xs text-[#64748B] font-bold">
          Data agregat menyajikan analisis kumulatif dari seluruh 580 wakil rakyat periode 2024-2029.
        </p>
      </section>

      {/* 1. Summary Cards (Kotak Panel Solid) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Tokoh */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded bg-[#0A2540]/10 flex items-center justify-center text-[#0A2540] shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-[#64748B] font-extrabold uppercase tracking-wide">Total Anggota Parlemen</span>
            <p className="text-lg font-black text-[#0F172A]">{stats.total_politicians} Tokoh</p>
          </div>
        </div>

        {/* Total Kekayaan Gabungan */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded bg-[#0A2540]/10 flex items-center justify-center text-[#0A2540] shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-[#64748B] font-extrabold uppercase tracking-wide">Total Aset Dilaporkan</span>
            <p className="text-lg font-black text-[#0F172A]">{formatTrillion(stats.aggregate_wealth)}</p>
          </div>
        </div>

        {/* Rata-rata Kehadiran */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm flex items-center gap-3.5">
          <div className="w-10 h-10 rounded bg-[#0A2540]/10 flex items-center justify-center text-[#0A2540] shrink-0">
            <Landmark className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-[#64748B] font-extrabold uppercase tracking-wide">Rata-rata Presensi Sidang</span>
            <p className="text-lg font-black text-[#0F172A]">{stats.average_attendance}% Presensi</p>
          </div>
        </div>
      </section>

      {/* 2. Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Kehadiran per Komisi (Bar Chart) */}
        <div className="lg:col-span-2 p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="border-b border-slate-100 pb-1">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider">
              📊 Perbandingan Presensi Rata-rata Komisi I - XI
            </h3>
            <p className="text-[10px] text-[#64748B] font-semibold">Tingkat kehadiran anggota dewan dalam sidang paripurna.</p>
          </div>

          <div className="h-64 w-full text-[9px] sm:text-[10px] font-bold">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.commission_attendances} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F8FAFC" />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748B" 
                  angle={-45} 
                  textAnchor="end" 
                  height={50}
                  interval={0}
                />
                <YAxis domain={[50, 100]} stroke="#64748B" />
                <Tooltip formatter={(value) => [`${value}%`, "Kehadiran"]} />
                <Bar dataKey="persentase" fill="#0A2540" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Rasio Sentimen Nasional (Pie Chart) */}
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-1">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider">
              📰 Rasio Sentimen Berita DPR RI
            </h3>
            <p className="text-[10px] text-[#64748B] font-semibold">Agregasi analisis sentimen media terkait parlemen.</p>
          </div>

          <div className="flex flex-col items-center justify-center py-2">
            <div className="w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={50}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Porsi Sentimen"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 text-center text-xs font-bold text-[#475569]">
              {sentimentData.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-sm mb-0.5" style={{ backgroundColor: item.color }} />
                  <span className="text-[#0F172A] text-xs font-black">{item.value}%</span>
                  <span className="text-[9px] text-[#64748B] uppercase">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Penjelasan Analitik */}
      <section className="p-4 rounded border border-slate-200 bg-white shadow-sm space-y-3">
        <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider flex items-center gap-1">
          <HelpCircle className="w-4 h-4" /> Catatan Analisis & Batasan Fungsional
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#475569] leading-relaxed font-semibold">
          <p className="text-justify">
            Data statistik kolektif di atas dikalkulasikan secara transparan dari seluruh dataset profil dewan yang valid di server database JejakWakil. Pengelompokan persentase kehadiran per komisi bertujuan memetakan produktivitas rapat lintas bidang secara agregat demi evaluasi publik.
          </p>
          <p className="text-justify">
            Rasio sentimen berita didapatkan dari ekstraksi 20 artikel berita terpopuler per politisi yang diproses secara berkala oleh modul AI. Klasifikasi sentimen dilakukan menggunakan model LLM Gemini AI dengan guardrail ketat untuk menjamin ketiadaan opini subjektif dari pengembang.
          </p>
        </div>
      </section>
    </div>
  );
}
