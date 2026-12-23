"use client";
import { useState } from "react";
import AddToCart from "@/components/add-to-cart";
type ImageItem={id:string;image_url:string;alt_text:string|null};
type Variant={id:string;color_name:string;color_hex:string|null;stock:number;active:boolean};
type Product={id:string;name:string;slug:string;price:number;image:string};
const colorFallback:Record<string,string>={azul:"#2463a6","azul rey":"#174ea6",vinotinto:"#641b32",vino:"#641b32",verde:"#25834a",amarillo:"#f2c230",rojo:"#c83232",negro:"#171717",blanco:"#ffffff",beige:"#d8c2a5",arena:"#d8c2a5",cafe:"#70452d",marron:"#70452d",rosado:"#e98aa8",rosa:"#e98aa8",gris:"#929292",morado:"#7950a1",lila:"#b7a0d5"};
function swatch(v:Variant){if(v.color_hex)return v.color_hex;const key=v.color_name.toLowerCase().trim();return colorFallback[key]||"#b9aaa0";}
export default function ProductExperience({product,images,variants,reference,description,material,dimensions}:{product:Product;images:ImageItem[];variants:Variant[];reference:string|null;description:string|null;material:string|null;dimensions:string|null}){
 const [activeImage,setActiveImage]=useState(0);const [zoom,setZoom]=useState(false);const [selected,setSelected]=useState<Variant|null>(variants.find(v=>v.stock>0)??null);
 const current=images[activeImage];
 return <section className="product-experience">
  <div className="detail-gallery-interactive">
   <div className={"detail-main-image"+(zoom?" is-zoomed":"")} onClick={()=>setZoom(v=>!v)} role="button" tabIndex={0} aria-label="Ampliar o reducir imagen del producto" onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setZoom(v=>!v);}}}>
    {current?<img src={current.image_url} alt={current.alt_text||product.name}/>:<div className="image-placeholder large">SOLVIBEL</div>}
    <span className="image-zoom-hint">{zoom?"Reducir −":"Ver detalle +"}</span>
   </div>
   {images.length>1&&<div className="detail-thumbnails">{images.map((img,index)=><button key={img.id} type="button" className={index===activeImage?"active":""} onClick={()=>{setActiveImage(index);setZoom(false);}} aria-label={"Ver imagen "+(index+1)}><img src={img.image_url} alt={img.alt_text||product.name}/></button>)}</div>}
  </div>
  <div className="detail-info">
   <span className="eyebrow">Selección SOLVIBEL</span>
   <h1>{product.name}</h1>
   <strong className="detail-price">{new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(product.price)}</strong>
   {reference&&<small className="product-reference">REFERENCIA {reference}</small>}
   <p>{description||"Una pieza seleccionada para acompañar tu estilo."}</p>
   {material&&<p><b>Material:</b> {material}</p>}{dimensions&&<p><b>Medidas:</b> {dimensions}</p>}
   {variants.length>0&&<div className="color-selector">
    <div className="color-selector-heading"><b>Elige tu color</b><span>{selected?selected.color_name:"Selecciona una opción"}</span></div>
    <div className="color-swatches">{variants.map(v=><button key={v.id} type="button" className={"color-swatch"+(selected?.id===v.id?" selected":"")} style={{"--swatch":swatch(v)} as React.CSSProperties} onClick={()=>setSelected(v)} disabled={v.stock<=0} aria-label={v.color_name+" · "+(v.stock>0?v.stock+" disponibles":"Agotado")} title={v.color_name}><i/></button>)}</div>
    {selected?<p className="selected-color-note"><span className="selected-color-dot" style={{background:swatch(selected)}}/> {selected.color_name} · {selected.stock} disponibles</p>:<p className="selected-color-note">Selecciona un color para consultar su disponibilidad.</p>}
    <div className="color-availability">{variants.filter(v=>v.stock>0).length} {variants.filter(v=>v.stock>0).length===1?"color disponible":"colores disponibles"}</div>
   </div>}
   <p className="availability-note">La disponibilidad y el pedido se confirman personalmente antes de finalizar la compra.</p>
   <AddToCart product={product} variant={selected?{id:selected.id,color_name:selected.color_name}:null} disabled={variants.length>0&&!selected}/>
  </div>
 </section>;
}
