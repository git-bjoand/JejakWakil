"use client";

import { useState } from "react";
import { Mail, Shield, Heart, Landmark, CheckCircle2 } from "lucide-react";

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

  return (
    <div className="space-y-8 max-w-[1360px] mx-auto">
      {/* Header Halaman */}
      <section className="space-y-1.5 border-b border-[#0A2540]/10 pb-2">
        <h1 className="text-2xl font-black text-[#0F172A]">
          TENTANG PORTAL <span className="text-[#0A2540]">JEJAKWAKIL</span>
        </h1>
        <p className="text-xs text-[#64748B] font-bold">
          Informasi independensi platform, legalitas keterbukaan data publik, dan formulir pengaduan koreksi.
        </p>
      </section>

      {/* 1. Visi & Landasan Hukum */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1">
            <Heart className="w-3.5 h-3.5" /> Inisiatif Platform
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            JejakWakil adalah sebuah portal agregator independen monitoring kinerja legislatif di Indonesia. Platform ini memegang teguh asas objektivitas dan netralitas penuh untuk menyajikan profil legislator, riwayat laporan kekayaan, dan persentase kehadiran rapat paripurna tanpa memberikan rating atau penilaian moralitas subjektif.
          </p>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            Portal ini dikembangkan dan dikelola secara mandiri oleh <b>Tim Panarawang dari Politeknik Negeri Padang</b> sebagai sumbangsih nyata civitas akademika dalam mewujudkan transparansi data publik di Indonesia.
          </p>
        </div>

        <div className="p-5 rounded bg-white border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1">
            <Shield className="w-3.5 h-3.5" /> Landasan Hukum Transparansi
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            Pengumpulan, pengolahan, dan penyajian data publik di portal JejakWakil dilindungi dan didasarkan penuh pada undang-undang Republik Indonesia:
          </p>
          <ul className="list-disc pl-4 text-xs text-[#475569] font-bold space-y-2 text-justify">
            <li>
              <b>Undang-Undang Nomor 14 Tahun 2008</b> tentang Keterbukaan Informasi Publik (UU KIP), yang menjamin hak warga negara untuk mengakses informasi penyelenggaraan negara.
            </li>
            <li>
              <b>Peraturan KPK Nomor 3 Tahun 2024</b> tentang tata cara pendaftaran, pengumuman, dan pemeriksaan harta kekayaan penyelenggara negara (LHKPN).
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Correction Form & Prosedur Koreksi (Format Solid & Kaku) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="p-5 rounded bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1">
            ✍️ Formulir Pengaduan Koreksi Data (G2C Form)
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-semibold text-justify">
            Guna menjaga integritas, validitas, dan keakuratan seluruh data, kami menyediakan fasilitas verifikasi bagi instansi pemerintahan, legislator, atau staf ahli resmi dewan yang mendapati adanya ketidaksesuaian data pada portal.
          </p>
          <div className="space-y-2 text-xs text-[#64748B] font-bold leading-relaxed">
            <p className="flex items-start gap-1.5">
              <span className="text-[#0A2540] font-black">1.</span>
              <span>Pengajuan koreksi data wajib dikirimkan dengan menggunakan alamat surel (email) resmi instansi/lembaga terkait.</span>
            </p>
            <p className="flex items-start gap-1.5">
              <span className="text-[#0A2540] font-black">2.</span>
              <span>Harap melampirkan berkas bukti faktual yang sah (seperti salinan bukti terima LHKPN resmi atau dokumen resmi sekretariat jenderal DPR).</span>
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="p-5 rounded bg-white border border-slate-200 shadow-sm">
          {isSubmitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#059669] mx-auto animate-pulse" />
              <div className="space-y-0.5">
                <h4 className="font-bold text-sm text-[#0F172A]">Laporan Berhasil Terkirim</h4>
                <p className="text-xs text-[#64748B] max-w-xs mx-auto leading-relaxed">
                  Laporan pengaduan koreksi Anda telah disimpan ke antrean verifikasi. Kami akan meneliti laporan Anda dengan mencocokkan dokumen primer dalam waktu 24 jam.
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
                <label className="font-bold text-[#0A2540] uppercase text-[10px]">Nama Lengkap / Instansi Resmi</label>
                <input
                  type="text"
                  required
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
                  placeholder="Contoh: Staf Ahli Komisi III DPR RI"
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
                <label className="font-bold text-[#0A2540] uppercase text-[10px]">Subjek Koreksi Data</label>
                <input
                  type="text"
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540] font-semibold"
                  placeholder="Contoh: Penyesuaian Data e-LHKPN Puan Maharani 2024"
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
                  placeholder="Tuliskan nomor putusan MA yang benar, link laporan KPK resmi, atau lampiran keterangan penyesuaian..."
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
