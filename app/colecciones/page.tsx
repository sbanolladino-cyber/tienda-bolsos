import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Collection = { id:string; name:string; slug:string; description:string|null; release_date:string; status:"new"|"past"; cover_image:string|null };
export default async function CollectionsPage() {
  let collections:Collection[]=[];
  if(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY){
    const supabase=await createClient();
    const {data}=await supabase.from("collections").select("id,name,slug,description,release_date,status,cover_image").eq("published",true).order("release_date",{ascending:false});
    collections=(data??[]) as Collection[];
  }
  return <main className="site"><div className="topbar">SOLVIBEL · Lanzamientos y ediciones</div>
    <header className="header"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><nav className="nav"><Link href="/">Inicio</Link><Link href="/#categorias">Categorías</Link><Link href="/colecciones">Colecciones</Link></nav><div className="actions"><Link className="bag-link" href="/carrito" aria-label="Abrir bolsa de compras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg><span>Bolsa</span></Link></div></header>
    <div className="breadcrumbs"><Link href="/">Inicio</Link> / Calendario de colecciones</div>
    <section className="section collection-calendar"><div className="section-head"><span className="eyebrow">El tiempo de SOLVIBEL</span><h2>Calendario de colecciones.</h2><p>Descubre cuándo llegó cada edición y vuelve a explorar las colecciones anteriores.</p></div>
      <div className="calendar-intro"><span>ARCHIVO DE LANZAMIENTOS</span><p>Cada colección tiene su momento. Selecciona una fecha o edición para descubrir los bolsos que la componen.</p></div>
      {collections.length ? <div className="collection-timeline">{collections.map((item)=><Link className="collection-event" href={`/colecciones/${item.slug}`} key={item.id}><div className="collection-date"><small>{new Date(item.release_date+"T12:00:00").toLocaleDateString("es-CO",{month:"short"}).replace(".","").toUpperCase()}</small><strong>{new Date(item.release_date+"T12:00:00").getDate().toString().padStart(2,"0")}</strong><span>{new Date(item.release_date+"T12:00:00").getFullYear()}</span></div><div className="collection-event-image">{item.cover_image?<img src={item.cover_image} alt={item.name}/>:<span>S.</span>}</div><div className="collection-event-copy"><span className="eyebrow">{item.status==="new"?"NUEVA COLECCIÓN":"COLECCIÓN ANTERIOR"}</span><h3>{item.name}</h3><p>{item.description||"Una edición especial de SOLVIBEL."}</p><b>Ver bolsos de esta colección ↗</b></div><span className="collection-event-arrow">↗</span></Link>)}</div>:<div className="empty-store"><h3>Próximamente, nuevas historias.</h3><p>El calendario aparecerá aquí cuando publiques tu primera colección desde el panel de administración.</p></div>}
    </section><footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/">Volver al inicio</Link></footer>
  </main>;
}
