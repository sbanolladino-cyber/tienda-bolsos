import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Product = { id:string; name:string; slug:string; reference:string|null; price:number; product_images:{image_url:string;alt_text:string|null}[] };
export default async function CategoryPage({ params }: { params: Promise<{ slug:string }> }) {
  const { slug } = await params;
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) notFound();
  const supabase = await createClient();
  const { data: category } = await supabase.from("categories").select("id,name").eq("slug",slug).eq("active",true).maybeSingle();
  if (!category) notFound();
  const { data } = await supabase.from("products").select("id,name,slug,reference,price,product_images(image_url,alt_text)").eq("category_id",category.id).eq("published",true).order("created_at",{ascending:false});
  const products = (data ?? []) as Product[];
  return <main className="site">
    <div className="topbar">SOLVIBEL · Una selección especial de bolsos y accesorios</div>
    <header className="header"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><nav className="nav"><Link href="/colecciones">Colecciones</Link><Link href="/#categorias">Categorías</Link></nav><div className="actions"><Link href="/#coleccion">Inicio</Link><Link className="bag-link" href="/carrito" aria-label="Abrir bolsa de compras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg><span>Bolsa</span></Link></div></header>
    <div className="breadcrumbs"><Link href="/">Inicio</Link> / Categoría / {category.name}</div>
    <section className="section products-section"><div className="section-head"><span className="eyebrow">Selección por categoría</span><h2>Bolsos para {category.name.toLowerCase()}.</h2><p>Explora únicamente las piezas de esta categoría.</p></div>
      {products.length ? <div className="product-grid">{products.map((product,index)=><Link className="product-card" href={`/product/${product.slug}`} key={product.id}><div className="product-photo">{product.product_images?.[0]?.image_url?<img src={product.product_images[0].image_url} alt={product.product_images[0].alt_text||product.name}/>:<div className="image-placeholder">SOLVIBEL</div>}<span className="product-number">0{index+1}</span><span className="quick-view">Descubrir ↗</span></div><div className="product-meta">{product.reference&&<small>REF. {product.reference}</small>}<h3>{product.name}</h3><strong>{new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(Number(product.price))}</strong></div></Link>)}</div>:<div className="empty-store"><h3>Estamos preparando esta selección.</h3><p>Pronto encontrarás nuevos diseños aquí.</p></div>}
    </section>
    <footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/colecciones">Ver colecciones</Link></footer>
  </main>;
}
