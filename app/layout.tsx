
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ProviderCSS from "./components/ProviderCSS";
import { CartProvider } from "./components/cart/context/CartContext";
import Carousel from "./components/Banners/Carousel";
import { ThemeProvider } from "@emotion/react";
import { theme } from "@/theme";


export const metadata: Metadata = {
  title: "Farmácia Online",
  description: "Loja online de produtos farmacêuticos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <CartProvider>
        <ProviderCSS>
        <Carousel/>
        <Navbar/>
        <main className="pt-[160px] lg:pt-[140px]">{children}</main>
        <Footer/>
        </ProviderCSS>
        </CartProvider>
      </body>
    </html>
  );
}
