import type { Metadata, Viewport } from "next";
import { Albert_Sans, Bagel_Fat_One, League_Gothic } from "next/font/google";
import "./globals.css";

const body = Albert_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const giant = League_Gothic({ subsets: ["latin"], variable: "--font-giant" });

export const metadata: Metadata = {
  title: { default: "La Chiara, la diferencia helada", template: "%s | La Chiara" },
  description: "Heladería La Chiara. Conocé nuestros sabores y armá tu pedido.",
  openGraph: { siteName: "La Chiara", locale: "es_AR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${giant.variable}`}>
      <body>
        <a className="skip" href="#contenido">Ir al contenido</a>
        {children}
      </body>
    </html>
  );
}
