import type { Metadata } from "next";
import "./globals.css";
import "./store-pages.css";
import BagCursor from "@/components/bag-cursor";

export const metadata: Metadata = {
  title: "SOLVIBEL | Bolsos y accesorios",
  description: "Compra bolsos y accesorios en SOLVIBEL. Descubre una selección multimarca para mujer, hombre y niños, con atención cercana y envíos en Colombia.",
  metadataBase: new URL("https://solvibel-4ysphql3d-solvibel-studio.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "SOLVIBEL | Tienda de bolsos y accesorios en Colombia",
    description: "Descubre nuestra selección multimarca de bolsos y accesorios.",
    url: "https://solvibel-4ysphql3d-solvibel-studio.vercel.app",
    siteName: "SOLVIBEL",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}<BagCursor /></body>
    </html>
  );
}
