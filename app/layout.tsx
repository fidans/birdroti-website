import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: "900",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.birdroti.com"),
  title: {
    default: "Bird Roti | Çevirme tavuk, çıtır burger, wrap ve bowl",
    template: "%s | Bird Roti",
  },
  description:
    "Bird Roti Alanya: yarım çevirme tavuk, çıtır tavuk burger, tenders, wrap ve bowl. Menü, fiyatlar, içindekiler ve alerjen bilgileri.",
  applicationName: "Bird Roti",
  icons: {
    icon: [
      { url: "/logos/favicon.svg", type: "image/svg+xml" },
      { url: "/logos/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/logos/favicon-180.png",
  },
  openGraph: {
    siteName: "Bird Roti",
    locale: "tr_TR",
    type: "website",
    images: [{ url: "/images/paylasim.jpg", width: 1200, height: 630, alt: "Bird Roti" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${montserrat.variable} antialiased`}>{children}</body>
    </html>
  );
}
