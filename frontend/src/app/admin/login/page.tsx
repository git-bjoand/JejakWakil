"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Key, Mail, AlertCircle, ArrowRight, Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Operator Data");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    // Otentikasi kredensial operator demo
    setTimeout(() => {
      if (email === "admin@jejakwakil.go.id" && password === "admin123") {
        localStorage.setItem("admin_token", "jw_session_active_2026");
        router.push("/admin");
      } else {
        setErrorMsg("Kredensial tidak valid. Silakan gunakan akun demo yang tertera di bawah.");
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-6 px-4">
      {/* Container Box Utama - Mengikuti style border dan shadow box halaman lainnya */}
      <div className="w-full max-w-[1000px] bg-white rounded-xl border border-slate-200 shadow-md flex flex-col md:flex-row overflow-hidden min-h-[500px]">

        {/* Sisi Kiri: Visual Gedung DPR RI & Teks Komitmen (Split Layout Khas Ref Image) */}
        <div
          className="w-full md:w-1/2 bg-cover bg-center relative hidden md:flex flex-col justify-end p-8 text-white shrink-0"
          style={{
            backgroundImage: "linear-gradient(to top, rgba(10, 37, 64, 0.95), rgba(10, 37, 64, 0.45)), url('/images/dpr_bg.png')"
          }}
        >
          {/* Tag Atas */}
          <div className="absolute top-8 left-8">
            <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-white/10 backdrop-blur text-white border border-white/10">
              JejakWakil Data Center
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-black tracking-tight leading-tight">
              Satu komitmen bersama.<br />
              Rekam jejak dewan yang lebih transparan.
            </h3>
            <p className="text-[11px] text-slate-300 font-bold leading-relaxed text-justify">
              JejakWakil mengintegrasikan data LHKPN KPK, presensi sidang paripurna DPR RI, dan Direktori Putusan MA untuk menjamin akuntabilitas data bagi publik.
            </p>
          </div>
        </div>

        {/* Sisi Kanan: Form Login Operator (Solid & Kaku Konsisten) */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Header Brand */}
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.png"
                alt="Logo JejakWakil"
                className="w-8 h-8 object-contain bg-slate-50 rounded border border-slate-200 p-0.5"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-[#0F172A] text-sm leading-none tracking-tight">JejakWakil</span>
                <span className="text-[9px] text-[#0A2540] font-black uppercase tracking-wider mt-0.5">Pusat Otoritas Data Parlemen</span>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-black text-[#0F172A]">Masuk ke Portal G2E</h2>
              <p className="text-[11px] text-[#64748B] font-bold">
                Pantau sistem antrean queue, verifikasi koreksi data, dan sinkronisasi scraper dewan.
              </p>
            </div>

            {/* Error Alert */}
            {errorMsg && (
              <div className="p-3 rounded border border-red-200 bg-red-50 text-red-700 text-[11px] font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-3.5 text-xs">

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label className="font-bold text-[#0A2540] uppercase text-[9px] flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Email / ID Petugas
                </label>
                <input
                  type="email"
                  required
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-2 px-2.5 font-semibold text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540]"
                  placeholder="admin@jejakwakil.go.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-[#0A2540] uppercase text-[9px] flex items-center gap-1">
                    <Key className="w-3 h-3" /> Kata Sandi (Password)
                  </label>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-[10px] text-[#0A2540] hover:underline font-bold">Lupa kata sandi?</a>
                </div>
                <input
                  type="password"
                  required
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-2 px-2.5 font-semibold text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540]"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-[#0A2540] text-white rounded font-bold text-xs hover:bg-[#0A2540]/90 transition-colors shadow-sm flex items-center justify-center gap-1.5 uppercase disabled:opacity-50 mt-1"
              >
                {isLoading ? "Mengotentikasi..." : "Masuk ke sistem"}
              </button>
            </form>

            {/* Lock Alert (Khas Ref Image) */}
            <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] text-[10px] text-[#64748B] font-bold flex items-start gap-2 leading-relaxed">
              <Lock className="w-3.5 h-3.5 text-[#0A2540] shrink-0 mt-0.5" />
              <span>Akses internal terbatas. Gunakan Portal Publik beranda untuk pencarian data masyarakat.</span>
            </div>
          </div>

          {/* Akses Uji Coba Lomba */}
          <div className="p-2.5 rounded bg-amber-50/50 border border-amber-200 text-[10px] text-[#78350F] font-bold space-y-1">
            <span className="block text-[8px] uppercase tracking-wider text-amber-800">Uji Coba Lomba:</span>
            <div className="flex justify-between">
              <span>Email: <code className="font-extrabold">admin@jejakwakil.go.id</code></span>
              <span>Pass: <code className="font-extrabold">admin123</code></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
