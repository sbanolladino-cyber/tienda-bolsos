import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import CartView from "@/components/cart-view";
import SiteHeader from "@/components/site-header";
import { cookies } from "next/headers";
export const metadata={title:"Tu bolsa | SOLVIBEL",description:"Revisa los bolsos que seleccionaste en SOLVIBEL."};
export default async function CartPage(){
 let whatsapp="+573216522200";
 let purchasing=false;\n let preview=false;
 let catalog:{id:string;name:string;slug:string;reference:string|null;price:number;image:string;variants:{id:string;color_name:string;color_hex:string|null;stock:number}[]}[]=[];
 if(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY){
  try{
   const supabase=await createClient();
   const {data:{user}}=await supabase.auth.getUser();
   if(user){const {data:profile}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();const cookieStore=await cookies();preview=profile?.role==="admin"&&cookieStore.get("solvibel_buyer_preview")?.value==="1";purchasing=profile?.role==="purchasing"||preview;}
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
 return <main className="site"><div className="topbar">SOLVIBEL · Tu selección, a un paso</div><SiteHeader /><div className="breadcrumbs"><Link href="/">Inicio</Link> / Tu bolsa</div><CartView whatsapp={whatsapp} catalog={catalog} purchasing={purchasing} preview={preview}/><footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/">Volver al inicio</Link></footer></main>;
}
