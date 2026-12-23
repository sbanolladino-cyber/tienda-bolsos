"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
type Variant={id:string;color_name:string;color_hex:string|null;stock:number;active:boolean};
export default function VariantManager({productId,productName}:{productId:string;productName:string}){
 const [variants,setVariants]=useState<Variant[]>([]);
 const [bulk,setBulk]=useState("");
 const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [error,setError]=useState("");const [notice,setNotice]=useState("");
 const supabase=createClient();
 async function load(){setLoading(true);const {data,error}=await supabase.from("product_variants").select("id,color_name,color_hex,stock,active").eq("product_id",productId).order("created_at",{ascending:true});if(error)setError(error.message);else setVariants(data??[]);setLoading(false);}
 useEffect(()=>{void load();},[productId]);
 async function addMany(e:React.FormEvent){e.preventDefault();setSaving(true);setError("");setNotice("");const rows=bulk.split("\n").map(line=>line.trim()).filter(Boolean).map((line,index)=>{const parts=line.split("|").map(x=>x.trim());return {line:index+1,color_name:parts[0],color_hex:parts[1]||null,stock:Number(parts[2]||0)};});const invalid=rows.find(x=>!x.color_name||!Number.isFinite(x.stock)||x.stock<0||(x.color_hex&&!/^#[0-9a-fA-F]{6}$/.test(x.color_hex)));if(invalid){setError("Revisa la línea "+invalid.line+". Usa: Nombre del color | #HEX | existencias.");setSaving(false);return;}const {error}=await supabase.from("product_variants").insert(rows.map(({color_name,color_hex,stock})=>({product_id:productId,color_name,color_hex,stock,active:true})));if(error)setError(error.message);else{setBulk("");setNotice(rows.length+" colores añadidos correctamente.");await load();}setSaving(false);}
 async function update(v:Variant,patch:Partial<Variant>){const {error}=await supabase.from("product_variants").update(patch).eq("id",v.id);if(error)setError(error.message);else setVariants(current=>current.map(x=>x.id===v.id?{...x,...patch}:x));}
 async function remove(v:Variant){if(!confirm("¿Eliminar el color "+v.color_name+"?"))return;const {error}=await supabase.from("product_variants").delete().eq("id",v.id);if(error)setError(error.message);else setVariants(current=>current.filter(x=>x.id!==v.id));}
 return <div className="variant-manager">
  <div className="variant-manager-heading"><b>Colores e inventario · {productName}</b><span>Puedes crear tantos colores como necesites. Cada línea añade una variante independiente.</span></div>
  {loading?<p>Cargando colores…</p>:variants.length===0?<p>Aún no hay colores registrados.</p>:<div className="variant-admin-list">{variants.map(v=><div className="variant-admin-row" key={v.id}>
   <span className="admin-color-dot" style={{background:v.color_hex||"#d8c2a5"}}/>
   <input aria-label="Nombre del color" value={v.color_name} onChange={e=>setVariants(current=>current.map(x=>x.id===v.id?{...x,color_name:e.target.value}:x))} onBlur={e=>void update(v,{color_name:e.target.value})}/>
   <input aria-label="Código hexadecimal" value={v.color_hex||""} onChange={e=>setVariants(current=>current.map(x=>x.id===v.id?{...x,color_hex:e.target.value}:x))} onBlur={e=>void update(v,{color_hex:e.target.value||null})}/>
   <input aria-label="Existencias" type="number" min="0" value={v.stock} onChange={e=>setVariants(current=>current.map(x=>x.id===v.id?{...x,stock:Number(e.target.value)}:x))} onBlur={e=>void update(v,{stock:Number(e.target.value)})}/>
   <button type="button" className="table-action danger" onClick={()=>void remove(v)}>Eliminar</button>
  </div>)}</div>}
  <form className="variant-bulk-form" onSubmit={addMany}>
   <label>Añade varios colores a la vez</label>
   <textarea rows={5} value={bulk} onChange={e=>setBulk(e.target.value)} placeholder={"Azul rey | #174EA6 | 5\nVinotinto | #641B32 | 3\nVerde oliva | #667744 | 2"}/>
   <small>Una línea por color: Nombre | código HEX | existencias. Puedes añadir tantos como quieras.</small>
   <button className="cta" disabled={saving||!bulk.trim()}>{saving?"Guardando…":"Añadir todos los colores"}</button>
  </form>
  {notice&&<p className="form-success">{notice}</p>}{error&&<p className="form-error">{error}</p>}
 </div>;
}