import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AddToCart from "@/components/add-to-cart";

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
        <Link className="wordmark" href="/">SOLVIBEL</Link>
        <nav className="nav"><Link href="/#coleccion">Colección</Link><Link href="/#categorias">Categorías</Link><Link href="/nosotros">Nosotros</Link></nav>
        <div className="actions"><Link href="/carrito">Bolsa</Link></div>
      </header>
      <div className="breadcrumbs"><Link href="/">Inicio</Link> / Colección / {product.name}</div>
      <section className="product-detail">
        <div className="detail-gallery">
          {images.length > 0
            ? images.map((img) => <img key={img.id} src={img.image_url} alt={img.alt_text || product.name} />)
            : <div className="image-placeholder large">SOLVIBEL</div>}
        </div>
        <div className="detail-info">
          <span className="eyebrow">Selección SOLVIBEL</span>
          <h1>{product.name}</h1>
          {product.reference && <small>REFERENCIA {product.reference}</small>}
          <strong className="detail-price">{new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(Number(product.price))}</strong>
          <p>{product.description || "Una pieza seleccionada para acompañar tu estilo."}</p>
          {product.material && <p><b>Material:</b> {product.material}</p>}
          {product.dimensions && <p><b>Medidas:</b> {product.dimensions}</p>}
          <div className="variant-list">
            <b>Colores disponibles</b>
            {variants.filter((variant) => variant.stock > 0).map((variant) => (
              <span key={variant.id} className="variant-chip">
                {variant.color_hex && <i style={{ background: variant.color_hex }} />}
                {variant.color_name} · {variant.stock} disponibles
              </span>
            ))}
            {variants.every((variant) => variant.stock <= 0) && <span className="variant-chip">Consulta disponibilidad</span>}
          </div>
          <p className="availability-note">La disponibilidad y el pedido se confirman personalmente antes de finalizar la compra.</p>
          <AddToCart product={{ id: product.id, name: product.name, slug: product.slug, price: Number(product.price), image: images[0]?.image_url || "" }} />
          <Link className="text-link" href="/#coleccion">Volver a la colección ↗</Link>
        </div>
      </section>
      <footer className="footer"><Link className="wordmark" href="/">SOLVIBEL</Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/nosotros">Nosotros</Link></footer>
    </main>
  );
}
