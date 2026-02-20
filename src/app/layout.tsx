import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PeopleCare | Transformando Culturas",
  description: "Consultoria em Cultura Organizacional, Employee Experience, Onboarding, Offboarding e Inteligência Artificial no RH. Transformando o ambiente de trabalho de dentro para fora.",
  keywords: "PeopleCare, HR, Recursos Humanos, Employee Experience, Cultura Organizacional, GPTW, Brasil, Lais Leite",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
