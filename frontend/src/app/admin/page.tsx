"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Landmark, Newspaper, FileText, CheckCircle, XCircle, Play, RefreshCw, Plus, Trash2, Shield, Settings, Server, Database, CheckSquare, LogOut, ShieldAlert } from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  // Pengecekan Sesi Login Admin
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token === "jw_session_active_2026") {
      setIsAuthorized(true);
    } else {
      setIsAuthorized(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  };

  // Mock Data untuk RSS Whitelist
  const [sources, setSources] = useState([
    { id: 1, nama: "Antara News Politik", url: "https://www.antaranews.com/rss/politik.xml", kategori: "Politik", status: "Aktif" },
    { id: 2, nama: "Detikcom News", url: "https://feed.detik.com/detik/news", kategori: "Berita Umum", status: "Aktif" },
    { id: 3, nama: "Kompas Nasional", url: "https://kompas.com/feed", kategori: "Nasional", status: "Non-Aktif" },
    { id: 4, nama: "Tempo Nasional", url: "https://tempo.co/feed/nasional", kategori: "Politik/Hukum", status: "Aktif" }
  ]);

  // Mock Data untuk Antrean Koreksi Data G2C yang dikirim publik
  const [reports, setReports] = useState([
    {
      id: 1,
      pengirim: "Bambang Pacul (Staf Ahli Komisi III)",
      email: "bambang.p@dpr.go.id",
      subjek: "Koreksi Harta LHKPN Puan Maharani 2024",
      pesan: "Terdapat selisih pencatatan nominal aset tanah di Jakarta Selatan pada e-LHKPN KPK. File pembuktian terlampir menggunakan PDF tanda terima resmi KPK.",
      status: "Menunggu"
    },
    {
      id: 2,
      pengirim: "Humas Setjen DPR RI",
      email: "humas@dpr.go.id",
      subjek: "Koreksi Kehadiran Rapat Rano Karno",
      pesan: "Persentase rapat masa sidang IV harusnya 90%, mohon sinkronisasi ulang data kehadiran dewan bersangkutan.",
      status: "Menunggu"
    },
    {
      id: 3,
      pengirim: "Jurnalis Independen",
      email: "jurnalis@news.id",
      subjek: "Aduan Kasus Hukum Meutya Hafid",
      pesan: "Mohon verifikasi status perkara MA Nomor 124/PDT/2025 yang tidak relevan dengan dewan bersangkutan.",
      status: "Disetujui"
    }
  ]);

  // States untuk tambah sumber baru
  const [newSourceName, setNewSourceName] = useState("");
  const [newSourceUrl, setNewSourceUrl] = useState("");
  const [newSourceCat, setNewSourceCat] = useState("Politik");

  // States untuk kontrol Scraper
  const [scraperStates, setScraperStates] = useState({
    profile: { status: "Idle", lastRun: "17 Juli 2026 10:00 WIB" },
    lhkpn: { status: "Running (Task ID: cel-8726)", lastRun: "17 Juli 2026 14:30 WIB" },
    attendance: { status: "Idle", lastRun: "16 Juli 2026 09:00 WIB" },
    legal: { status: "Idle", lastRun: "15 Juli 2026 11:20 WIB" }
  });

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSourceName || !newSourceUrl) return;
    const newSrc = {
      id: Date.now(),
      nama: newSourceName,
      url: newSourceUrl,
      kategori: newSourceCat,
      status: "Aktif"
    };
    setSources([...sources, newSrc]);
    setNewSourceName("");
    setNewSourceUrl("");
  };

  const handleDeleteSource = (id: number) => {
    setSources(sources.filter((s) => s.id !== id));
  };

  const handleToggleSource = (id: number) => {
    setSources(
      sources.map((s) => {
        if (s.id === id) {
          return { ...s, status: s.status === "Aktif" ? "Non-Aktif" : "Aktif" };
        }
        return s;
      })
    );
  };

  const handleApproveReport = (id: number) => {
    setReports(reports.map((r) => (r.id === id ? { ...r, status: "Disetujui" } : r)));
  };

  const handleRejectReport = (id: number) => {
    setReports(reports.map((r) => (r.id === id ? { ...r, status: "Ditolak" } : r)));
  };

  const handleRunScraper = (key: "profile" | "lhkpn" | "attendance" | "legal") => {
    setScraperStates((prev) => ({
      ...prev,
      [key]: { status: "Running (Task ID: cel-" + Math.floor(Math.random() * 9000 + 1000) + ")", lastRun: "Sekarang" }
    }));
    setTimeout(() => {
      setScraperStates((prev) => ({
        ...prev,
        [key]: { status: "Idle", lastRun: new Date().toLocaleDateString("id-ID") + " " + new Date().toLocaleTimeString("id-ID") + " WIB" }
      }));
    }, 4000);
  };

  // Render Layar Blokir Akses jika belum login (Auth Gate)
  if (!isAuthorized) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-10 px-4">
        <div className="w-full max-w-md bg-white rounded-xl border border-red-200 shadow-md p-6 text-center space-y-4">
          <ShieldAlert className="w-16 h-16 text-[#0A2540] mx-auto animate-pulse" />
          <div className="space-y-1">
            <h2 className="text-xl font-black text-[#0F172A]">AKSES DITOLAK</h2>
            <p className="text-xs text-[#64748B] font-bold leading-relaxed px-4">
              Anda tidak memiliki izin otorisasi untuk mengakses halaman operator. Silakan masuk terlebih dahulu melalui gerbang autentikasi resmi.
            </p>
          </div>
          <button
            onClick={() => router.push("/admin/login")}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0A2540] text-white rounded font-bold text-xs hover:bg-[#0A2540]/90 transition-colors uppercase"
          >
            Buka Halaman Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-[1360px] mx-auto">
      {/* Header Admin */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#0A2540]/10 pb-3 gap-2">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-[#0F172A] flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#0A2540]" /> PANEL OPERATOR <span className="text-[#0A2540]">JEJAKWAKIL</span>
          </h1>
          <p className="text-xs text-[#64748B] font-bold">
            Portal G2E (Government-to-Employee) untuk pemeliharaan data, kontrol task queue, dan verifikasi aduan warga.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <div className="bg-[#FAF6F0] p-1 rounded border border-slate-200 flex gap-2">
            <span className="px-2 py-1 bg-white rounded shadow-sm text-[#0A2540] flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5" /> Node: VPS-Indo-01
            </span>
            <span className="px-2 py-1 bg-white rounded shadow-sm text-emerald-600 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" /> DB Connected
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded border border-red-200 transition-colors flex items-center gap-1.5"
            title="Keluar Sesi Admin"
          >
            <LogOut className="w-3.5 h-3.5" /> Keluar
          </button>
        </div>
      </section>

      {/* Tab Navigation Menu */}
      <div className="flex border-b border-slate-200 text-xs font-bold">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`py-2.5 px-4 border-b-2 transition-all ${
            activeTab === "dashboard"
              ? "border-[#0A2540] text-[#0A2540]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          ⚙️ Kontrol Scraper & Task Queue
        </button>
        <button
          onClick={() => setActiveTab("sources")}
          className={`py-2.5 px-4 border-b-2 transition-all ${
            activeTab === "sources"
              ? "border-[#0A2540] text-[#0A2540]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          📰 Whitelist Sumber Berita (RSS)
        </button>
        <button
          onClick={() => setActiveTab("reports")}
          className={`py-2.5 px-4 border-b-2 transition-all ${
            activeTab === "reports"
              ? "border-[#0A2540] text-[#0A2540]"
              : "border-transparent text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          ✉️ Antrean Koreksi G2C ({reports.filter((r) => r.status === "Menunggu").length})
        </button>
      </div>

      {/* CONTENT TAB 1: Kontrol Scraper & Task Queue */}
      {activeTab === "dashboard" && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Status Celery Workers */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
              <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1 flex items-center gap-1.5">
                ⚡ Pemantauan Task Queue (Celery Worker Status)
              </h3>
              <div className="divide-y divide-slate-100 text-xs">
                {/* Profile Scraper */}
                <div className="py-3 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#0F172A]">Scraper Profil Dewan (DPR KPU)</p>
                    <p className="text-[10px] text-[#64748B]">Terakhir Jalan: {scraperStates.profile.lastRun}</p>
                  </div>
                  <div className="flex items-center gap-3 font-semibold">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] uppercase">
                      {scraperStates.profile.status}
                    </span>
                    <button
                      onClick={() => handleRunScraper("profile")}
                      className="p-1 text-[#0A2540] hover:bg-slate-100 rounded border border-slate-200"
                      title="Jalankan Scraper"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* LHKPN Scraper */}
                <div className="py-3 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#0F172A]">Scraper Harta e-LHKPN KPK</p>
                    <p className="text-[10px] text-[#64748B]">Terakhir Jalan: {scraperStates.lhkpn.lastRun}</p>
                  </div>
                  <div className="flex items-center gap-3 font-semibold">
                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                      scraperStates.lhkpn.status.includes("Running") 
                        ? "bg-amber-100 text-amber-700 animate-pulse" 
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {scraperStates.lhkpn.status}
                    </span>
                    <button
                      onClick={() => handleRunScraper("lhkpn")}
                      className="p-1 text-[#0A2540] hover:bg-slate-100 rounded border border-slate-200"
                      title="Jalankan Scraper"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Attendance Scraper */}
                <div className="py-3 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#0F172A]">Scraper Presensi Sidang Setjen DPR</p>
                    <p className="text-[10px] text-[#64748B]">Terakhir Jalan: {scraperStates.attendance.lastRun}</p>
                  </div>
                  <div className="flex items-center gap-3 font-semibold">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] uppercase">
                      {scraperStates.attendance.status}
                    </span>
                    <button
                      onClick={() => handleRunScraper("attendance")}
                      className="p-1 text-[#0A2540] hover:bg-slate-100 rounded border border-slate-200"
                      title="Jalankan Scraper"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Legal Cases Scraper */}
                <div className="py-3 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#0F172A]">Scraper Putusan Inkracht Hukum MA</p>
                    <p className="text-[10px] text-[#64748B]">Terakhir Jalan: {scraperStates.legal.lastRun}</p>
                  </div>
                  <div className="flex items-center gap-3 font-semibold">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] uppercase">
                      {scraperStates.legal.status}
                    </span>
                    <button
                      onClick={() => handleRunScraper("legal")}
                      className="p-1 text-[#0A2540] hover:bg-slate-100 rounded border border-slate-200"
                      title="Jalankan Scraper"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sistem Status Overview */}
          <div className="space-y-4">
            <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
              <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1 flex items-center gap-1.5">
                📋 Keadaan Database & Cache
              </h3>
              <div className="space-y-2 text-xs font-semibold text-[#475569]">
                <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded">
                  <span>Total Politisi Ter-agregasi:</span>
                  <span className="font-bold text-[#0F172A]">10 Tokoh (MVP)</span>
                </div>
                <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded">
                  <span>Redis Active Connections:</span>
                  <span className="font-bold text-emerald-600">3 Klien</span>
                </div>
                <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded">
                  <span>Cache Hit Ratio:</span>
                  <span className="font-bold text-[#0A2540]">94.2%</span>
                </div>
                <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded">
                  <span>Rata-rata Scrape Time:</span>
                  <span className="font-bold text-amber-600">22.4 Detik / Dewan</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CONTENT TAB 2: Whitelist Sumber Berita (RSS) */}
      {activeTab === "sources" && (
        <section className="space-y-4">
          {/* Form Tambah Sumber */}
          <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1 flex items-center gap-1">
              <Plus className="w-4 h-4" /> Daftarkan RSS Feed Baru
            </h3>
            <form onSubmit={handleAddSource} className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div className="flex flex-col gap-1">
                <label className="font-bold text-[#0A2540] uppercase text-[9px]">Nama Media</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Detik Politik"
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 font-semibold text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540]"
                  value={newSourceName}
                  onChange={(e) => setNewSourceName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-bold text-[#0A2540] uppercase text-[9px]">URL RSS Feed XML</label>
                <input
                  type="url"
                  required
                  placeholder="https://example.com/rss/politik"
                  className="bg-[#F8FAFC] border border-slate-200 rounded py-1.5 px-2.5 font-semibold text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0A2540]"
                  value={newSourceUrl}
                  onChange={(e) => setNewSourceUrl(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 justify-end">
                <button
                  type="submit"
                  className="py-1.5 bg-[#0A2540] text-white rounded font-bold text-xs hover:bg-[#0A2540]/90 transition-colors uppercase flex items-center justify-center gap-1 shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah Sumber
                </button>
              </div>
            </form>
          </div>

          {/* Daftar Sumber */}
          <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1">
              📰 Whitelist RSS Feed Terdaftar ({sources.length})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-semibold text-[#475569] text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[#0A2540] uppercase text-[9px] tracking-wider">
                    <th className="py-2.5">Nama Media</th>
                    <th className="py-2.5">URL RSS Feed</th>
                    <th className="py-2.5 text-center">Status</th>
                    <th className="py-2.5 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sources.map((src) => (
                    <tr key={src.id} className="hover:bg-slate-50/50">
                      <td className="py-3 font-bold text-[#0F172A]">{src.nama}</td>
                      <td className="py-3 text-[11px] font-mono break-all">{src.url}</td>
                      <td className="py-3 text-center">
                        <button
                          onClick={() => handleToggleSource(src.id)}
                          className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide ${
                            src.status === "Aktif"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {src.status}
                        </button>
                      </td>
                      <td className="py-3 text-center">
                        <button
                          onClick={() => handleDeleteSource(src.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded border border-red-200/30"
                          title="Hapus Sumber"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* CONTENT TAB 3: Antrean Koreksi G2C */}
      {activeTab === "reports" && (
        <section className="space-y-4">
          <div className="p-4 rounded bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-extrabold text-xs text-[#0A2540] uppercase tracking-wider border-b border-slate-100 pb-1">
              ✉️ Antrean Verifikasi Aduan Keterbukaan Publik (G2C Queue)
            </h3>
            
            {reports.length > 0 ? (
              <div className="space-y-4">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    className={`p-4 rounded border flex flex-col md:flex-row justify-between items-start gap-4 transition-all ${
                      rep.status === "Disetujui"
                        ? "bg-emerald-50/30 border-emerald-200"
                        : rep.status === "Ditolak"
                        ? "bg-red-50/30 border-red-200"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="space-y-2 flex-grow">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                        <span className="text-[#0A2540] bg-[#0A2540]/5 px-2 py-0.5 rounded border border-[#0A2540]/10">
                          Pengirim: {rep.pengirim}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500">{rep.email}</span>
                        <span className="ml-auto flex items-center gap-1 uppercase tracking-wider text-[9px] font-extrabold text-slate-500">
                          Status:{" "}
                          <span className={`px-2 py-0.5 rounded text-[8px] ${
                            rep.status === "Disetujui"
                              ? "bg-emerald-100 text-emerald-700"
                              : rep.status === "Ditolak"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-700"
                          }`}>
                            {rep.status}
                          </span>
                        </span>
                      </div>
                      
                      <h4 className="font-extrabold text-sm text-[#0F172A]">{rep.subjek}</h4>
                      <p className="text-xs text-[#475569] font-medium leading-relaxed bg-[#F8FAFC] p-2.5 rounded border border-slate-100">
                        {rep.pesan}
                      </p>
                    </div>

                    {/* Action buttons (Hanya tampil jika status Menunggu) */}
                    {rep.status === "Menunggu" && (
                      <div className="flex sm:flex-col gap-2 shrink-0 justify-end self-center md:self-start text-[10px] font-bold uppercase tracking-wider">
                        <button
                          onClick={() => handleApproveReport(rep.id)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Setujui Data
                        </button>
                        <button
                          onClick={() => handleRejectReport(rep.id)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white shadow-sm transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Tolak Aduan
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#64748B] text-xs font-semibold">
                Tidak ada laporan masuk di antrean.
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
