import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "JejakWakil - Portal Transparansi Rekam Jejak Legislatif",
  description: "Agregator independen data profil dewan, laporan harta kekayaan e-LHKPN KPK, presensi sidang paripurna, dan rekam perkara hukum resmi Mahkamah Agung.",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "JejakWakil - Portal Transparansi Rekam Jejak Legislatif",
    description: "Agregator independen data profil dewan, laporan harta kekayaan e-LHKPN KPK, presensi sidang paripurna, dan rekam perkara hukum resmi Mahkamah Agung.",
    images: "/images/logo.png",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet" />
      </head>
      <body className="flex flex-col min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {/* Navbar Solid Deep Navy Blue khas Web DPR RI */}
        <header className="sticky top-0 z-50 w-full bg-[#0A2540] text-white border-b border-[#0A2540]/20 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-white overflow-hidden flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo.png"
                  alt="Logo JejakWakil"
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base sm:text-lg leading-none tracking-tight text-white group-hover:text-slate-200">
                  JejakWakil
                </span>
                <span className="text-[10px] text-slate-300 leading-tight font-medium hidden sm:block">
                  Dengar Suara, Wujudkan Langkah
                </span>
              </div>
            </Link>

            {/* Navigation links */}
            <nav className="flex items-center gap-3 sm:gap-6">
              <Link
                href="/"
                className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors"
              >
                Cari Tokoh
              </Link>
              <Link
                href="/analytics"
                className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors"
              >
                Analisis Global
              </Link>
              <Link
                href="/about"
                className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors"
              >
                Tentang Kami
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content: Diperlebar dan gap kiri-kanan dipersempit */}
        <main className="flex-grow max-w-[1360px] w-full mx-auto px-3 sm:px-5 py-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full bg-[#F8FAFC] border-t border-[#0A2540]/10 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col items-center md:items-start">
              <span className="font-bold text-sm text-[#0A2540]">JejakWakil Indonesia</span>
              <span className="text-xs text-[#64748B] mt-1 text-center md:text-left">
                Agregator independen rekam jejak parlemen Indonesia. Non-afiliasi, 100% faktual.
              </span>
            </div>
            <div className="text-xs text-[#64748B] flex flex-col items-center md:items-end">
              <span>Diinisiasi oleh <b>Panarawang</b></span>
              <span className="mt-1">Politeknik Negeri Padang © 2026</span>
              <Link href="/admin/login" className="text-[10px] text-[#0A2540] hover:underline font-bold mt-1.5 flex items-center gap-1">
                🔒 Portal Operator (G2E)
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
