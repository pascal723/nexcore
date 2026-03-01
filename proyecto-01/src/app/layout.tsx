import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { WhatsApp } from "@/components/WhatsApp";
import "./globals.css";

// Configuración de fuentes optimizadas de Next.js
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// METADATOS: Esto controla lo que Google y las redes sociales muestran
export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "NEXCORE | Soluciones Web de Alto Rendimiento",
  description: "Desarrollamos el futuro de la web con Next.js 15 y Tailwind v4. Velocidad, diseño y escalabilidad.",
  keywords: ["Desarrollo Web", "Next.js", "Tailwind CSS", "NEXCORE", "Software"],
  authors: [{ name: "Tu Nombre" }],
  openGraph: {
    title: "NEXCORE - Potencia tu presencia digital",
    description: "La landing page más rápida y moderna para tu próximo proyecto.",
    url: "https://tu-sitio-nexcore.vercel.app", // Cambia esto cuando lo subas
    siteName: "NEXCORE",
    images: [
      {
        url: "/og-image.png", // Debes poner una imagen con este nombre en la carpeta /public
        width: 1200,
        height: 630,
        alt: "NEXCORE Preview",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXCORE",
    description: "Webs modernas construidas para durar.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {children}
        <WhatsApp />
      </body>
    </html>
  );
}