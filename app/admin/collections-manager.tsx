"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Collection = {id:string;name:string;slug:string;description:string|null;release_date:string;status:"new"|"past";cover_image:string|null;published:boolean};
type Product = {id:string;name:string};
export default function CollectionsManager(){
  const supabase=createClient();
  const [collections,setCollections]=useState<Collection[]>([]);
  const [products,setProducts]=useState<Product[]>([]);
  const [selected,setSelected]=useState<string[]>([]);
  const [editing,setEditing]=useState<string|null>(null);
  const [name,setName]=useState("");
  const [slug,setSlug]=useState("");
  const [description,setDescription]=useState("");
  const [releaseDate,setReleaseDate]=useState(new Date().toISOString().slice(0,10));
  const [status,setStatus]=useState<"new"|"past">("new");
  const [published,setPublished]=useState(false);
  const [cover,setCover]=useState<File|null>(null);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  async function load(){
    const [{data:c,error:collectionError},{data:p,error:productError}]=await Promise.all([
      supabase.from("collections").select("id,name,slug,description,release_date,status,cover_image,published").order("release_date",{ascending:false}),
      supabase.from("products").select("id,name").order("name")
    ]);
    setCollections((c??[]) as Collection[]);setProducts((p??[]) as Product[]);\n    if(collectionError)setMessage("Para activar el calendario, ejecuta primero el archivo supabase/collections.sql en Supabase. Detalle: "+collectionError.message);\n    else if(productError)setMessage("No se pudieron cargar los productos: "+productError.message);
  }
  useEffect(()=>{void load();},[]);
  function reset(){setEditing(null);setName("");setSlug("");setDescription("");setReleaseDate(new Date().toISOString().slice(0,10));setStatus("new");setPublished(false);setSelected([]);setCover(null);setMessage("");}
  async function edit(item:Collection){
    setEditing(item.id);setName(item.name);setSlug(item.slug);setDescription(item.description??"");setReleaseDate(item.release_date);setStatus(item.status);setPublished(item.published);setCover(null);setMessage("");
    const {data}=await supabase.from("collection_products").select("product_id").eq("collection_id",item.id);
    setSelected((data??[]).map((row:{product_id:string})=>row.product_id));
    document.getElementById("colecciones-admin")?.scrollIntoView({behavior:"smooth"});
  }
  async function save(e:React.FormEvent){
    e.preventDefault();setBusy(true);setMessage("");
    const cleanSlug=(slug||name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
    let coverUrl:string|null=null;
    if(editing){coverUrl=collections.find(c=>c.id===editing)?.cover_image??null;}
    if(cover){
      if(!cover.type.startsWith("image/")||cover.size>5*1024*1024){setMessage("La portada debe ser una imagen de máximo 5 MB.");setBusy(false);return;}
      const path="collections/"+Date.now()+"-"+cover.name.toLowerCase().replace(/[^a-z0-9.-]/g,"-");
      const {error:uploadError}=await supabase.storage.from("product-images").upload(path,cover,{upsert:false});
      if(uploadError){setMessage("No se pudo subir la portada: "+uploadError.message);setBusy(false);return;}
      coverUrl=supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
    }
    const payload={name,slug:cleanSlug,description:description||null,release_date:releaseDate,status,cover_image:coverUrl,published};
    const result=editing
      ? await supabase.from("collections").update(payload).eq("id",editing).select("id").single()
      : await supabase.from("collections").insert(payload).select("id").single();
    if(result.error||!result.data){setMessage("No se pudo guardar la colección: "+(result.error?.message??"Error desconocido"));setBusy(false);return;}
    const collectionId=result.data.id;
    const {error:deleteError}=await supabase.from("collection_products").delete().eq("collection_id",collectionId);
    if(deleteError){setMessage("La colección se guardó, pero no se pudieron actualizar sus bolsos: "+deleteError.message);setBusy(false);return;}
    if(selected.length){
      const {error:linkError}=await supabase.from("collection_products").insert(selected.map(product_id=>({collection_id:collectionId,product_id})));
      if(linkError){setMessage("La colección se guardó, pero falló la asignación de bolsos: "+linkError.message);setBusy(false);return;}
    }
    setMessage("Colección guardada correctamente.");setBusy(false);reset();await load();
  }
  async function remove(id:string){
    if(!confirm("¿Eliminar esta colección? Los productos no se eliminarán."))return;
    const {error}=await supabase.from("collections").delete().eq("id",id);
    if(error)setMessage("No se pudo eliminar: "+error.message);else{setMessage("Colección eliminada.");if(editing===id)reset();await load();}
  }
  return <section className="admin-panel" id="colecciones-admin">
    <div className="panel-head"><div><span className="eyebrow">Lanzamientos</span><h2>Calendario de colecciones</h2></div><button type="button" className="table-action" onClick={reset}>+ Nueva colección</button></div>
    <p>Crea cada edición, define su fecha de lanzamiento y selecciona exactamente qué bolsos pertenecen a ella. Las colecciones anteriores seguirán visibles en el calendario.</p>
    <form className="product-form collection-form" onSubmit={save}>
      <label>Nombre de la colección<input required value={name} onChange={e=>{setName(e.target.value);if(!editing)setSlug(e.target.value);}} placeholder="Ej. Esencia de otoño"/></label>
      <label>Enlace / identificador<input required value={slug} onChange={e=>setSlug(e.target.value)} placeholder="esencia-de-otono"/></label>
      <label>Fecha de lanzamiento<input type="date" required value={releaseDate} onChange={e=>setReleaseDate(e.target.value)}/></label>
      <label>Tipo de colección<select value={status} onChange={e=>setStatus(e.target.value as "new"|"past")}><option value="new">Nueva colección</option><option value="past">Colección pasada</option></select></label>
      <label>Estado en la tienda<select value={published?"published":"draft"} onChange={e=>setPublished(e.target.value==="published")}><option value="draft">Borrador (no visible)</option><option value="published">Publicada en el calendario</option></select></label>
      <label className="wide">Descripción<textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Cuenta brevemente la inspiración de esta colección."/></label>
      <label className="wide">Imagen de portada (opcional, máximo 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>setCover(e.target.files?.[0]??null)}/></label>
      <div className="wide collection-product-picker"><b>Bolsos que pertenecen a esta colección</b><p>Marca uno o varios productos. Un bolso puede pertenecer a más de una colección.</p><div className="collection-product-options">{products.map(product=><label key={product.id}><input type="checkbox" checked={selected.includes(product.id)} onChange={e=>setSelected(current=>e.target.checked?[...current,product.id]:current.filter(id=>id!==product.id))}/>{product.name}</label>)}</div></div>
      <div className="wide collection-form-actions"><button className="cta" disabled={busy}>{busy?"Guardando…":editing?"Guardar cambios":"Crear colección"}</button>{editing&&<button type="button" className="table-action" onClick={reset}>Cancelar edición</button>}</div>
      {message&&<p className="wide form-feedback">{message}</p>}
    </form>
    <div className="table-wrap"><table className="admin-table"><thead><tr><th>Colección</th><th>Lanzamiento</th><th>Tipo</th><th>Visibilidad</th><th>Acciones</th></tr></thead><tbody>{collections.map(item=><tr key={item.id}><td>{item.name}</td><td>{new Date(item.release_date+"T12:00:00").toLocaleDateString("es-CO")}</td><td>{item.status==="new"?"Nueva":"Anterior"}</td><td>{item.published?"Publicada":"Borrador"}</td><td><button type="button" className="table-action" onClick={()=>void edit(item)}>Editar</button><button type="button" className="table-action danger" onClick={()=>void remove(item.id)}>Eliminar</button></td></tr>)}</tbody></table>{collections.length===0&&<p>Aún no has creado colecciones.</p>}</div>
  </section>;
}
