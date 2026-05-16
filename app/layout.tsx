import type { Metadata } from "next";
import { Outfit, Bodoni_Moda } from "next/font/google";

import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
});

export const metadata: Metadata = {
  title: "Garoyal Beauty | Cosméticos Premium - Gloss, Cuidados Capilares e Mais",
  description: "Descubra a coleção premium da Garoyal Beauty. Gloss labial, cuidados capilares e cosméticos de alta qualidade. Compre online com entrega para todo o Brasil.",
  keywords: "garoyal beauty, gloss labial, cosméticos premium, cuidados capilares, beleza, maquiagem",
  openGraph: {
    title: "Garoyal Beauty | Cosméticos Premium",
    description: "Gloss labial, cuidados capilares e cosméticos de alta qualidade. Compre online.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${outfit.variable} ${bodoni.variable} font-sans antialiased bg-white`}>
        <Preloader />
        <CartProvider>
          <CartDrawer />
          <WhatsAppFloat />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
