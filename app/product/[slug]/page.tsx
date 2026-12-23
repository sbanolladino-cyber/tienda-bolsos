import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ProductExperience from "@/components/product-experience";

type ProductImage = { id: string; image_url: string; alt_text: string | null; sort_order: number };
type ProductVariant = { id: string; color_name: string; color_hex: string | null; stock: number; active: boolean };

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) notFound();

  const supabase = await createClient();
  const { data: product, error: productError } = await supabase
    .from("products")
    .select("id,name,slug,reference,description,material,dimensions,price,compare_at_price")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (productError || !product) {
    if (productError) console.error("SOLVIBEL product lookup failed:", productError.message);
    notFound();
  }

  // Fetch related records separately so a relationship/schema-cache issue
  // cannot break the entire product detail page.
  const [{ data: imageRows, error: imageError }, { data: variantRows, error: variantError }] = await Promise.all([
    supabase.from("product_images").select("id,image_url,alt_text,sort_order").eq("product_id", product.id).order("sort_order", { ascending: true }),
    supabase.from("product_variants").select("id,color_name,color_hex,stock,active").eq("product_id", product.id).eq("active", true),
  ]);

  if (imageError) console.error("SOLVIBEL product images lookup failed:", imageError.message);
  if (variantError) console.error("SOLVIBEL product variants lookup failed:", variantError.message);

  const images = (imageRows ?? []) as ProductImage[];
  const variants = (variantRows ?? []) as ProductVariant[];

  return (
    <main className="site">
      <div className="topbar">SOLVIBEL · Una selección especial de bolsos y accesorios</div>
      <header className="header">
        <Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link>
        <nav className="nav"><Link href="/#coleccion">Colección</Link><Link href="/#categorias">Categorías</Link><Link href="/nosotros">Nosotros</Link></nav>
        <div className="actions"><Link className="bag-link" href="/carrito" aria-label="Abrir bolsa de compras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg><span>Bolsa</span></Link></div>
      </header>
      <div className="breadcrumbs"><Link href="/">Inicio</Link> / Colección / {product.name}</div>
      <ProductExperience
        product={{ id: product.id, name: product.name, slug: product.slug, price: Number(product.price), image: images[0]?.image_url || "" }}
        images={images}
        variants={variants}
        reference={product.reference}
        description={product.description}
        material={product.material}
        dimensions={product.dimensions}
      />
      <footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/nosotros">Nosotros</Link></footer>
    </main>
  );
}
