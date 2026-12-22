"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const slots = [
  { key: "hero", title: "Imagen principal de portada", hint: "Imagen horizontal grande que presenta SOLVIBEL." },
  { key: "category_women", title: "Categoría Mujer", hint: "Fotografía de la tarjeta Mujer." },
  { key: "category_men", title: "Categoría Hombre", hint: "Fotografía de la tarjeta Hombre." },
  { key: "category_kids", title: "Categoría Niños", hint: "Fotografía de la tarjeta Niños." },
  { key: "editorial", title: "Imagen de sección editorial", hint: "Fotografía de la sección Estilo que permanece." },
] as const;

type MediaRow = { slot: string; image_url: string };

export default function HomepageEditor() {
  const [images, setImages] = useState<Record<string,string>>({});
  const [busy, setBusy] = useState<string>("");
  const [message, setMessage] = useState("");
  const supabase = createClient();

  async function load() {
    const { data, error } = await supabase.from("homepage_media").select("slot,image_url");
    if (error) { setMessage("No se pudo cargar la galería: " + error.message); return; }
    setImages(Object.fromEntries(((data ?? []) as MediaRow[]).map((row) => [row.slot,row.image_url])));
  }

  useEffect(() => { void load(); }, []);

  async function upload(slot: string, file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setMessage("Selecciona un archivo de imagen."); return; }
    if (file.size > 5 * 1024 * 1024) { setMessage("La imagen debe pesar máximo 5 MB."); return; }
    setBusy(slot); setMessage("");
    const path = "homepage/" + slot + "-" + Date.now() + "-" + file.name.toLowerCase().replace(/[^a-z0-9.-]/g,"-");
    const { error: uploadError } = await supabase.storage.from("product-images").upload(path,file,{upsert:false});
    if (uploadError) { setMessage("No se pudo subir la imagen: " + uploadError.message); setBusy(""); return; }
    const url = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
    const { error: saveError } = await supabase.from("homepage_media").upsert({slot,image_url:url,updated_at:new Date().toISOString()},{onConflict:"slot"});
    if (saveError) setMessage("La imagen se subió, pero no se pudo guardar: " + saveError.message);
    else { setImages((current)=>({...current,[slot]:url})); setMessage("Imagen actualizada correctamente."); }
    setBusy("");
  }

  return <section className="admin-panel" id="inicio">
    <span className="eyebrow">Diseño de la tienda</span><h2>Imágenes del inicio</h2>
    <p>Cambia las fotografías de la portada desde aquí. Los cambios se reflejarán en la página principal.</p>
    <div className="homepage-media-grid">
      {slots.map((slot) => <article className="homepage-media-card" key={slot.key}>
        <div className="homepage-media-preview">{images[slot.key] ? <img src={images[slot.key]} alt={slot.title}/> : <span>Imagen predeterminada</span>}</div>
        <div><b>{slot.title}</b><p>{slot.hint}</p><label className="cta upload-label">{busy===slot.key?"Subiendo…":"Cambiar imagen"}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={!!busy} onChange={(e)=>void upload(slot.key,e.target.files?.[0])}/></label></div>
      </article>)}
    </div>
    {message && <p className="form-error">{message}</p>}
  </section>;
}
