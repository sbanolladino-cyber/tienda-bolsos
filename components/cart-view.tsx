"use client";
import Link from "next/link";
import { useEffect,useMemo,useState } from "react";
type Item={id:string;productId?:string;name:string;slug:string;price:number;image:string;variantName?:string;quantity:number};
export default function CartView({whatsapp}:{whatsapp:string}){
 const [items,setItems]=useState<Item[]>([]);const [ready,setReady]=useState(false);
 useEffect(()=>{
  const load=()=>{try{const parsed=JSON.parse(localStorage.getItem("solvibel-cart")||"[]");setItems(Array.isArray(parsed)?parsed:[]);}catch{setItems([]);}setReady(true);};
  load();window.addEventListener("storage",load);window.addEventListener("solvibel-cart-updated",load);
  return ()=>{window.removeEventListener("storage",load);window.removeEventListener("solvibel-cart-updated",load);};
 },[]);
 const total=useMemo(()=>items.reduce((sum,item)=>sum+Number(item.price)*item.quantity,0),[items]);
 const money=(n:number)=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n);
 function save(next:Item[]){setItems(next);localStorage.setItem("solvibel-cart",JSON.stringify(next));}
 function checkout(){
  if(!whatsapp)return;
  const lines=items.map(item=>"- "+item.name+(item.variantName?" · Color: "+item.variantName:"")+" x"+item.quantity+" — "+money(item.price*item.quantity));
  const message="Hola, quiero consultar disponibilidad y realizar este pedido en SOLVIBEL:\n"+lines.join("\n")+"\nTotal de productos: "+money(total)+"\nPor favor confirmen cobertura y disponibilidad.";
  const digits=whatsapp.replace(/[^0-9]/g,"");
  const phone=digits.startsWith("57")?digits:"57"+digits;
  window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
 }
 return <section className="cart-layout"><div className="cart-items">
  <div className="section-head cart-heading"><span className="eyebrow">Tu selección</span><h2>Tu bolsa.</h2><p>Revisa tus favoritos antes de consultar tu pedido.</p></div>
  {!ready?<p>Cargando tu bolsa…</p>:items.length===0?<div className="empty-store"><h3>Tu bolsa está esperando.</h3><p>Aún no has añadido ningún bolso. Explora la colección y guarda aquí tus favoritos.</p><Link className="cta" href="/#coleccion">Explorar colección ↗</Link></div>:items.map(item=><article className="cart-item" key={item.id}>
   <Link className="cart-thumb" href={"/product/"+item.slug}>{item.image?<img src={item.image} alt={item.name}/>:<span>S.</span>}</Link>
   <div className="cart-item-info"><Link href={"/product/"+item.slug}><h3>{item.name}</h3></Link><strong>{money(item.price)}</strong>{item.variantName&&<small className="cart-item-color">Color: {item.variantName}</small>}<div className="cart-quantity">
    <button aria-label="Restar unidad" onClick={()=>save(item.quantity<=1?items.filter(x=>x.id!==item.id):items.map(x=>x.id===item.id?{...x,quantity:x.quantity-1}:x))}>−</button><span>{item.quantity}</span><button aria-label="Añadir unidad" onClick={()=>save(items.map(x=>x.id===item.id?{...x,quantity:x.quantity+1}:x))}>+</button><button className="cart-remove" onClick={()=>save(items.filter(x=>x.id!==item.id))}>Eliminar</button>
   </div></div><b className="cart-line-total">{money(item.price*item.quantity)}</b>
  </article>)}
 </div>
 {items.length>0&&<aside className="cart-summary"><span className="eyebrow">Resumen</span><h2>Tu pedido</h2><div><span>Productos ({items.reduce((n,x)=>n+x.quantity,0)})</span><strong>{money(total)}</strong></div><p>El envío y la disponibilidad se confirman personalmente según tu destino. Tu pedido no queda confirmado hasta recibir nuestra respuesta.</p><button className="cta" disabled={!whatsapp} onClick={checkout}>{whatsapp?"Continuar por WhatsApp ↗":"Contacto de WhatsApp pendiente"}</button><Link className="text-link" href="/#coleccion">Seguir explorando</Link></aside>}
 </section>;
}