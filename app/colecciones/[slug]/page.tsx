import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Product = {id:string;name:string;slug:string;reference:string|null;price:number;product_images:{image_url:string;alt_text:string|null}[]};
export default async function CollectionDetailPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) notFound();
  const supabase=await createClient();
  const {data:collection}=await supabase.from("collections").select("id,name,description,release_date,status,cover_image").eq("slug",slug).eq("published",true).maybeSingle();
  if(!collection) notFound();
  const {data:links}=await supabase.from("collection_products").select("product_id").eq("collection_id",collection.id);
  const ids=(links??[]).map((row:{product_id:string})=>row.product_id);
  let products:Product[]=[];
  if(ids.length){const {data}=await supabase.from("products").select("id,name,slug,reference,price,product_images(image_url,alt_text)").in("id",ids).eq("published",true);products=(data??[]) as Product[];}
  return <main className="site"><div className="topbar">SOLVIBEL · Colecciones</div><header className="header"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><nav className="nav"><Link href="/">Inicio</Link><Link href="/colecciones">Calendario</Link></nav><div className="actions"><Link className="bag-link" href="/carrito" aria-label="Abrir bolsa de compras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg><span>Bolsa</span></Link></div></header>
    <div className="breadcrumbs"><Link href="/">Inicio</Link> / <Link href="/colecciones">Colecciones</Link> / {collection.name}</div>
    <section className="collection-detail-hero"><div><span className="eyebrow">{collection.status==="new"?"NUEVO LANZAMIENTO":"DEL ARCHIVO SOLVIBEL"}</span><h1>{collection.name}</h1><p>{collection.description||"Una edición especial de nuestra selección multimarca."}</p><small>LANZAMIENTO · {new Date(collection.release_date+"T12:00:00").toLocaleDateString("es-CO",{day:"numeric",month:"long",year:"numeric"})}</small></div>{collection.cover_image&&<img src={collection.cover_image} alt={collection.name}/>}</section>
    <section className="section products-section"><div className="section-head"><span className="eyebrow">La selección</span><h2>Bolsos de esta colección.</h2><p>Estas son las piezas que forman parte de esta edición.</p></div>{products.length?<div className="product-grid">{products.map((product,index)=><Link className="product-card" href={`/product/${product.slug}`} key={product.id}><div className="product-photo">{product.product_images?.[0]?.image_url?<img src={product.product_images[0].image_url} alt={product.product_images[0].alt_text||product.name}/>:<div className="image-placeholder">SOLVIBEL</div>}<span className="product-number">0{index+1}</span></div><div className="product-meta">{product.reference&&<small>REF. {product.reference}</small>}<h3>{product.name}</h3><strong>{new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(Number(product.price))}</strong></div></Link>)}</div>:<div className="empty-store"><h3>Esta colección aún no tiene bolsos publicados.</h3><p>Vuelve pronto para descubrir sus piezas.</p></div>}</section>
    <footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><Link href="/colecciones">Volver al calendario</Link></footer></main>;
}
