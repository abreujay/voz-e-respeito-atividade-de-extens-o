import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header/header";

// Configuração das fontes conforme briefing
// Montserrat para títulos (bold e forte)
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

// Inter para textos (simples e clean)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "STOP - Não à Violência Doméstica",
  description: "Site institucional de apoio e conscientização sobre violência doméstica. Informações, recursos e orientações para buscar ajuda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${montserrat.variable} ${inter.variable} antialiased`}
      > 
        <Header />
        {children}
      </body>
    </html>
  );
}
