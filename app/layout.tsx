import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ProviderCSS from "./components/ProviderCSS";
import { CartProvider } from "./components/cart/context/CartContext";

export const metadata: Metadata = { title:"Farmácia Faustino | Saúde, cuidado e bem-estar", description:"Medicamentos, beleza, vitaminas e cuidados para toda a família." };

export default function RootLayout({ children }: Readonly<{ children:React.ReactNode }>) {
  return <html lang="pt-BR"><body><CartProvider><ProviderCSS><Navbar />{children}<Footer /></ProviderCSS></CartProvider></body></html>;
}
