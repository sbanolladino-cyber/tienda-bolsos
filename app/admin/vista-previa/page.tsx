import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PurchasePreview from "./purchase-preview";

export default async function AdminPurchasePreviewPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) redirect("/admin");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (profile?.role !== "admin") redirect("/admin");

  const { data: rows, error } = await supabase.from("products")
    .select("id,name,reference,slug,product_images(id,image_url,alt_text,sort_order),product_variants(id,color_name,color_hex,stock,active)")
    .eq("published", true).order("created_at", { ascending: false });

  const products = (rows ?? []).map((product: any) => ({
    id: product.id, name: product.name, reference: product.reference, slug: product.slug,
    image: [...(product.product_images ?? [])].sort((a: any,b: any) => a.sort_order-b.sort_order)[0]?.image_url ?? null,
    variants: (product.product_variants ?? []).filter((v: any) => v.active).map((v: any) => ({ id:v.id, color:v.color_name, hex:v.color_hex, stock:v.stock }))
  }));
  return <PurchasePreview products={products} loadError={error?.message ?? null} />;
}
