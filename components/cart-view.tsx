"use client";
import Link from "next/link";
import { useEffect,useMemo,useState } from "react";
import { createClient } from "@/lib/supabase/client";
type Item={id:string;productId?:string;name:string;slug:string;price:number;image:string;variantName?:string;quantity:number;reference?:string};
type CatalogVariant={id:string;color_name:string;color_hex:string|null;stock:number};
type CatalogProduct={id:string;name:string;slug:string;reference:string|null;price:number;image:string;variants:CatalogVariant[]};
type DraftLine={key:string;productId:string;name:string;reference:string;slug:string;colorName:string;quantity:number;price:number;image:string};
type Modal="buy"|"collaborator"|"info"|null;
export default function CartView({whatsapp,catalog=[],purchasing=false}:{whatsapp:string;catalog:CatalogProduct[];purchasing?:boolean}){
 const [items,setItems]=useState<Item[]>([]);const [ready,setReady]=useState(false);const [modal,setModal]=useState<Modal>(null);
 const [productId,setProductId]=useState(catalog[0]?.id||"");const [variantId,setVariantId]=useState("");const [quantity,setQuantity]=useState("1");const [draft,setDraft]=useState<DraftLine[]>([]);const [draftError,setDraftError]=useState("");
 useEffect(()=>{const load=()=>{try{const parsed=JSON.parse(localStorage.getItem("solvibel-cart")||"[]");setItems(Array.isArray(parsed)?parsed:[]);}catch{setItems([]);}setReady(true);};load();window.addEventListener("storage",load);window.addEventListener("solvibel-cart-updated",load);return()=>{window.removeEventListener("storage",load);window.removeEventListener("solvibel-cart-updated",load);};},[]);
 const total=useMemo(()=>items.reduce((sum,item)=>sum+Number(item.price)*item.quantity,0),[items]);
 const selectedProduct=catalog.find(p=>p.id===productId)||catalog[0];
 const availableVariants=selectedProduct?.variants||[];
 const selectedVariant=availableVariants.find(v=>v.id===variantId);
 const money=(n:number)=>new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n);
 function save(next:Item[]){setItems(next);localStorage.setItem("solvibel-cart",JSON.stringify(next));}
 function sendWhatsApp(message:string){if(!whatsapp)return;const digits=whatsapp.replace(/[^0-9]/g,"");const phone=digits.startsWith("57")?digits:"57"+digits;window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");setModal(null);}
 function buyMessage(){const lines=items.map(item=>"- "+item.name+(item.variantName?" · Color: "+item.variantName:"")+" x"+item.quantity);return "Hola, quiero hacer un pedido en SOLVIBEL:\n"+lines.join("\n")+"\nPor favor confirmen disponibilidad, valor y cobertura.";}
 async function requestMerchandise(){if(!items.length)return;const db=createClient();const {data:{user}}=await db.auth.getUser();if(!user){setDraftError("Tu sesión expiró. Inicia sesión nuevamente.");return;}const requestItems=items.map(item=>{const product=catalog.find(p=>p.id===(item.productId||item.id.split("::")[0]));const variant=product?.variants.find(v=>v.color_name===item.variantName);return {product_id:product?.id??null,variant_id:variant?.id??null,product_name:item.name,product_reference:product?.reference??item.reference??null,color_name:item.variantName||"Color por confirmar",quantity:item.quantity,image_url:item.image||null};});const {data:request,error}=await db.from("purchase_requests").insert({user_id:user.id}).select("id").single();if(error||!request){setDraftError("No se pudo registrar la solicitud. Verifica la configuración del área de compras.");return;}const {error:itemError}=await db.from("purchase_request_items").insert(requestItems.map(x=>({...x,request_id:request.id})));if(itemError){setDraftError("La solicitud se creó, pero hubo un problema guardando sus referencias.");return;}const lines=requestItems.map(x=>"- "+x.product_name+" | Ref. "+(x.product_reference||"—")+" | "+x.color_name+" | Cantidad: "+x.quantity);const msg="Hola, envío una solicitud de mercancía para SOLVIBEL.\n\n"+lines.join("\n")+"\n\nTotal de unidades: "+items.reduce((n,x)=>n+x.quantity,0)+"\nSolicitud: "+request.id;sendWhatsApp(msg);save([]);}
 function addDraftLine(){if(!selectedProduct){setDraftError("No hay referencias disponibles en este momento.");return;}if(availableVariants.length>0&&!selectedVariant){setDraftError("Selecciona el color que necesitas.");return;}const qty=Math.max(1,Math.floor(Number(quantity)||1));const colorName=selectedVariant?.color_name||"Color por confirmar";const key=selectedProduct.id+"::"+(selectedVariant?.id||"consultar");setDraft(current=>{const existing=current.find(x=>x.key===key);return existing?current.map(x=>x.key===key?{...x,quantity:x.quantity+qty}:x):[...current,{key,productId:selectedProduct.id,name:selectedProduct.name,reference:selectedProduct.reference||"Sin referencia",slug:selectedProduct.slug,colorName,quantity:qty,price:selectedProduct.price,image:selectedProduct.image}];});setDraftError("");setQuantity("1");}
 function consolidate(){if(draft.length===0){setDraftError("Añade al menos una referencia para consolidar el pedido.");return;}const lines=draft.map((line,index)=>(index+1)+". "+line.name+" | Referencia: "+line.reference+" | Color: "+line.colorName+" | Cantidad: "+line.quantity);const message="Hola, soy colaborador/a de SOLVIBEL y quiero consolidar este pedido de referencias:\n\n"+lines.join("\n")+"\n\nTotal de unidades: "+draft.reduce((sum,x)=>sum+x.quantity,0)+"\nPor favor confirmen disponibilidad, valor y cobertura antes del despacho.";sendWhatsApp(message);}
 const modalText=modal==="buy"?"Este botón te lleva a WhatsApp con el resumen de los bolsos que tienes en tu bolsa para hacer tu pedido.":modal==="info"?"En SOLVIBEL primero revisamos la disponibilidad real de cada referencia y color. Después confirmamos el valor, la cobertura de envío y los detalles del pedido por WhatsApp. Tu pedido solo queda confirmado cuando recibes nuestra respuesta.":"Herramienta exclusiva para colaboradores: selecciona las referencias, los colores y las cantidades que necesitas. Al consolidar, enviaremos el listado ordenado a SOLVIBEL por WhatsApp.";
 return <section className="cart-layout"><div className="cart-items">
  <div className="section-head cart-heading"><span className="eyebrow">Tu selección</span><h2>Tu bolsa.</h2><p>Revisa tus favoritos antes de consultar tu pedido.</p></div>
  {!ready?<p>Cargando tu bolsa…</p>:items.length===0?<div className="empty-store"><h3>Tu bolsa está esperando.</h3><p>Aún no has añadido ningún bolso. Explora la colección y guarda aquí tus favoritos.</p><Link className="cta" href="/#coleccion">Explorar colección ↗</Link></div>:items.map(item=><article className="cart-item" key={item.id}>
   <Link className="cart-thumb" href={"/product/"+item.slug}>{item.image?<img src={item.image} alt={item.name}/>:<span>S.</span>}</Link>
   <div className="cart-item-info"><Link href={"/product/"+item.slug}><h3>{item.name}</h3></Link>{!purchasing&&<strong>{money(item.price)}</strong>}{item.variantName&&<small className="cart-item-color">Color: {item.variantName}</small>}<div className="cart-quantity">
    <button aria-label="Restar unidad" onClick={()=>save(item.quantity<=1?items.filter(x=>x.id!==item.id):items.map(x=>x.id===item.id?{...x,quantity:x.quantity-1}:x))}>−</button><span>{item.quantity}</span><button aria-label="Añadir unidad" onClick={()=>save(items.map(x=>x.id===item.id?{...x,quantity:x.quantity+1}:x))}>+</button><button className="cart-remove" onClick={()=>save(items.filter(x=>x.id!==item.id))}>Eliminar</button>
   </div></div>{!purchasing&&<b className="cart-line-total">{money(item.price*item.quantity)}</b>}
  </article>)}
 </div>
 <aside className="cart-summary cart-actions-panel"><span className="eyebrow">SOLVIBEL · Atención y pedidos</span><h2>¿Qué deseas hacer?</h2><div className="cart-total-row"><span>Artículos en tu bolsa ({items.reduce((n,x)=>n+x.quantity,0)})</span>{!purchasing&&<strong>{money(total)}</strong>}</div>
  <div className="cart-action-stack">
   {purchasing?<button className="cart-choice cart-choice-primary" data-tip="Envía como solicitud los bolsos que ya tienes en tu bolsa, sin volver a seleccionarlos." onClick={()=>void requestMerchandise()} disabled={!items.length||!whatsapp}><span className="cart-choice-number">01</span><span><b>Solicitar mercancía</b><small>Usar los bolsos de tu bolsa</small></span><i>↗</i></button>:<><button className="cart-choice cart-choice-primary" data-tip="Continúa por WhatsApp con los bolsos que tienes en tu bolsa." onClick={()=>setModal("buy")} disabled={!items.length||!whatsapp}><span className="cart-choice-number">01</span><span><b>Hacer pedido</b><small>Pedido personal · WhatsApp</small></span><i>↗</i></button><button className="cart-choice" data-tip="Conoce cómo confirmamos las referencias, los colores y la disponibilidad antes de tu compra." onClick={()=>setModal("info")}><span className="cart-choice-number">02</span><span><b>Conocer más información</b><small>Proceso y disponibilidad</small></span><i>ⓘ</i></button></>}
  </div>
  {draftError&&<p className="form-error">{draftError}</p>}
  <p className="cart-summary-note">La disponibilidad, el valor final y la cobertura se confirman personalmente antes de despachar.</p>
  <Link className="text-link" href="/#coleccion">Seguir explorando</Link>
 </aside>
 {modal&&!purchasing&&<div className="cart-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(null);}}>
  <section className={"cart-modal"+(modal==="collaborator"?" collaborator-modal":"")} role="dialog" aria-modal="true" aria-labelledby="cart-modal-title">
   <button className="cart-modal-close" onClick={()=>setModal(null)} aria-label="Cerrar">×</button>
   <span className="eyebrow">{modal==="collaborator"?"SOLVIBEL · COLABORADORES":modal==="buy"?"SOLVIBEL · COMPRA PERSONAL":"SOLVIBEL · INFORMACIÓN"}</span>
   <h2 id="cart-modal-title">{modal==="buy"?"Continuar tu compra":modal==="collaborator"?"Consolidar un pedido":"¿Cómo funciona la compra?"}</h2>
   {modal!=="collaborator"?<><p>{modalText}</p><div className="cart-modal-actions"><button className="cart-modal-confirm" onClick={()=>modal==="buy"?sendWhatsApp(buyMessage()):setModal(null)}>Aceptar</button><button className="cart-modal-cancel" onClick={()=>setModal(null)}>Cancelar</button></div></>:<>
    <p className="collaborator-intro">Solo para colaboradores. Agrega todas las referencias que necesitas, indicando el color y la cantidad de cada una.</p>
    <div className="collaborator-fields">
     <label>Referencia / producto<select value={selectedProduct?.id||""} onChange={e=>{setProductId(e.target.value);setVariantId("");setDraftError("");}}><option value="">Selecciona un producto</option>{catalog.map(p=><option key={p.id} value={p.id}>{p.reference?p.reference+" · ":""}{p.name}</option>)}</select></label>
     <label>Color<select value={variantId} onChange={e=>setVariantId(e.target.value)}><option value="">{availableVariants.length?"Selecciona un color":"Sin colores cargados"}</option>{availableVariants.map(v=><option key={v.id} value={v.id}>{v.color_name} · {v.stock} disponibles</option>)}</select></label>
     <label>Cantidad<input type="number" min="1" step="1" value={quantity} onChange={e=>setQuantity(e.target.value)}/></label>
     <button className="collaborator-add" onClick={addDraftLine}>Añadir referencia +</button>
    </div>
    {draft.length>0&&<div className="collaborator-list"><div className="collaborator-list-head"><b>Tu pedido en preparación</b><span>{draft.reduce((sum,x)=>sum+x.quantity,0)} unidades</span></div>{draft.map((line,index)=><article key={line.key} className="collaborator-line">{line.image?<img className="collaborator-line-image" src={line.image} alt={line.name}/>:<span className="collaborator-line-placeholder">S.</span>}<div><small>{line.reference}</small><b>{index+1}. {line.name}</b><span>Color: {line.colorName} · Cantidad: {line.quantity}</span></div><button onClick={()=>setDraft(current=>current.filter(x=>x.key!==line.key))} aria-label={"Eliminar "+line.name}>×</button></article>)}</div>}
    {draftError&&<p className="form-error">{draftError}</p>}
    <div className="cart-modal-actions collaborator-actions"><button className="cart-modal-confirm" onClick={consolidate}>Consolidar tu pedido ↗</button><button className="cart-modal-cancel" onClick={()=>setModal(null)}>Cancelar</button></div>
   </>}
  </section>
 </div>}
 </section>;
}
