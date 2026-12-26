import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SiteHeader from "@/components/site-header";
import FaqSection from "@/components/faq-section";

type Product = {id:string;name:string;slug:string;reference:string|null;price:number;compare_at_price:number|null;product_images:{image_url:string;alt_text:string|null}[]};
type Media = {slot:string;image_url:string};
const fallback = {
 hero:"https://images.unsplash.com/photo-1596552639068-99bd471b579c?auto=format&fit=crop&w=1800&q=85",
 category_women:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=900&q=80",
 category_men:"https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=900&q=80",
 category_kids:"https://images.unsplash.com/photo-1596552639068-99bd471b579c?auto=format&fit=crop&w=900&q=80",
 editorial:"https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=1400&q=85",
};
export default async function Home() {
 let products:Product[]=[]; let media:Record<string,string>={};
 if(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY){
  try { const supabase=await createClient();
   const [{data:productData},{data:mediaData}]=await Promise.all([
    supabase.from("products").select("id,name,slug,reference,price,compare_at_price,product_images(image_url,alt_text)").eq("published",true).order("featured",{ascending:false}).order("created_at",{ascending:false}).limit(8),
    supabase.from("homepage_media").select("slot,image_url")
   ]);
   products=(productData??[]) as Product[];
   media=Object.fromEntries(((mediaData??[]) as Media[]).map(item=>[item.slot,item.image_url]));
  } catch {}
 }
 const photos={...fallback,...media};
 return <main className="site">
  <div className="topbar"><span className="topbar-pulse"/> SOLVIBEL · Una selección especial de bolsos y accesorios · Envíos a Colombia</div>
  <SiteHeader />
  <section className="hero hero-enhanced"><div className="hero-copy"><span className="eyebrow hero-eyebrow">SOLVIBEL · Selección multimarca</span><h1>Encuentra ese bolso <em>que habla de ti.</em></h1><p>Una selección multimarca de bolsos y accesorios para acompañar tus días, tus planes y tu manera de expresarte.</p><div className="hero-actions"><a className="cta" href="#coleccion">Explorar colección <span>↗</span></a><Link className="hero-secondary" href="/nosotros">Conoce SOLVIBEL</Link></div><div className="hero-proof"><span>✳</span> Piezas seleccionadas · Estilo para cada momento</div></div><div className="hero-art hero-art-dynamic" style={{backgroundImage:"url('"+photos.hero+"')"}}><span className="photo-credit">SOLVIBEL · BAGS & ACCESSORIES</span><div className="hero-floating-note">Elegancia<br/><i>en cada detalle.</i></div><div className="hero-stamp"><img className="hero-stamp-logo" src="/solvibel-logo.webp" alt="SOLVIBEL"/></div><span className="hero-index">01 / 03</span></div></section>
  <div className="marquee" aria-label="SOLVIBEL, estilo que te acompaña"><div className="marquee-track"><span>ESTILO QUE PERMANECE</span><b>✳</b><span>DETALLES QUE HABLAN DE TI</span><b>✳</b><span>UNA SELECCIÓN ESPECIAL</span><b>✳</b><span>ESTILO QUE PERMANECE</span><b>✳</b><span>DETALLES QUE HABLAN DE TI</span><b>✳</b></div></div>
  <section className="home-about-invitation" aria-labelledby="home-about-title">
   <div className="home-about-ornament" aria-hidden="true">✳</div>
   <div className="home-about-content">
    <span className="eyebrow">Una invitación antes de comenzar</span>
    <h2 id="home-about-title">Antes de elegir, queremos contarte <em>algo importante.</em></h2>
    <p>En SOLVIBEL queremos que tengas una experiencia clara y transparente. Antes de explorar nuestra colección o realizar una compra, te invitamos a conocer nuestro apartado Nosotros: allí te contamos quiénes somos, cómo funciona esta plataforma y cuál es nuestro papel en la comercialización de los bolsos.</p>
    <Link className="home-about-link" href="/nosotros">Conoce más sobre nosotros <span aria-hidden="true">↗</span></Link>
   </div>
   <span className="home-about-index" aria-hidden="true">SOLVIBEL · 01</span>
  </section>
  <style>{`
   .home-about-invitation{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:76px minmax(0,760px) 1fr;align-items:center;gap:28px;padding:48px clamp(24px,8vw,120px);background:#f3eee8;border-top:1px solid #e9e1d9;border-bottom:1px solid #e9e1d9}
   .home-about-ornament{display:grid;place-items:center;width:58px;height:58px;border:1px solid #d8c2a5;border-radius:50%;color:#8d5362;font-size:27px;animation:home-about-turn 24s linear infinite}
   .home-about-content .eyebrow{color:#9a6b72}
   .home-about-content h2{max-width:720px;margin:10px 0 12px;color:#3b0d1d;font:600 clamp(30px,3.7vw,46px)/1.03 'Cormorant Garamond',serif}
   .home-about-content h2 em{color:#8d5362;font-weight:500}
   .home-about-content p{max-width:740px;margin:0;color:#766d6b;font-size:12px;line-height:1.85}
   .home-about-link{display:inline-flex;align-items:center;gap:18px;margin-top:19px;padding-bottom:7px;border-bottom:1px solid #d8c2a5;color:#641b32;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;transition:gap .25s,color .25s}
   .home-about-link:hover{gap:25px;color:#3b0d1d}
   .home-about-link span{font-size:15px}
   .home-about-index{justify-self:end;align-self:end;color:#a58c87;font-size:8px;letter-spacing:.18em;white-space:nowrap}
   @keyframes home-about-turn{to{transform:rotate(360deg)}}
   @media(max-width:760px){.home-about-invitation{grid-template-columns:42px minmax(0,1fr);gap:15px;padding:34px 20px}.home-about-ornament{width:40px;height:40px;font-size:20px}.home-about-content h2{font-size:34px}.home-about-content p{font-size:11px}.home-about-index{grid-column:2;justify-self:start;margin-top:4px}}
   @media(prefers-reduced-motion:reduce){.home-about-ornament{animation:none}.home-about-link{transition:none}}
   .home-faq{display:grid;grid-template-columns:minmax(250px,.78fr) minmax(0,1.22fr);gap:clamp(35px,7vw,105px);padding:90px clamp(24px,8vw,120px) 100px;background:#f7f3ee;border-top:1px solid #e9e1d9}
   .home-faq-intro{position:relative;align-self:start;overflow:hidden}
   .home-faq-intro .eyebrow{color:#9a6b72}
   .home-faq-intro h2{position:relative;z-index:1;margin:15px 0 17px;color:#3b0d1d;font:600 clamp(39px,4.8vw,60px)/.98 'Cormorant Garamond',serif;letter-spacing:-.025em}
   .home-faq-intro h2 em{color:#8d5362;font-weight:500}
   .home-faq-intro>p{position:relative;z-index:1;max-width:340px;color:#766d6b;font-size:12px;line-height:1.9}
   .home-faq-contact{position:relative;z-index:1;display:inline-block;margin-top:20px;padding-bottom:7px;border-bottom:1px solid #c9a9a5;color:#641b32;font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;transition:letter-spacing .25s}
   .home-faq-contact:hover{letter-spacing:.17em}
   .home-faq-watermark{position:absolute;right:5px;bottom:-95px;color:#8d53620b;font:italic 260px/.8 'Cormorant Garamond',serif;pointer-events:none}
   .home-faq-list{border-top:1px solid #dfd5ce}
   .home-faq-item{border-bottom:1px solid #dfd5ce}
   .home-faq-item h3{margin:0}
   .home-faq-item button{width:100%;display:grid;grid-template-columns:36px minmax(0,1fr) 32px;align-items:center;gap:14px;padding:19px 3px;background:transparent;border:0;text-align:left;cursor:pointer;color:#3b0d1d}
   .home-faq-number{color:#a58c87;font-size:9px;letter-spacing:.1em}
   .home-faq-question{font:600 21px/1.2 'Cormorant Garamond',serif;transition:color .2s}
   .home-faq-item button:hover .home-faq-question,.home-faq-item.is-open .home-faq-question{color:#8d5362}
   .home-faq-toggle{display:grid;place-items:center;width:29px;height:29px;border:1px solid #d8c2a5;border-radius:50%;color:#8d5362;font:300 20px/1 Arial,sans-serif;transition:transform .25s,background .25s,color .25s}
   .home-faq-item.is-open .home-faq-toggle{background:#641b32;color:#fff;border-color:#641b32;transform:rotate(180deg)}
   .home-faq-answer{padding:0 48px 20px 50px;animation:home-faq-reveal .25s ease both}
   .home-faq-answer p{margin:0;color:#766d6b;font-size:12px;line-height:1.9}
   .home-faq-answer a{color:#641b32;text-decoration:underline;text-underline-offset:3px}
   @keyframes home-faq-reveal{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}
   @media(max-width:760px){.home-faq{grid-template-columns:1fr;gap:32px;padding:62px 22px 70px}.home-faq-intro h2{font-size:46px}.home-faq-watermark{font-size:190px;bottom:-65px}.home-faq-item button{grid-template-columns:27px minmax(0,1fr) 29px;gap:9px;padding:17px 0}.home-faq-question{font-size:19px}.home-faq-answer{padding:0 35px 18px 36px}}
   @media(prefers-reduced-motion:reduce){.home-faq *{animation:none!important;transition:none!important}}
  `}</style>
  <section className="section category-section" id="categorias"><div className="section-head"><span className="eyebrow">Encuentra tu favorito</span><h2>Un estilo para cada historia.</h2><p>Explora nuestra selección por categoría.</p></div><div className="categories categories-interactive"><a className="category category-1" href="/categoria/mujer" style={{backgroundImage:"url('"+photos.category_women+"')"}}><span>Mujer <i>↗</i><small>Descubre la selección</small></span></a><a className="category category-2" href="/categoria/hombre" style={{backgroundImage:"url('"+photos.category_men+"')"}}><span>Hombre <i>↗</i><small>Diseño y funcionalidad</small></span></a><a className="category category-3" href="/categoria/ninos" style={{backgroundImage:"url('"+photos.category_kids+"')"}}><span>Niños y niñas <i>↗</i><small>Pequeños grandes estilos</small></span></a></div></section>
  <section className="section products-section" id="coleccion"><div className="section-head"><span className="eyebrow">Selección SOLVIBEL</span><h2>Descubre la colección.</h2><p>Piezas elegidas para acompañar tu estilo.</p></div>{products.length===0?<div className="empty-store"><h3>Estamos preparando la colección.</h3><p>Muy pronto encontrarás aquí nuestros primeros bolsos y accesorios.</p></div>:<div className="product-grid">{products.map((product,index)=><Link className="product-card" href={`/product/${product.slug}`} key={product.id}><div className="product-photo">{product.product_images?.[0]?.image_url?<img src={product.product_images[0].image_url} alt={product.product_images[0].alt_text||product.name}/>:<div className="image-placeholder">SOLVIBEL</div>}<span className="product-number">0{index+1}</span><span className="quick-view">Descubrir ↗</span></div><div className="product-meta">{product.reference&&<small>REF. {product.reference}</small>}<h3>{product.name}</h3><strong>{new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(product.price)}</strong></div></Link>)}</div>}</section>
  <section className="editorial editorial-enhanced" id="nosotros"><div className="editorial-image" style={{backgroundImage:"url('"+photos.editorial+"')"}}><span className="editorial-side-label">THE SOLVIBEL EDIT</span></div><div className="editorial-copy"><span className="eyebrow">El detalle importa</span><h2>Estilo que permanece.</h2><p>Piezas seleccionadas para acompañarte más allá de una temporada. Descubre una forma personal de llevar tus esenciales.</p><Link className="text-link" href="/nosotros">Conoce nuestra historia ↗</Link><img className="editorial-mark-logo" src="/solvibel-logo.webp" alt="SOLVIBEL"/></div></section>
  <section className="destinations" id="destinos"><div className="destinations-copy"><span className="eyebrow">SOLVIBEL llega a más lugares</span><h2>Lugares donde<br/><em>hemos llegado.</em></h2><p>Cada pedido lleva un pedacito de SOLVIBEL a nuevos destinos. Estos son algunos de los lugares que forman parte de nuestra historia.</p><div className="destination-list"><a href="https://www.google.com/maps/search/?api=1&query=Medellin+Antioquia+Colombia" target="_blank" rel="noreferrer"><span>01</span><b>Medellín</b><small>Antioquia</small><i>↗</i></a><a href="https://www.google.com/maps/search/?api=1&query=Riosucio+Caldas+Colombia" target="_blank" rel="noreferrer"><span>02</span><b>Riosucio</b><small>Caldas</small><i>↗</i></a><a href="https://www.google.com/maps/search/?api=1&query=Bonafont+Riosucio+Caldas+Colombia" target="_blank" rel="noreferrer"><span>03</span><b>Bonafont</b><small>Riosucio, Caldas</small><i>↗</i></a></div></div><div className="map-panel"><div className="map-heading"><span>COLOMBIA · DESTINOS SOLVIBEL</span><small>Explora el mapa</small></div><iframe title="Mapa de destinos SOLVIBEL en Antioquia y Caldas" src="https://www.openstreetmap.org/export/embed.html?bbox=-76.15%2C5.05%2C-74.95%2C6.65&layer=mapnik&marker=6.2442%2C-75.5812" loading="lazy"/><div className="map-caption">Medellín · Riosucio · Bonafont <span>↗</span></div><small className="map-note">Mapa interactivo. Selecciona cada destino en la lista para abrir su ubicación.</small></div></section>
  <section className="note"><span className="eyebrow">El universo SOLVIBEL</span><p>Una tienda multimarca de bolsos y accesorios, con una selección cuidada y atención cercana.</p><a href="#coleccion">Encuentra tu próximo favorito ↗</a></section>
  <FaqSection />
  <footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/nosotros">Nosotros</Link><Link href="/contacto">Contacto</Link><Link href="/#preguntas-frecuentes">Preguntas frecuentes</Link><Link href="/envios-y-entregas">Envíos y entregas</Link><Link href="/cambios-y-devoluciones">Cambios y garantías</Link><Link href="/terminos-y-condiciones">Términos y condiciones</Link><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/admin/login">Acceso administrador</Link></footer>
 </main>;
}
