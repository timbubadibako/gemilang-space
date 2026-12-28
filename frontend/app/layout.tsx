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
  weight: ["400", "500", "600", "700"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${syne.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#04060A] text-white">
        <DaytimeThemeProvider>
          <CMSProvider disableClientFetch>{children}</CMSProvider>
        </DaytimeThemeProvider>
      </body>
    </html>
  );
}
