"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

type Variant = { id:string; color:string; hex:string|null; stock:number };
type Product = { id:string; name:string; reference:string|null; slug:string; image:string|null; variants:Variant[] };
type Selection = { productId:string; variantId:string; quantity:number };

export default function PurchasePreview({products,loadError}:{products:Product[];loadError:string|null}) {
 const [selections,setSelections]=useState<Selection[]>([]);
 const [activeColors,setActiveColors]=useState<Record<string,string>>({});
 const [search,setSearch]=useState("");
 const [showSummary,setShowSummary]=useState(false);
 const [notice,setNotice]=useState("");
 const visible=useMemo(()=>products.filter(p=>(p.name+" "+(p.reference??"")).toLowerCase().includes(search.toLowerCase())),[products,search]);
 const units=selections.reduce((sum,item)=>sum+item.quantity,0);
 const selectedProducts=selections.map(item=>{const product=products.find(p=>p.id===item.productId)!;const variant=product?.variants.find(v=>v.id===item.variantId)!;return {...item,product,variant};}).filter(item=>item.product&&item.variant);
 function quantityFor(pid:string,vid:string){return selections.find(s=>s.productId===pid&&s.variantId===vid)?.quantity??0;}
 function changeQuantity(product:Product,variant:Variant,quantity:number){
  setNotice("");
  setSelections(current=>{const found=current.find(s=>s.productId===product.id&&s.variantId===variant.id);if(quantity<=0)return current.filter(s=>!(s.productId===product.id&&s.variantId===variant.id));if(found)return current.map(s=>s===found?{...s,quantity}:s);return [...current,{productId:product.id,variantId:variant.id,quantity}];});
 }
 return <main style={{minHeight:"100vh",background:"#faf8f7",color:"#292124",paddingBottom:60}}>
  <div style={{position:"sticky",top:0,zIndex:20,background:"#3b1727",color:"white",padding:"12px 5vw",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",boxShadow:"0 4px 18px #24101822"}}>
   <div><strong style={{letterSpacing:".16em",fontSize:13}}>SOLVIBEL</strong><div style={{fontSize:11,opacity:.8}}>VISTA PREVIA · SOLO ADMINISTRADOR</div></div>
   <div style={{display:"flex",alignItems:"center",gap:14}}><span style={{fontSize:13}}>{units} unidades en selección</span><Link href="/admin" style={{color:"white",fontSize:13,textDecoration:"underline"}}>Volver al panel</Link></div>
  </div>
  <div style={{maxWidth:1180,margin:"0 auto",padding:"38px 22px"}}>
   <div style={{background:"#f1e7eb",border:"1px solid #e3cbd5",borderRadius:16,padding:"16px 19px",marginBottom:28,display:"flex",gap:12,alignItems:"flex-start"}}><span style={{fontSize:21}}>◉</span><div><strong style={{display:"block",fontSize:14}}>Estás en modo de prueba</strong><span style={{fontSize:13,color:"#674b57"}}>Esta es la experiencia de selección de tu tía. Puedes probar colores y cantidades, pero no se guarda ningún pedido, no se modifica el inventario y no se envía nada por WhatsApp.</span></div></div>
   <div style={{display:"flex",justifyContent:"space-between",gap:20,alignItems:"end",flexWrap:"wrap",marginBottom:24}}>
    <div><div style={{fontSize:11,letterSpacing:".2em",color:"#946c7c",fontWeight:700}}>ÁREA DE COMPRAS</div><h1 style={{fontFamily:"Georgia,serif",fontWeight:400,fontSize:"clamp(32px,5vw,48px)",margin:"8px 0"}}>Prepara tu selección.</h1><p style={{color:"#76666d",margin:0}}>Elige las referencias, los colores y las cantidades que necesitas.</p></div>
    <label style={{display:"block",minWidth:240,fontSize:12,color:"#76666d"}}>Buscar bolso o referencia<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ej. SB001, bolso..." style={{display:"block",width:"100%",marginTop:7,padding:"12px 14px",border:"1px solid #dfd5d8",borderRadius:10,background:"white",fontSize:14,outlineColor:"#8d536b"}}/></label>
   </div>
   {loadError&&<p style={{background:"#fff1f0",padding:14,borderRadius:10,color:"#a33"}}>No se pudo cargar parte del catálogo. Revisa la conexión de datos desde el panel.</p>}
   {products.length===0?<div style={{padding:40,textAlign:"center",background:"white",borderRadius:18}}>Todavía no hay bolsos publicados para mostrar.</div>:visible.length===0?<p>No encontramos productos con esa búsqueda.</p>:
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,290px),1fr))",gap:20}}>
    {visible.map(product=>{
     const activeId=activeColors[product.id]??product.variants.find(v=>v.stock>0)?.id??product.variants[0]?.id??"";
     const active=product.variants.find(v=>v.id===activeId);
     const productUnits=selections.filter(s=>s.productId===product.id).reduce((sum,s)=>sum+s.quantity,0);
     return <article key={product.id} style={{background:"white",border:"1px solid #eee5e8",borderRadius:18,overflow:"hidden",boxShadow:"0 8px 24px #39212a0a"}}>
      <div style={{height:230,background:"#f4eff0",display:"grid",placeItems:"center",position:"relative"}}>{product.image?<img src={product.image} alt={product.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{color:"#a58b96",letterSpacing:".2em"}}>SOLVIBEL</span>}{productUnits>0&&<span style={{position:"absolute",top:12,right:12,background:"#3b1727",color:"white",borderRadius:30,padding:"6px 11px",fontSize:11}}>{productUnits} seleccionados</span>}</div>
      <div style={{padding:18}}><div style={{fontSize:10,letterSpacing:".15em",color:"#a17d8c"}}>{product.reference?"REF. "+product.reference:"REFERENCIA POR ASIGNAR"}</div><h2 style={{fontFamily:"Georgia,serif",fontWeight:400,fontSize:22,margin:"7px 0 16px"}}>{product.name}</h2>
       {product.variants.length===0?<p style={{fontSize:13,color:"#8b747e"}}>Este producto aún no tiene colores configurados.</p>:<>
        <div style={{fontSize:12,fontWeight:650,marginBottom:9}}>Selecciona un color</div>
        <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:10}}>{product.variants.map(v=><button key={v.id} type="button" title={v.color} aria-label={v.color} onClick={()=>setActiveColors(current=>({...current,[product.id]:v.id}))} style={{width:31,height:31,borderRadius:"50%",border:activeId===v.id?"3px solid #6e344d":"1px solid #cfc3c8",padding:3,background:"white",cursor:"pointer",outline:activeId===v.id?"2px solid #d8b9c6":"none",outlineOffset:2}}><span style={{display:"block",width:"100%",height:"100%",borderRadius:"50%",background:v.hex||"#b8a4ad"}}/></button>)}</div>
        {active&&<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,background:"#faf7f8",padding:12,borderRadius:10}}><div><strong style={{display:"block",fontSize:13}}>{active.color}</strong><span style={{fontSize:11,color:"#8a747d"}}>{active.stock>0?active.stock+" disponibles":"Agotado"}</span></div><div style={{display:"flex",alignItems:"center",gap:9}}><button type="button" disabled={!active.stock||quantityFor(product.id,active.id)===0} onClick={()=>changeQuantity(product,active,quantityFor(product.id,active.id)-1)} style={stepStyle}>−</button><strong style={{minWidth:18,textAlign:"center"}}>{quantityFor(product.id,active.id)}</strong><button type="button" disabled={!active.stock||quantityFor(product.id,active.id)>=active.stock} onClick={()=>changeQuantity(product,active,quantityFor(product.id,active.id)+1)} style={stepStyle}>+</button></div></div>}
       </>}
      </div>
     </article>;
    })}
   </div>}
   <section style={{marginTop:34,background:"white",border:"1px solid #eee5e8",borderRadius:18,padding:22}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}><div><div style={{fontSize:10,letterSpacing:".16em",color:"#a17d8c"}}>RESUMEN DE SELECCIÓN</div><h2 style={{fontFamily:"Georgia,serif",fontWeight:400,fontSize:27,margin:"6px 0"}}>Tu solicitud</h2><p style={{margin:0,color:"#806e76",fontSize:13}}>{selectedProducts.length} combinaciones de referencia y color · {units} unidades</p></div><button type="button" onClick={()=>setShowSummary(v=>!v)} style={{...primaryStyle,opacity:units?1:.5}} disabled={!units}>{showSummary?"Ocultar resumen":"Revisar selección"}</button></div>
    {showSummary&&<div style={{marginTop:20,overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}><thead><tr>{["Referencia","Bolso","Color","Cantidad",""].map(label=><th key={label} style={{textAlign:"left",padding:"11px 8px",borderBottom:"1px solid #eadfe3",color:"#8b6c79",fontSize:11}}>{label}</th>)}</tr></thead><tbody>{selectedProducts.map(item=><tr key={item.variantId}><td style={cellStyle}>{item.product.reference||"—"}</td><td style={cellStyle}>{item.product.name}</td><td style={cellStyle}>{item.variant.color}</td><td style={cellStyle}>{item.quantity}</td><td style={cellStyle}><button type="button" onClick={()=>changeQuantity(item.product,item.variant,0)} style={{border:0,background:"none",color:"#9c536b",cursor:"pointer"}}>Quitar</button></td></tr>)}</tbody></table><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",marginTop:18}}><strong>{units} unidades en total</strong><button type="button" onClick={()=>setNotice("La vista previa está aislada: la generación y el envío real de solicitudes se habilitarán en la siguiente etapa.")} style={primaryStyle}>Probar envío de solicitud</button></div>{notice&&<p role="status" style={{fontSize:13,color:"#674b57",background:"#f6edf1",padding:12,borderRadius:9}}>{notice}</p>}</div>}
   </section>
   <p style={{textAlign:"center",fontSize:11,color:"#a18f96",marginTop:26}}>SOLVIBEL · Vista previa privada para administración</p>
  </div>
 </main>;
}
const stepStyle:React.CSSProperties={width:30,height:30,borderRadius:9,border:"1px solid #dfd2d8",background:"white",fontSize:18,cursor:"pointer",color:"#54263b"};
const primaryStyle:React.CSSProperties={border:0,borderRadius:10,background:"#481d31",color:"white",padding:"12px 18px",fontSize:13,cursor:"pointer"};
const cellStyle:React.CSSProperties={padding:"12px 8px",borderBottom:"1px solid #f0e8eb",verticalAlign:"top"};
