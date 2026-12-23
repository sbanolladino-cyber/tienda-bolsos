"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Variant={id:string;color_name:string;color_hex:string|null;stock:number;active:boolean};
export default function VariantManager({productId,productName}:{productId:string;productName:string}){
 const [variants,setVariants]=useState<Variant[]>([]);
 const [name,setName]=useState("");const [hex,setHex]=useState("#641b32");const [stock,setStock]=useState("0");
 const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [error,setError]=useState("");
 const supabase=createClient();
 async function load(){setLoading(true);const {data,error}=await supabase.from("product_variants").select("id,color_name,color_hex,stock,active").eq("product_id",productId).order("created_at",{ascending:true});if(error)setError(error.message);else setVariants(data??[]);setLoading(false);}
 useEffect(()=>{void load();},[productId]);
 async function add(e:React.FormEvent){e.preventDefault();setSaving(true);setError("");const {error}=await supabase.from("product_variants").insert({product_id:productId,color_name:name.trim(),color_hex:hex,stock:Number(stock),active:true});if(error)setError(error.message);else{setName("");setStock("0");await load();}setSaving(false);}
 async function update(v:Variant,patch:Partial<Variant>){const {error}=await supabase.from("product_variants").update(patch).eq("id",v.id);if(error)setError(error.message);else setVariants(current=>current.map(x=>x.id===v.id?{...x,...patch}:x));}
 async function remove(v:Variant){if(!confirm("¿Eliminar el color "+v.color_name+"?"))return;const {error}=await supabase.from("product_variants").delete().eq("id",v.id);if(error)setError(error.message);else setVariants(current=>current.filter(x=>x.id!==v.id));}
 return <div className="variant-manager">
  <div className="variant-manager-heading"><b>Colores e inventario · {productName}</b><span>Los colores activos y con existencias se mostrarán en la ficha pública.</span></div>
  {loading?<p>Cargando colores…</p>:variants.length===0?<p>Aún no hay colores registrados.</p>:<div className="variant-admin-list">{variants.map(v=><div className="variant-admin-row" key={v.id}>
   <span className="admin-color-dot" style={{background:v.color_hex||"#d8c2a5"}}/>
   <input aria-label="Nombre del color" value={v.color_name} onChange={e=>setVariants(current=>current.map(x=>x.id===v.id?{...x,color_name:e.target.value}:x))} onBlur={e=>void update(v,{color_name:e.target.value})}/>
   <input aria-label="Código hexadecimal" value={v.color_hex||""} onChange={e=>setVariants(current=>current.map(x=>x.id===v.id?{...x,color_hex:e.target.value}:x))} onBlur={e=>void update(v,{color_hex:e.target.value||null})}/>
   <input aria-label="Existencias" type="number" min="0" value={v.stock} onChange={e=>setVariants(current=>current.map(x=>x.id===v.id?{...x,stock:Number(e.target.value)}:x))} onBlur={e=>void update(v,{stock:Number(e.target.value)})}/>
   <button type="button" className="table-action danger" onClick={()=>void remove(v)}>Eliminar</button>
  </div>)}</div>}
  <form className="variant-add-form" onSubmit={add}>
   <label>Nombre del color<input required placeholder="Ej. Azul rey, Vinotinto, Verde" value={name} onChange={e=>setName(e.target.value)}/></label>
   <label>Color visual<div className="admin-color-picker"><input aria-label="Elegir color" type="color" value={hex} onChange={e=>setHex(e.target.value)}/><input aria-label="Código hexadecimal del color" value={hex} onChange={e=>setHex(e.target.value)}/></div></label>
   <label>Existencias<input type="number" min="0" required value={stock} onChange={e=>setStock(e.target.value)}/></label>
   <button className="cta" disabled={saving}>{saving?"Guardando…":"Añadir color"}</button>
  </form>
  {error&&<p className="form-error">{error}</p>}
 </div>;
}
