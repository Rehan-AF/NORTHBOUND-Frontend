import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { FavoritesProvider } from "@/components/providers/FavoritesProvider";
import { BookingProvider } from "@/components/providers/BookingProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalModals from "@/components/layout/GlobalModals";
import { getRouteMetadata } from "@/lib/metadataService";

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/', {
    title: "Northbound Tours | Northern Pakistan & Karakoram Expeditions",
    description: "Explore K2 Base Camp, Hunza Valley, Skardu, and Northern Pakistan with premier local mountaineering and cultural tour guides."
  });
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-brand-green text-slate-100 font-sans selection:bg-brand-apricot selection:text-white">
        <LanguageProvider>
          <FavoritesProvider>
            <BookingProvider>
              <Navbar />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
              <GlobalModals />
            </BookingProvider>
          </FavoritesProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
