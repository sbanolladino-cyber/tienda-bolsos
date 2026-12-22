import type { Metadata } from "next";
import "./globals.css";
import "./store-pages.css";
import BagCursor from "@/components/bag-cursor";

export const metadata: Metadata = {
  title: "SOLVIBEL | Bolsos y accesorios",
  description: "Descubre SOLVIBEL, una selección multimarca de bolsos y accesorios para cada ocasión.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}<BagCursor /></body>
    </html>
  );
}
