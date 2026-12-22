import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tienda de bolsos | Colección multimarca",
  description: "Descubre una selección de bolsos para cada ocasión.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
