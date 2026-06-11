import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/global/Navbar";
import { getDictionary } from "@/dictionaries/get-dictionary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hamrozbek | Portfolio",
  description: "Frontend Developer Portfolio",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: "uz" | "en" }>;
}>) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 bg-rain-pattern">
        {/* Navbar shu yerda qotib turadi */}
        <Navbar lang={lang} dict={dict.navbar} />

        <main className="flex-grow pt-24">
          {children}
        </main>
      </body>
    </html>
  );
}