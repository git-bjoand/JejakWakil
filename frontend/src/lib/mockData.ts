export interface Politician {
  slug: string;
  name: string;
  party: string;
  position: string;
  dapil: string;
  province: string;
  commission: string;
  period: string;
  photo_url: string;
  profile_data: {
    tempat_lahir: string;
    tanggal_lahir: string;
    agama: string;
    pendidikan: string[];
  };
  lhkpn_data: { tahun: number; total_harta: number }[];
  attendance_data: {
    total_rapat: number;
    hadir: number;
    izin: number;
    alpa: number;
    persentase: number;
  };
  legal_cases: { perkara: string; nomor: string; status: string; link: string }[];
  news_data: {
    judul: string;
    link: string;
    sentimen: 'POSITIF' | 'NEGATIF' | 'NETRAL';
    media: string;
    tanggal: string;
  }[];
  ai_summary: string;
}

export const mockPoliticians: Politician[] = [
  {
    slug: "puan-maharani",
    name: "Puan Maharani Nakshatra Kusyala",
    party: "PDI Perjuangan",
    position: "Ketua DPR RI",
    dapil: "Jawa Tengah V",
    province: "Jawa Tengah",
    commission: "Pimpinan DPR",
    period: "2024-2029",
    photo_url: "/images/tokoh/puan-maharani.jpg",
    profile_data: {
      tempat_lahir: "Jakarta",
      tanggal_lahir: "6 September 1973",
      agama: "Islam",
      pendidikan: [
        "SD Perguruan Cikini",
        "SMP Perguruan Cikini",
        "SMA Perguruan Cikini",
        "S1 Ilmu Komunikasi, Universitas Indonesia"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 364720562873 },
      { tahun: 2020, total_harta: 382405910000 },
      { tahun: 2021, total_harta: 397561000000 },
      { tahun: 2022, total_harta: 422310500000 },
      { tahun: 2023, total_harta: 450120000000 },
      { tahun: 2024, total_harta: 480500000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 76,
      izin: 6,
      alpa: 2,
      persentase: 90.4
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Puan Maharani Tekankan Pentingnya Transparansi Anggaran di Parlemen",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Kompas",
        tanggal: "12 Juli 2026"
      },
      {
        judul: "Ketua DPR RI Puan Maharani Pimpin Sidang Paripurna Pembukaan Masa Sidang",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Detikcom",
        tanggal: "15 Juli 2026"
      },
      {
        judul: "Kritik Publik Terhadap Minimnya Pengesahan RUU Pro-Rakyat di Bawah Pimpinan Puan",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Tempo",
        tanggal: "10 Juli 2026"
      },
      {
        judul: "Puan Mendorong Kerja Sama Internasional Tanggulangi Perubahan Iklim di P20",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Antara",
        tanggal: "08 Juli 2026"
      },
      {
        judul: "Sorotan Terhadap Pelaksanaan Fungsi Pengawasan DPR di Bidang Pangan",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Republika",
        tanggal: "05 Juli 2026"
      }
    ],
    ai_summary: "Puan Maharani Nakshatra Kusyala adalah politisi PDI Perjuangan yang saat ini menjabat sebagai Ketua DPR RI periode 2024-2029. Ia memiliki riwayat kepemimpinan legislatif yang kuat dan secara konsisten melaporkan kekayaan tahunan ke LHKPN KPK sejak tahun 2019 dengan tren kenaikan aset yang stabil. Rekam kehadiran rapat paripurna menunjukkan keaktifan sebesar 90.4% dan tidak ditemukan rekam keterlibatan dalam kasus hukum pidana korupsi yang berkekuatan hukum tetap."
  },
  {
    slug: "bambang-wuryanto",
    name: "Ir. Bambang Wuryanto, M.B.A.",
    party: "PDI Perjuangan",
    position: "Anggota Komisi III",
    dapil: "Jawa Tengah IV",
    province: "Jawa Tengah",
    commission: "Komisi III",
    period: "2024-2029",
    photo_url: "/images/tokoh/bambang-wuryanto.jpg",
    profile_data: {
      tempat_lahir: "Sukoharjo",
      tanggal_lahir: "17 Juli 1958",
      agama: "Islam",
      pendidikan: [
        "S1 Teknik Kimia, Universitas Gadjah Mada",
        "S2 Master of Business Administration, Universitas Keio, Jepang"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 12500000000 },
      { tahun: 2020, total_harta: 14200000000 },
      { tahun: 2021, total_harta: 15300000000 },
      { tahun: 2022, total_harta: 18100000000 },
      { tahun: 2023, total_harta: 20500000000 },
      { tahun: 2024, total_harta: 22100000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 68,
      izin: 12,
      alpa: 4,
      persentase: 80.9
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Bambang Wuryanto Soroti Pentingnya RUU Perampasan Aset Dibahas Secara Matang",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Tribunnews",
        tanggal: "14 Juli 2026"
      },
      {
        judul: "Bambang Pacul Terpilih Kembali Menjadi Pimpinan DPD PDI Perjuangan Jateng",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Suara Merdeka",
        tanggal: "16 Juli 2026"
      },
      {
        judul: "Pernyataan Bambang Pacul Mengenai Lobi Politik di Komisi III Menuai Reaksi Publik",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Kumparan",
        tanggal: "11 Juli 2026"
      },
      {
        judul: "Bambang Wuryanto Pimpin Evaluasi Kinerja Mitra Hukum di Kejaksaan Agung",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Liputan6",
        tanggal: "09 Juli 2026"
      }
    ],
    ai_summary: "Bambang Wuryanto, yang akrab disapa Bambang Pacul, merupakan politisi senior PDI Perjuangan yang menjabat di Komisi III DPR RI. Ia memegang peran strategis dalam dinamika legislasi hukum dan keamanan. Laporan kekayaannya menunjukkan kenaikan aset bertahap dari Rp 12,5 Miliar pada 2019 menjadi Rp 22,1 Miliar pada 2024. Tingkat kehadiran rapat paripurna berada di angka 80.9%. Tidak ditemukan keterlibatan dalam kasus hukum pidana korupsi resmi."
  },
  {
    slug: "sufmi-dasco-ahmad",
    name: "Dr. Sufmi Dasco Ahmad, S.H., M.H.",
    party: "Gerindra",
    position: "Wakil Ketua DPR RI",
    dapil: "Banten III",
    province: "Banten",
    commission: "Pimpinan DPR",
    period: "2024-2029",
    photo_url: "/images/tokoh/sufmi-dasco-ahmad.jpg",
    profile_data: {
      tempat_lahir: "Bandung",
      tanggal_lahir: "7 Oktober 1967",
      agama: "Islam",
      pendidikan: [
        "S1 Ilmu Hukum, Universitas Pancasila",
        "S2 Ilmu Hukum, Universitas Islam Jakarta",
        "S3 Ilmu Hukum, Universitas Islam Bandung"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 32100000000 },
      { tahun: 2020, total_harta: 34500000000 },
      { tahun: 2021, total_harta: 37200000000 },
      { tahun: 2022, total_harta: 40100000000 },
      { tahun: 2023, total_harta: 42800000000 },
      { tahun: 2024, total_harta: 45600000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 74,
      izin: 8,
      alpa: 2,
      persentase: 88.1
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Sufmi Dasco Tekankan Pentingnya Menjaga Kondusivitas Politik Nasional",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "SindoNews",
        tanggal: "15 Juli 2026"
      },
      {
        judul: "Wakil Ketua DPR Sufmi Dasco Pimpin Audiensi Bersama Asosiasi Buruh Nasional",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Detikcom",
        tanggal: "13 Juli 2026"
      },
      {
        judul: "Kritik Terhadap Kebijakan Badan Legislasi Terkait Pembahasan Omnibus Law Baru",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Tempo",
        tanggal: "09 Juli 2026"
      },
      {
        judul: "Dasco Apresiasi Langkah Cepat Pemerintah Atasi Lonjakan Inflasi Daerah",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Antara",
        tanggal: "06 Juli 2026"
      }
    ],
    ai_summary: "Dr. Sufmi Dasco Ahmad menjabat sebagai Wakil Ketua DPR RI dari Fraksi Gerindra. Riwayat kekayaan yang dilaporkan ke e-LHKPN menunjukkan pertumbuhan stabil dari Rp 32,1 Miliar (2019) menjadi Rp 45,6 Miliar (2024). Persentase kehadiran rapat koordinasi dan paripurna parlemen tercatat di level 88.1%. Berdasarkan hasil penelusuran Direktori Putusan MA, ia tidak memiliki rekam perkara pidana korupsi."
  },
  {
    slug: "rano-karno",
    name: "H. Rano Karno, S.I.P.",
    party: "PDI Perjuangan",
    position: "Anggota Komisi X",
    dapil: "Banten III",
    province: "Banten",
    commission: "Komisi X",
    period: "2024-2029",
    photo_url: "/images/tokoh/rano-karno.jpg",
    profile_data: {
      tempat_lahir: "Jakarta",
      tanggal_lahir: "8 Oktober 1960",
      agama: "Islam",
      pendidikan: [
        "SMA Perguruan Cikini",
        "S1 Ilmu Politik, Sekolah Tinggi Ilmu Pemerintahan Abdi Negara"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 16500000000 },
      { tahun: 2020, total_harta: 17100000000 },
      { tahun: 2021, total_harta: 18200000000 },
      { tahun: 2022, total_harta: 19100000000 },
      { tahun: 2023, total_harta: 19700000000 },
      { tahun: 2024, total_harta: 20100000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 71,
      izin: 10,
      alpa: 3,
      persentase: 84.5
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Rano Karno Perjuangkan Peningkatan Anggaran Kebudayaan dan Film Nasional di Komisi X",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Kedaulatan Rakyat",
        tanggal: "16 Juli 2026"
      },
      {
        judul: "Anggota Komisi X Rano Karno Dorong Perbaikan Kurikulum Merdeka Belajar",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Suara Merdeka",
        tanggal: "14 Juli 2026"
      },
      {
        judul: "Tanggapan Rano Karno Terhadap Keluhan Minimnya Bantuan Sosial bagi Seniman Daerah",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Liputan6",
        tanggal: "11 Juli 2026"
      },
      {
        judul: "Sorotan Mengenai Kurangnya Distribusi Fasilitas Pendidikan di Banten Selatan",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Kabar Banten",
        tanggal: "07 Juli 2026"
      }
    ],
    ai_summary: "H. Rano Karno adalah tokoh publik dan politisi PDI Perjuangan yang menempati posisi Komisi X DPR RI dengan fokus kerja bidang pendidikan, olahraga, pariwisata, dan ekonomi kreatif. Riwayat pelaporan LHKPN miliknya stabil di kisaran Rp 16,5 Miliar hingga Rp 20,1 Miliar (2024). Persentase kehadiran rapat paripurna tercatat sebesar 84.5% dan tercatat bersih dari kasus hukum korupsi resmi."
  },
  {
    slug: "fadli-zon",
    name: "Dr. H. Fadli Zon, S.S., M.Sc.",
    party: "Gerindra",
    position: "Anggota Komisi I",
    dapil: "Jawa Barat V",
    province: "Jawa Barat",
    commission: "Komisi I",
    period: "2024-2029",
    photo_url: "/images/tokoh/fadli-zon.jpg",
    profile_data: {
      tempat_lahir: "Jakarta",
      tanggal_lahir: "1 Juni 1971",
      agama: "Islam",
      pendidikan: [
        "S1 Sastra Rusia, Universitas Indonesia",
        "S2 Master of Science, London School of Economics, Inggris",
        "S3 Sejarah, Universitas Indonesia"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 29500000000 },
      { tahun: 2020, total_harta: 31200000000 },
      { tahun: 2021, total_harta: 32500000000 },
      { tahun: 2022, total_harta: 34100000000 },
      { tahun: 2023, total_harta: 35000000000 },
      { tahun: 2024, total_harta: 36800000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 73,
      izin: 9,
      alpa: 2,
      persentase: 86.9
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Fadli Zon Suarakan Hak Kedaulatan Palestina di Forum Parlemen Internasional IPU",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Republika",
        tanggal: "15 Juli 2026"
      },
      {
        judul: "Fadli Zon Kunjungi Museum Seni Daerah Guna Mendorong Diplomasi Budaya",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Kompas",
        tanggal: "13 Juli 2026"
      },
      {
        judul: "Sorotan Kritikus Terhadap Aktivitas Fadli Zon yang Kerap Berlibur ke Luar Negeri",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Pikiran Rakyat",
        tanggal: "10 Juli 2026"
      },
      {
        judul: "Fadli Zon Dorong Peningkatan Anggaran Alutsista TNI Guna Jaga Keamanan Wilayah Laut",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Koran Tempo",
        tanggal: "06 Juli 2026"
      }
    ],
    ai_summary: "Dr. H. Fadli Zon adalah Anggota Komisi I DPR RI (Pertahanan, Intelijen, Luar Negeri, Komunikasi) dari Fraksi Gerindra. Riwayat kekayaan LHKPN-nya mencatatkan kenaikan dari Rp 29,5 Miliar pada 2019 menjadi Rp 36,8 Miliar pada 2024. Persentase kehadiran paripurnanya adalah 86.9%. Hingga saat ini, tidak ditemukan adanya rekam kasus hukum korupsi yang terdaftar di MA."
  },
  {
    slug: "muhaimin-iskandar",
    name: "Dr. (H.C.) H. Abdul Muhaimin Iskandar, M.Si.",
    party: "PKB",
    position: "Wakil Ketua DPR RI",
    dapil: "Jawa Timur VIII",
    province: "Jawa Timur",
    commission: "Pimpinan DPR",
    period: "2024-2029",
    photo_url: "/images/tokoh/muhaimin-iskandar.jpg",
    profile_data: {
      tempat_lahir: "Jombang",
      tanggal_lahir: "24 September 1966",
      agama: "Islam",
      pendidikan: [
        "S1 Ilmu Sosial dan Ilmu Politik, Universitas Gadjah Mada",
        "S2 Manajemen Komunikasi, Universitas Indonesia"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 25300000000 },
      { tahun: 2020, total_harta: 26100000000 },
      { tahun: 2021, total_harta: 27200000000 },
      { tahun: 2022, total_harta: 28400000000 },
      { tahun: 2023, total_harta: 29800000000 },
      { tahun: 2024, total_harta: 30500000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 70,
      izin: 12,
      alpa: 2,
      persentase: 83.3
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Muhaimin Iskandar Tekankan Kebijakan Kesejahteraan Desa Harus Jadi Prioritas",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Kedaulatan Rakyat",
        tanggal: "14 Juli 2026"
      },
      {
        judul: "Wakil Ketua DPR Muhaimin Hadiri Pembukaan Pameran Kaligrafi ASEAN",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Detikcom",
        tanggal: "12 Juli 2026"
      },
      {
        judul: "KPK Klarifikasi Kasus Kuno Kardus Durian Terkait Muhaimin, Menimbulkan Kontroversi",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Tempo",
        tanggal: "09 Juli 2026"
      },
      {
        judul: "Muhaimin Desak Pemerintah Tingkatkan Anggaran Sektor Pertanian Mikro",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Suara Pembaruan",
        tanggal: "05 Juli 2026"
      }
    ],
    ai_summary: "Abdul Muhaimin Iskandar (Gus Muhaimin) menjabat sebagai Wakil Ketua DPR RI periode 2024-2029 and Ketua Umum PKB. Laporan harta kekayaannya di e-LHKPN relatif stabil dengan kenaikan moderat berkisar di angka Rp 25,3 Miliar (2019) hingga Rp 30,5 Miliar (2024). Persentase kehadiran paripurna 83.3% dan belum pernah dijatuhi hukuman pidana korupsi inkracht."
  },
  {
    slug: "edhie-baskoro",
    name: "H. Edhie Baskoro Yudhoyono, M.Sc., Ph.D.",
    party: "Demokrat",
    position: "Anggota Komisi VI",
    dapil: "Jawa Timur VII",
    province: "Jawa Timur",
    commission: "Komisi VI",
    period: "2024-2029",
    photo_url: "/images/tokoh/edhie-baskoro.jpg",
    profile_data: {
      tempat_lahir: "Bandung",
      tanggal_lahir: "24 November 1980",
      agama: "Islam",
      pendidikan: [
        "S1 Keuangan Korporat, Universitas Curtin, Australia",
        "S2 Manajemen Internasional, Universitas Nanyang, Singapura",
        "S3 Ekonomi Pertanian, Institut Pertanian Bogor"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 33200000000 },
      { tahun: 2020, total_harta: 36500000000 },
      { tahun: 2021, total_harta: 39200000000 },
      { tahun: 2022, total_harta: 42100000000 },
      { tahun: 2023, total_harta: 45700000000 },
      { tahun: 2024, total_harta: 48900000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 75,
      izin: 7,
      alpa: 2,
      persentase: 89.2
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Ibas Yudhoyono Dorong Perlindungan Industri UMKM Hadapi Pasar Global",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Harian Jogja",
        tanggal: "15 Juli 2026"
      },
      {
        judul: "Edhie Baskoro Salurkan Bantuan Traktor dan Pupuk untuk Petani Pacitan",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Madiun Pos",
        tanggal: "12 Juli 2026"
      },
      {
        judul: "Ibas Soroti Masalah Penurunan Daya Beli Kelas Menengah di Sidang Komisi VI",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Kontan",
        tanggal: "09 Juli 2026"
      },
      {
        judul: "Tudingan Keterlibatan di Kasus Hambalang Kembali Dihembuskan LSM Lokal",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Suara Merdeka",
        tanggal: "05 Juli 2026"
      }
    ],
    ai_summary: "Edhie Baskoro Yudhoyono (Ibas) menjabat sebagai Anggota Komisi VI DPR RI yang membidangi Perdagangan, BUMN, Koperasi, dan Investasi. Laporan harta kekayaannya ke KPK menunjukkan pertumbuhan dari Rp 33,2 Miliar pada 2019 menjadi Rp 48,9 Miliar pada 2024. Persentase kehadirannya di sidang paripurna tercatat 89.2%. Tidak ada catatan perkara hukum korupsi inkracht terhadap dirinya."
  },
  {
    slug: "meutya-hafid",
    name: "Meutya Viada Hafid",
    party: "Golkar",
    position: "Anggota Komisi I",
    dapil: "Sumatera Utara I",
    province: "Sumatera Utara",
    commission: "Komisi I",
    period: "2024-2029",
    photo_url: "/images/tokoh/meutya-hafid.jpg",
    profile_data: {
      tempat_lahir: "Bandung",
      tanggal_lahir: "3 Mei 1978",
      agama: "Islam",
      pendidikan: [
        "S1 Teknik Manufaktur, Universitas New South Wales, Australia",
        "S2 Ilmu Politik, Universitas Indonesia"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 11500000000 },
      { tahun: 2020, total_harta: 12100000000 },
      { tahun: 2021, total_harta: 13400000000 },
      { tahun: 2022, total_harta: 14700000000 },
      { tahun: 2023, total_harta: 15300000000 },
      { tahun: 2024, total_harta: 16200000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 77,
      izin: 5,
      alpa: 2,
      persentase: 91.6
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Meutya Hafid Desak Penguatan Pertahanan Siber Negara Tangkal Kebocoran Data",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "InfoKomputer",
        tanggal: "14 Juli 2026"
      },
      {
        judul: "Ketua Komisi I Meutya Hafid Apresiasi Pengamanan Latihan Gabungan TNI",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Antara",
        tanggal: "11 Juli 2026"
      },
      {
        judul: "Kritik Publik Terhadap Lambatnya Pengesahan RUU Perlindungan Data Pribadi",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "HukumOnline",
        tanggal: "08 Juli 2026"
      },
      {
        judul: "Meutya Pimpin Rapat Kerja Tertutup Bersama Kepala BIN Terkait Konflik Laut China Selatan",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Detikcom",
        tanggal: "04 Juli 2026"
      }
    ],
    ai_summary: "Meutya Viada Hafid adalah politisi Partai Golkar yang menempati posisi strategis di Komisi I DPR RI (Pertahanan, Luar Negeri, Informasi). Riwayat pelaporan kekayaan LHKPN-nya mencatatkan kenaikan dari Rp 11,5 Miliar (2019) menjadi Rp 16,2 Miliar (2024). Persentase kehadiran paripurnanya sangat tinggi yakni mencapai 91.6% dan bebas dari keterlibatan kasus pidana korupsi."
  },
  {
    slug: "habiburokhman",
    name: "Habiburokhman, S.H., M.H.",
    party: "Gerindra",
    position: "Anggota Komisi III",
    dapil: "DKI Jakarta I",
    province: "DKI Jakarta",
    commission: "Komisi III",
    period: "2024-2029",
    photo_url: "/images/tokoh/habiburokhman.jpg",
    profile_data: {
      tempat_lahir: "Metro, Lampung",
      tanggal_lahir: "17 September 1974",
      agama: "Islam",
      pendidikan: [
        "S1 Ilmu Hukum, Universitas Lampung",
        "S2 Ilmu Hukum, Universitas Indonesia"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 8900000000 },
      { tahun: 2020, total_harta: 9400000000 },
      { tahun: 2021, total_harta: 10200000000 },
      { tahun: 2022, total_harta: 11500000000 },
      { tahun: 2023, total_harta: 12100000000 },
      { tahun: 2024, total_harta: 13200000000 }
    ],
    attendance_data: {
      total_rapat: 84,
      hadir: 72,
      izin: 8,
      alpa: 4,
      persentase: 85.7
    },
    legal_cases: [],
    news_data: [
      {
        judul: "Habiburokhman Minta Tindakan Hukum Tegas Bagi Mafia Tanah di Jakarta Timur",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Pos Kota",
        tanggal: "15 Juli 2026"
      },
      {
        judul: "Wakil Ketua Komisi III Habiburokhman Awasi Kasus Rekayasa Saksi Perkara",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "Detikcom",
        tanggal: "12 Juli 2026"
      },
      {
        judul: "Pernyataan Habiburokhman Terhadap Tuntutan Jaksa Agung Menuai Silang Pendapat",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Tempo",
        tanggal: "09 Juli 2026"
      },
      {
        judul: "Habiburokhman Dorong Keadilan Restoratif bagi Kasus Pidana Ringan Masyarakat",
        link: "https://news.google.com",
        sentimen: "POSITIF",
        media: "Antara",
        tanggal: "05 Juli 2026"
      }
    ],
    ai_summary: "Habiburokhman menjabat sebagai Anggota Komisi III (Hukum, HAM, Keamanan) dari Fraksi Gerindra. Riwayat kekayaan yang terdaftar di e-LHKPN naik dari Rp 8,9 Miliar (2019) menjadi Rp 13,2 Miliar (2024). Persentase kehadiran rapat paripurnanya berada di kisaran 85.7%. Ia tidak memiliki catatan keterlibatan dalam kasus korupsi resmi berkekuatan hukum tetap."
  },
  {
    slug: "budi-budiman",
    name: "Drs. H. Budi Budiman",
    party: "PPP",
    position: "Mantan Anggota DPR (Contoh Rekam Hukum)",
    dapil: "Jawa Barat XI",
    province: "Jawa Barat",
    commission: "Komisi V",
    period: "2019-2024",
    photo_url: "/images/tokoh/budi-budiman.jpg",
    profile_data: {
      tempat_lahir: "Tasikmalaya",
      tanggal_lahir: "27 April 1965",
      agama: "Islam",
      pendidikan: [
        "S1 Keguruan, Universitas Siliwangi"
      ]
    },
    lhkpn_data: [
      { tahun: 2019, total_harta: 24100000000 },
      { tahun: 2020, total_harta: 18200000000 }
    ],
    attendance_data: {
      total_rapat: 40,
      hadir: 20,
      izin: 5,
      alpa: 15,
      persentase: 50.0
    },
    legal_cases: [
      {
        perkara: "Tindak Pidana Korupsi Suap Pengurusan Dana Alokasi Khusus (DAK) Tasikmalaya",
        nomor: "No. 125/Pid.Sus-TPK/2020/PN.Bdg",
        status: "Terpidana (Inkracht)",
        link: "https://putusan.mahkamahagung.go.id"
      }
    ],
    news_data: [
      {
        judul: "KPK Eksekusi Mantan Walikota Tasikmalaya Budi Budiman ke Lapas Sukamiskin",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Tempo",
        tanggal: "28 Oktober 2021"
      },
      {
        judul: "Penyitaan Aset Milik Terpidana Korupsi Budi Budiman Rampung Dilakukan Jaksa KPK",
        link: "https://news.google.com",
        sentimen: "NEGATIF",
        media: "Liputan6",
        tanggal: "15 November 2021"
      },
      {
        judul: "Budi Budiman Ajukan Peninjauan Kembali Perkara Kasus DAK Tasikmalaya",
        link: "https://news.google.com",
        sentimen: "NETRAL",
        media: "HukumOnline",
        tanggal: "02 Februari 2022"
      }
    ],
    ai_summary: "Budi Budiman merupakan mantan anggota legislatif PPP yang tercatat memiliki perkara tindak pidana korupsi suap pengurusan Dana Alokasi Khusus (DAK) Tasikmalaya dengan putusan hukum terpidana inkrah (No. 125/Pid.Sus-TPK/2020/PN.Bdg). Laporan kekayaannya mengalami penurunan signifikan setelah sita aset negara. Rekam kehadiran paripurna tercatat rendah sebesar 50% selama masa aktif kepemimpinannya."
  }
];

export const mockGlobalStats = {
  total_politicians: 580,
  aggregate_wealth: 8740500000000,
  average_attendance: 84.6,
  sentiment_ratio: {
    positif: 38,
    netral: 42,
    negatif: 20
  },
  commission_attendances: [
    { name: "Komisi I", persentase: 89.2 },
    { name: "Komisi II", persentase: 84.2 },
    { name: "Komisi III", persentase: 84.1 },
    { name: "Komisi IV", persentase: 82.1 },
    { name: "Komisi V", persentase: 78.5 },
    { name: "Komisi VI", persentase: 89.2 },
    { name: "Komisi VII", persentase: 81.3 },
    { name: "Komisi VIII", persentase: 83.7 },
    { name: "Komisi IX", persentase: 87.2 },
    { name: "Komisi X", persentase: 84.5 },
    { name: "Komisi XI", persentase: 89.1 }
  ]
};
