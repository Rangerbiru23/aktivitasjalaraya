import type { Metadata } from "next";
import { Archivo_Black, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "CV AKTIVITAS JALA KARYA | Blockchain Technology Development",
  description: "CV AKTIVITAS JALA KARYA - Perusahaan pengembang teknologi blockchain yang inovatif. Kami membangun solusi blockchain revolusioner untuk masa depan bisnis Anda.",
  keywords: ["blockchain", "cryptocurrency", "DeFi", "NFT", "Web3", "smart contract", "CV AKTIVITAS JALA KARYA", "Palabuhanratu", "Sukabumi", "blockchain development"],
  authors: [{ name: "CV AKTIVITAS JALA KARYA" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "CV AKTIVITAS JALA KARYA | Blockchain Technology Development",
    description: "Perusahaan pengembang teknologi blockchain yang inovatif dan revolusioner",
    url: "https://jalakarya.com",
    siteName: "CV AKTIVITAS JALA KARYA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV AKTIVITAS JALA KARYA | Blockchain Technology Development",
    description: "Perusahaan pengembang teknologi blockchain yang inovatif dan revolusioner",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${archivoBlack.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
