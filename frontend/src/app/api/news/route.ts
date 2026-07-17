import { NextResponse } from "next/server";

// Kata kunci filter parlemen
const LEGISLATIVE_KEYWORDS = [
  "dpr", "paripurna", "ruu", "komisi", "legislasi", 
  "senator", "kpk", "mahkamah agung", "undang-undang", 
  "anggota dewan", "ketua dpr", "setjen dpr"
];

// Fallback data berita parlemen ter-update (sangat berguna jika internet offline/API Key kosong saat demo)
const FALLBACK_NEWS = [
  {
    judul: "DPR RI Selaraskan Pembahasan Rencana Undang-Undang Hukum Nasional Bersama Kejaksaan Agung",
    media: "Antara News",
    tanggal: "17 Juli 2026",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&auto=format&fit=crop",
    snippet: "Sidang paripurna Komisi III DPR RI membahas penguatan instrumen hukum nasional dan pencegahan tindak pidana korupsi lintas daerah secara intensif.",
    sentimen: "POSITIF"
  },
  {
    judul: "Ketua DPR Tekankan Pentingnya Evaluasi Penggunaan Anggaran Pendidikan 20% APBN",
    media: "Detikcom",
    tanggal: "17 Juli 2026",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200&auto=format&fit=crop",
    snippet: "DPR mendorong verifikasi penyaluran anggaran agar tepat sasaran di daerah tertinggal guna mengurangi asimetri kualitas pendidikan.",
    sentimen: "NETRAL"
  },
  {
    judul: "DPR RI Pimpin Delegasi Kerjasama Bilateral Energi Bersama Parlemen Uni Eropa",
    media: "Kompas",
    tanggal: "16 Juli 2026",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&auto=format&fit=crop",
    snippet: "Komisi VII DPR RI menyepakati poin transisi energi berkelanjutan menuju target emisi nol bersih bersama delegasi Uni Eropa.",
    sentimen: "POSITIF"
  },
  {
    judul: "Badan Legislasi DPR RI Bahas Draf Regulasi Baru Keamanan Siber Nasional",
    media: "Tempo",
    tanggal: "15 Juli 2026",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&auto=format&fit=crop",
    snippet: "Rapat kerja Komisi I dan Kemenkominfo menyepakati penajaman sanksi bagi penyalahgunaan data serta proteksi infrastruktur digital vital.",
    sentimen: "NETRAL"
  }
];

export async function GET() {
  try {
    // 1. Fetch RSS Feed Berita Politik (Antara News sebagai media kredibel)
    const rssResponse = await fetch("https://www.antaranews.com/rss/politik.xml", {
      next: { revalidate: 600 } // Cache data selama 10 menit
    });

    if (!rssResponse.ok) {
      throw new Error("Gagal mengambil RSS Feed");
    }

    const xmlText = await rssResponse.text();

    // 2. Parse XML sederhana untuk mengekstrak artikel berita
    const items = parseRssXml(xmlText);

    // 3. Filter artikel berdasarkan kata kunci Parlemen
    const filteredItems = items.filter(item => {
      const titleLower = item.judul.toLowerCase();
      const descLower = item.snippet.toLowerCase();
      return LEGISLATIVE_KEYWORDS.some(kw => titleLower.includes(kw) || descLower.includes(kw));
    });

    // Ambil maksimal 4 berita teratas yang relevan
    const selectedNews = filteredItems.slice(0, 4);

    if (selectedNews.length === 0) {
      return NextResponse.json(FALLBACK_NEWS);
    }

    // 4. Analisis Sentimen via Gemini API jika API Key tersedia
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const processedNews = await Promise.all(
        selectedNews.map(async (news) => {
          try {
            const sentiment = await analyzeSentimentWithGemini(news.judul, geminiKey);
            return { ...news, sentimen: sentiment };
          } catch (err) {
            console.error("Gagal klasifikasi sentimen:", err);
            return { ...news, sentimen: "NETRAL" };
          }
        })
      );
      return NextResponse.json(processedNews);
    }

    // Jika tidak ada API Key, kembalikan berita dengan sentimen default
    const defaultNews = selectedNews.map((news, idx) => ({
      ...news,
      sentimen: idx % 2 === 0 ? "POSITIF" : "NETRAL"
    }));

    return NextResponse.json(defaultNews);

  } catch (error) {
    console.error("API News Error, menggunakan fallback:", error);
    // Selalu kembalikan fallback agar front-end tidak crash
    return NextResponse.json(FALLBACK_NEWS);
  }
}

// XML Parser sederhana khusus untuk RSS Feed
function parseRssXml(xml: string) {
  const items: Array<{ judul: string; media: string; tanggal: string; image: string; snippet: string; link: string }> = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemContent = match[1];

    const titleMatch = itemContent.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/) || itemContent.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = itemContent.match(/<link>([\s\S]*?)<\/link>/);
    const pubDateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const descMatch = itemContent.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/) || itemContent.match(/<description>([\s\S]*?)<\/description>/);
    
    // Cari image tag dari enclosure atau media:content
    const imgMatch = itemContent.match(/<enclosure[^>]*url="([^"]*)"/) || itemContent.match(/<media:content[^>]*url="([^"]*)"/);

    if (titleMatch) {
      const rawDesc = descMatch ? descMatch[1] : "";
      // Bersihkan deskripsi dari tag HTML
      const cleanDesc = rawDesc.replace(/<[^>]*>?/gm, "").substring(0, 160) + "...";
      
      // Ambil gambar acak jika tidak ada gambar dari RSS
      const defaultImg = "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=400";
      const imgUrl = imgMatch ? imgMatch[1] : defaultImg;
      const articleLink = linkMatch ? linkMatch[1].trim() : "#";

      // Format tanggal
      let formattedDate = "Terkini";
      if (pubDateMatch) {
        try {
          const d = new Date(pubDateMatch[1]);
          formattedDate = d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
        } catch {
          formattedDate = pubDateMatch[1];
        }
      }

      items.push({
        judul: titleMatch[1].trim(),
        media: "Antara News",
        tanggal: formattedDate,
        image: imgUrl,
        snippet: cleanDesc.trim(),
        link: articleLink
      });
    }
  }
  return items;
}

// Call API Gemini 1.5 Flash untuk klasifikasi sentimen
async function analyzeSentimentWithGemini(title: string, apiKey: string): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  const prompt = `
  Anda adalah model AI E-Government yang netral dan faktual. 
  Tentukan sentimen media dari judul berita parlemen berikut ke dalam salah satu dari tiga kata ini secara ketat: "POSITIF", "NEGATIF", atau "NETRAL".
  
  Judul Berita: "${title}"
  
  Kembalikan HANYA satu kata sentimen saja (POSITIF / NEGATIF / NETRAL) tanpa tanda baca atau teks tambahan apa pun.
  `;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  if (!response.ok) {
    throw new Error("Gemini API Error");
  }

  const result = await response.json();
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "NETRAL";
  const cleanText = text.trim().toUpperCase();

  if (["POSITIF", "NEGATIF", "NETRAL"].includes(cleanText)) {
    return cleanText;
  }
  return "NETRAL";
}
