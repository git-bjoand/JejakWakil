import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "JejakWakil — Transparansi Rekam Jejak Anggota DPR RI",
  description: "Platform agregator independen menyajikan data LHKPN, kehadiran sidang, rekam perkara hukum, dan sentimen berita anggota DPR RI secara objektif dan transparan.",
  keywords: ["DPR RI", "LHKPN KPK", "Kehadiran DPR", "Kasus Hukum", "JejakWakil", "Panarawang", "KMIPN 2026"],
  authors: [{ name: "Tim Panarawang", url: "https://github.com/git-bjoand/JejakWakil" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet" />
      </head>
      <body className="flex flex-col min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Navbar */}
        <header className="sticky top-0 z-50 w-full bg-[#F8FAFC]/80 backdrop-blur-md border-b border-[#0A2540]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-8 h-8 rounded-lg bg-[#0A2540] flex items-center justify-center text-[#F8FAFC] font-bold text-lg shadow-sm shadow-[#0A2540]/30 transition-transform group-hover:scale-105">
                JW
              </span>
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-lg leading-none tracking-tight text-[#0A2540] group-hover:text-[#0A2540]/80">
                  JejakWakil
                </span>
                <span className="text-[10px] text-[#475569] leading-tight font-medium hidden sm:block">
                  Demokrasi Transparan
                </span>
              </div>
            </Link>

            {/* Navigation links */}
            <nav className="flex items-center gap-3 sm:gap-6">
              <Link
                href="/"
                className="text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0A2540] transition-colors"
              >
                Cari Tokoh
              </Link>
              <Link
                href="/analytics"
                className="text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0A2540] transition-colors"
              >
                Analisis Global
              </Link>
              <Link
                href="/about"
                className="text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0A2540] transition-colors"
              >
                Tentang Kami
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full bg-[#F8FAFC] border-t border-[#0A2540]/10 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-center md:items-start">
              <span className="font-bold text-sm text-[#0A2540]">JejakWakil Proyek KMIPN 2026</span>
              <span className="text-xs text-[#64748B] mt-1 text-center md:text-left">
                Agregator independen rekam jejak parlemen Indonesia. Non-afiliasi, 100% faktual.
              </span>
            </div>
            <div className="text-xs text-[#64748B] flex flex-col items-center md:items-end">
              <span>Dikembangkan oleh <b>Panarawang</b></span>
              <span className="mt-1">Politeknik Negeri Padang © 2026</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
