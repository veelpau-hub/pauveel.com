import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Geist,
  Inter,
} from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--ff-display",
  axes: ["opsz", "wdth"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--ff-serif",
  weight: "400",
  style: ["normal", "italic"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--ff-sans",
  weight: ["300", "400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--ff-inter",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Anvie Studio — Diseño e identidad de marca",
  description:
    "Estudio independiente de diseño de marca en Lleida. Estrategia, creación de nombres, identidad visual y diseño web para marcas de toda España.",
  openGraph: {
    title: "Anvie Studio — Diseño e identidad de marca",
    description:
      "Un estudio de diseño de marca para proyectos con ganas de crecer. Desde Lleida, trabajamos con marcas de toda España.",
    siteName: "Anvie Studio",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${geist.variable} ${inter.variable}`}
    >
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
