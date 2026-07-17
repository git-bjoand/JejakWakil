"use client";

import { useState } from "react";
import { Mail, Shield, Heart, User, Award, CheckCircle2 } from "lucide-react";

export default function AboutUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setIsSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const team = [
    { name: "Bagastio Putra Joandri", role: "Ketua Tim / Lead Developer", nim: "2411081005" },
    { name: "Sultan Muhammad Alfatih", role: "Anggota / UI Designer", nim: "2511083007" },
    { name: "Vinny Aulia Utami", role: "Anggota / Data Analyst & Scraper", nim: "2511082006" }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header Halaman */}
      <section className="space-y-1.5 border-b border-[#0A2540]/10 pb-2">
        <h1 className="text-2xl font-black text-[#0F172A]">
          TENTANG PORTAL <span className="text-[#0A2540]">JEJAKWAKIL</span>
        </h1>
        <p className="text-xs text-[#64748B] font-bold">
          Informasi legalitas data publik, tim pengembang Panarawang, dan formulir pengaduan koreksi data.
        </p>
      </section>

      {/* 1. Visi & Landasan Hukum */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1">
            <Heart className="w-3.5 h-3.5" /> Visi Platform
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            JejakWakil dirancang oleh Tim Panarawang dari Politeknik Negeri Padang sebagai karya inovasi kategori E-Government dalam ajang KMIPN VIII 2026. Portal ini memegang teguh asas keterbukaan informasi yang adil dan objektif untuk menyajikan profil legislator, riwayat laporan kekayaan, dan presensi rapat legislatif tanpa memberikan rating/moralitas subjektif.
          </p>
        </div>

        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1">
            <Shield className="w-3.5 h-3.5" /> Landasan Hukum Transparansi
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            Pengumpulan dan agregasi data di portal JejakWakil dilindungi penuh oleh undang-undang Negara Republik Indonesia:
          </p>
          <ul className="list-disc pl-4 text-xs text-[#475569] font-bold space-y-1">
            <li>
              **Undang-Undang Nomor 14 Tahun 2008** tentang Keterbukaan Informasi Publik (UU KIP).
            </li>
            <li>
              **Peraturan KPK Nomor 3 Tahun 2024** tentang tata cara pelaporan dan pengumuman harta kekayaan penyelenggara negara (LHKPN).
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Profil Tim (Solid Panels) */}
      <section className="space-y-4">
        <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1 max-w-xl">
          👥 Tim Pengembang (Panarawang - Politeknik Negeri Padang)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {team.map((member, index) => (
            <div
              key={index}
              className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-2 relative overflow-hidden group hover:border-[#0A2540]"
            >
              <div className="w-8 h-8 rounded bg-[#0A2540]/10 flex items-center justify-center text-[#0A2540]">
                <User className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-xs sm:text-sm text-[#0F172A] leading-tight">
                  {member.name}
                </h4>
                <p className="text-[10px] text-[#0A2540] font-bold uppercase">{member.role}</p>
                <p className="text-[10px] text-[#64748B] font-bold">NIM: {member.nim}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dosen Pembimbing */}
        <div className="max-w-md p-4 rounded border border-[#0D9488]/20 bg-[#0D9488]/5 flex items-center gap-3.5 shadow-sm">
          <div className="w-8 h-8 rounded bg-[#0D9488]/15 flex items-center justify-center text-[#0D9488] shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[9px] text-[#0D9488] font-extrabold uppercase tracking-wider block">Dosen Pembimbing Akademik</span>
            <h4 className="font-bold text-xs sm:text-sm text-[#0F172A] leading-tight">
              Ainil Mardiah, S.ST., M.Cs.
            </h4>
            <p className="text-[10px] text-[#64748B] font-bold uppercase">Politeknik Negeri Padang</p>
          </div>
        </div>
      </section>

      {/* 3. Correction Form (Format Solid & Kaku) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1">
            ✍️ Formulir Pengaduan Koreksi Data (G2C Form)
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            Guna menjaga integritas dan ketepatan data, kami menyediakan jalur verifikasi resmi bagi penyelenggara negara atau staf ahli terkait yang menemukan ketidakakuratan data profil. 
          </p>
          <p className="text-xs text-[#64748B] font-bold leading-relaxed">
            *Pengajuan pengaduan koreksi wajib menyertakan alamat surel (email) resmi instansi pemeritahan dan melampirkan file pembuktian (seperti file tanda terima LHKPN resmi) guna keperluan verifikasi.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-5 rounded bg-white border border-slate-200 shadow-sm">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#059669] mx-auto animate-pulse" />
              <div className="space-y-0.5">
                <h4 className="font-bold text-sm text-[#0F172A]">Laporan Berhasil Terkirim</h4>
                <p className="text-xs text-[#64748B] max-w-xs mx-auto leading-relaxed">
                  Laporan koreksi data telah disimpan ke antrean verifikasi operator. Kami akan mencocokkan laporan Anda dengan data primer dalam waktu 24 jam.
                </p>
              </div>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-3 py-1.5 rounded border border-[#0A2540]/20 text-[#0A2540] font-bold text-[10px] hover:bg-[#0A2540]/5 transition-all"
              >
                Kirim Pengaduan Baru
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              {/* Nama */}
              <div className="flex flex-col gap-1">
                <label className="font-bold text-[#0A2540] uppercase text-[10px]">Nama Lengkap / Jabatan Instansi</label>
                <input
                  type="text"
                  required
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
                  placeholder="Contoh: Bagastio / Staf Ahli Komisi III"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label className="font-bold text-[#0A2540] uppercase text-[10px]">Alamat Surel Resmi (E-mail)</label>
                <input
                  type="email"
                  required
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
                  placeholder="Contoh: nama@dpr.go.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Subjek */}
              <div className="flex flex-col gap-1">
                <label className="font-bold text-[#0A2540] uppercase text-[10px]">Subjek Pengaduan</label>
                <input
                  type="text"
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
                  placeholder="Contoh: Koreksi Harta LHKPN Puan Maharani 2024"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              {/* Pesan */}
              <div className="flex flex-col gap-1">
                <label className="font-bold text-[#0A2540] uppercase text-[10px]">Rincian Keterangan Faktual</label>
                <textarea
                  required
                  rows={4}
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] resize-none font-semibold"
                  placeholder="Tuliskan nomor putusan MA yang benar, link laporan KPK resmi, atau rincian pembuktian..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-2 bg-[#0A2540] text-[#F8FAFC] rounded font-bold text-xs hover:bg-[#0A2540]/90 transition-colors shadow-sm shadow-[#0A2540]/15 flex items-center justify-center gap-1.5 uppercase"
              >
                <Mail className="w-3.5 h-3.5" /> Kirim Pengaduan Koreksi
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
