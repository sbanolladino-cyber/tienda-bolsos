import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import CartView from "@/components/cart-view";
export const metadata={title:"Tu bolsa | SOLVIBEL",description:"Revisa los bolsos que seleccionaste en SOLVIBEL."};
export default async function CartPage(){
 let whatsapp="+573216522200";
 let catalog:{id:string;name:string;slug:string;reference:string|null;price:number;image:string;variants:{id:string;color_name:string;color_hex:string|null;stock:number}[]}[]=[];
 if(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY){
  try{
   const supabase=await createClient();
   const [{data:settings},{data:products}]=await Promise.all([
    supabase.from("store_settings").select("whatsapp_number").eq("id",1).maybeSingle(),
    supabase.from("products").select("id,name,slug,reference,price").eq("published",true).order("name")
   ]);
   whatsapp=settings?.whatsapp_number?.trim()||"+573216522200";
   const ids=(products??[]).map(p=>p.id);
   const [{data:images},{data:variants}] = await Promise.all([ids.length ? supabase.from("product_images").select("product_id,image_url,sort_order").in("product_id",ids).order("sort_order",{ascending:true}) : Promise.resolve({data:[]}), ids.length ? supabase.from("product_variants").select("id,product_id,color_name,color_hex,stock").eq("active",true).gt("stock",0).in("product_id",ids) : Promise.resolve({data:[]})]);
   catalog=(products??[]).map(p=>({...p,price:Number(p.price),image:(images??[]).find(img=>img.product_id===p.id)?.image_url||"",variants:(variants??[]).filter(v=>v.product_id===p.id)}));
  }catch{}
 }
 return <main className="site"><div className="topbar">SOLVIBEL · Tu selección, a un paso</div><header className="header"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><nav className="nav"><Link href="/">Inicio</Link><Link href="/#categorias">Categorías</Link><Link href="/colecciones">Calendario</Link><Link href="/nosotros">Nosotros</Link></nav><div className="actions"><Link className="bag-link" href="/carrito" aria-label="Abrir bolsa de compras"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg><span>Bolsa</span></Link></div></header><div className="breadcrumbs"><Link href="/">Inicio</Link> / Tu bolsa</div><CartView whatsapp={whatsapp} catalog={catalog}/><footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/">Volver al inicio</Link></footer></main>;
}
