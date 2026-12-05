import type { Metadata } from "next";
import { Cormorant_Garamond, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "24 Días para Eukarys · Calendario de Adviento",
  description:
    "Un calendario de adviento virtual del 1 al 24 de diciembre lleno de cartas, recuerdos, música y sorpresas para Eukarys.",
  openGraph: {
    title: "24 Días para Eukarys · Calendario de Adviento",
    description:
      "Veinticuatro sobres sellados sincronizados con la hora de Chicago, hechos con cariño para ti.",
    type: "website",
    locale: "es_CO",
  },
  twitter: {
    card: "summary",
    title: "24 Días para Eukarys · Calendario de Adviento",
    description:
      "Veinticuatro sobres sellados sincronizados con la hora de Chicago.",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💌</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${caveat.variable} ${jakarta.variable}`}
    >
      <body className="font-sans antialiased selection:bg-gold/30 selection:text-gold-light">
        {children}
      </body>
    </html>
  );
}
