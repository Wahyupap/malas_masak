import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { AppShell } from "@/components/AppShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "malas masak — Komunitas Masak Mahasiswa Dorm PIB",
  description:
    "Platform pesan masak mahasiswa Seni Kuliner di Dorm PIB. Tulis request, pilih koki terverifikasi, dan makanan hangat diantar ke kamar asrama.",
  openGraph: {
    title: "malas masak — Komunitas Masak Mahasiswa Dorm PIB",
    description:
      "Platform pesan masak mahasiswa Seni Kuliner di Dorm PIB. Tulis request, pilih koki terverifikasi, dan makanan hangat diantar ke kamar asrama.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased overflow-x-clip">
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
