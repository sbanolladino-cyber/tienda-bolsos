import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import "./store-pages.css";
import BagCursor from "@/components/bag-cursor";
import PurchasingTools from "@/components/purchasing-tools";
import { createClient } from "@/lib/supabase/server";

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

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let purchasingEnabled = false;
  let preview = false;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
        purchasingEnabled = profile?.role === "purchasing";
        const cookieStore = await cookies();
        preview = profile?.role === "admin" && cookieStore.get("solvibel_buyer_preview")?.value === "1";
        purchasingEnabled = purchasingEnabled || preview;
      }
    } catch {
      // La tienda pública sigue disponible si el perfil no se puede consultar.
    }
  }
  return (
    <html lang="es">
      <body>{children}<PurchasingTools enabled={purchasingEnabled && !preview} preview={preview}/><BagCursor /></body>
    </html>
  );
}
