import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { DaytimeThemeProvider } from "@/lib/daytime-context";
import { CMSProvider } from "@/lib/cms-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gemilang.space"),
  title: "Gemilang — Digital Engineering & Product Design Studio",
  description:
    "Partner rekayasa teknologi founder-led untuk bisnis & UMKM. Website toko cepat mulai Rp 1.5 Jt, sistem kasir toko (POS), hingga tim remote developer bulanan Rp 4 Jt/bln.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Gemilang — Digital Engineering & Product Design Studio",
    description:
      "Partner rekayasa teknologi founder-led untuk bisnis & UMKM. Website toko cepat mulai Rp 1.5 Jt, sistem kasir toko (POS), hingga tim remote developer bulanan Rp 4 Jt/bln.",
    url: "https://gemilang.space",
    siteName: "Gemilang Space",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gemilang Space — Digital Engineering & Product Design Studio",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gemilang — Digital Engineering & Product Design Studio",
    description:
      "Partner rekayasa teknologi founder-led untuk bisnis & UMKM. Website toko cepat mulai Rp 1.5 Jt, sistem kasir toko (POS), hingga tim remote developer bulanan Rp 4 Jt/bln.",
    images: ["/og-image.png"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var h=new Date().getHours();var p=h>=5&&h<11?["#F59E0B","#FBBF24","rgba(245,158,11,0.32)","rgba(245,158,11,0.4)","rgba(245,158,11,0.12)","hue-rotate(-128deg) saturate(1.15) brightness(0.95)"]:h>=11&&h<16?["#E2E8F0","#FFFFFF","rgba(226,232,240,0.28)","rgba(226,232,240,0.38)","rgba(226,232,240,0.12)","saturate(0.12) brightness(1.05)"]:h>=16&&h<19?["#FB923C","#FDBA74","rgba(251,146,60,0.34)","rgba(251,146,60,0.42)","rgba(251,146,60,0.13)","hue-rotate(-148deg) saturate(1.25) brightness(0.9)"]:["#00E1BA","#2DD4BF","rgba(0,225,186,0.3)","rgba(0,225,186,0.38)","rgba(0,225,186,0.12)","none"];var r=document.documentElement.style;r.setProperty("--theme-accent",p[0]);r.setProperty("--theme-accent-hover",p[1]);r.setProperty("--theme-accent-text","#04060A");r.setProperty("--theme-accent-glow",p[2]);r.setProperty("--theme-accent-border",p[3]);r.setProperty("--theme-accent-bg",p[4]);r.setProperty("--wave-filter",p[5]);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${syne.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[#04060A] text-white">
        <DaytimeThemeProvider>
          <CMSProvider disableClientFetch>{children}</CMSProvider>
        </DaytimeThemeProvider>
      </body>
    </html>
  );
}
