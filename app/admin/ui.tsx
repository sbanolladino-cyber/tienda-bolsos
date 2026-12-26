"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import HomepageEditor from "./homepage-editor";
import CollectionsManager from "./collections-manager";
import VariantManager from "./variant-manager";

type Product = {
  id: string;
  name: string;
  reference: string | null;
  price: number;
  stock: number;
  published: boolean;
  created_at: string;
};
type Category = { id: string; name: string };

export default function AdminDashboard({ email, fullName }: { email: string; fullName: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [reference, setReference] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [colorName, setColorName] = useState("Único");
  const [colorHex, setColorHex] = useState("#641b32");
  const [manageProduct, setManageProduct] = useState<Product | null>(null);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  async function load() {
    setLoading(true);
    setError("");
    const [{ data: productData, error: productError }, { data: categoryData, error: categoryError }] = await Promise.all([
      supabase.from("products").select("id,name,reference,price,published,created_at,product_variants(stock)").order("created_at", { ascending: false }),
      supabase.from("categories").select("id,name").eq("active", true).order("sort_order", { ascending: true }),
    ]);
    if (productError) setError("No se pudieron cargar los productos: " + productError.message);
    else setProducts((productData ?? []).map((p: any) => ({
      ...p,
      stock: (p.product_variants ?? []).reduce((total: number, variant: { stock: number }) => total + variant.stock, 0),
    })));
    if (categoryError) setError("No se pudieron cargar las categorías: " + categoryError.message);
    else setCategories(categoryData ?? []);
    setLoading(false);
  }

  useEffect(() => { void load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!categoryId) {
      setError("Selecciona una categoría para el producto.");
      return;
    }
    setSaving(true);
    setError("");
    const slugBase = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const slug = slugBase + "-" + Date.now().toString().slice(-5);
    const { data, error: insertError } = await supabase.from("products").insert({
      name,
      slug,
      reference: reference || null,
      category_id: categoryId,
      price: Number(price),
      description,
      published: false,
    }).select("id").single();
    if (insertError) {
      setError("No se pudo guardar el producto: " + insertError.message);
      setSaving(false);
      return;
    }

    const { error: variantError } = await supabase.from("product_variants").insert({
      product_id: data.id,
      color_name: colorName.trim() || "Único",
      color_hex: colorHex,
      stock: Number(stock),
    });
    if (variantError) setError("El producto se guardó, pero no se pudo guardar el inventario: " + variantError.message);

    if (image) {
      if (!image.type.startsWith("image/")) {
        setError("El archivo seleccionado no es una imagen.");
      } else if (image.size > 5 * 1024 * 1024) {
        setError("La imagen supera el límite de 5 MB.");
      } else {
        const safeName = image.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
        const path = data.id + "/" + Date.now() + "-" + safeName;
        const { error: uploadError } = await supabase.storage.from("product-images").upload(path, image, { upsert: false });
        if (uploadError) {
          setError("El producto se guardó, pero no se pudo subir la imagen: " + uploadError.message);
        } else {
          const imageUrl = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
          const { error: imageError } = await supabase.from("product_images").insert({
            product_id: data.id,
            image_url: imageUrl,
            alt_text: name,
            sort_order: 0,
          });
          if (imageError) setError("La imagen se subió, pero no se pudo asociar al producto: " + imageError.message);
        }
      }
    }

    setName("");
    setReference("");
    setCategoryId("");
    setPrice("");
    setStock("0");
    setColorName("Único");
    setColorHex("#641b32");
    setDescription("");
    setImage(null);
    setShow(false);
    setSaving(false);
    await load();
  }

  async function toggle(product: Product) {
    const { error: updateError } = await supabase.from("products").update({ published: !product.published }).eq("id", product.id);
    if (updateError) setError(updateError.message);
    else await load();
  }

  async function remove(id: string) {
    if (!confirm("¿Eliminar este producto? Esta acción no se puede deshacer.")) return;
    const { error: deleteError } = await supabase.from("products").delete().eq("id", id);
    if (deleteError) setError(deleteError.message);
    else await load();
  }

  async function signOut() {
    await supabase.auth.signOut();
    location.href = "/admin/login";
  }

  return (
    <main className="admin-shell">
      <aside className="admin-side">
        <a className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></a>
        <span className="admin-caption">PANEL DE CONTROL</span>
        <nav>
          <a className="active" href="/admin">Resumen</a>
          <a href="/admin#productos">Productos</a>
          <a href="/admin#inicio">Imágenes del inicio</a>
          <a href="/admin#colecciones-admin">Colecciones</a>
          <a href="/admin#pedidos">Pedidos</a>
          <a href="/admin#ajustes">Configuración</a>
          <a href="/admin/vista-previa/activar">Vista previa del área de compras ↗</a>
          <a href="/">Ver tienda ↗</a>
        </nav>
        <button className="logout" onClick={signOut}>Cerrar sesión</button>
      </aside>
      <section className="admin-main">
        <header className="admin-top">
          <div><span className="eyebrow">Administración</span><h1>Hola{fullName ? " " + fullName : ""}, bienvenido.</h1></div>
          <span className="admin-user">{email}</span>
        </header>
        <section className="admin-panel" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}><div><span className="eyebrow">Experiencia de compras</span><h2>Prueba el área de tu tía</h2><p>Explora el catálogo, selecciona colores y cantidades sin crear pedidos reales ni modificar el inventario.</p></div><a className="cta" href="/admin/vista-previa/activar">Abrir vista previa ↗</a></section>
        <div className="admin-stats">
          <article><small>Productos registrados</small><strong>{products.length}</strong></article>
          <article><small>Productos publicados</small><strong>{products.filter((p) => p.published).length}</strong></article>
          <article><small>Inventario total</small><strong>{products.reduce((total, p) => total + p.stock, 0)}</strong></article>
        </div>
        <section className="admin-panel" id="productos">
          <div className="panel-head">
            <div><span className="eyebrow">Catálogo</span><h2>Productos</h2></div>
            <button className="cta" onClick={() => setShow(!show)}>{show ? "Cancelar" : "+ Añadir producto"}</button>
          </div>
          {show && (
            <form className="product-form" onSubmit={add}>
              <label>Nombre del producto<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label>Referencia<input value={reference} onChange={(e) => setReference(e.target.value)} /></label>
              <label>Categoría
                <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                  <option value="">Selecciona una categoría</option>
                  {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              </label>
              <label>Precio (COP)<input type="number" min="0" required value={price} onChange={(e) => setPrice(e.target.value)} /></label>
              <label>Color inicial<input required value={colorName} onChange={(e) => setColorName(e.target.value)} placeholder="Ej. Azul, Vinotinto, Verde" /></label>
              <label>Color visual<input type="color" value={colorHex} onChange={(e) => setColorHex(e.target.value)} /></label>
              <label>Existencias iniciales<input type="number" min="0" required value={stock} onChange={(e) => setStock(e.target.value)} /></label>
              <label className="wide">Descripción<textarea value={description} onChange={(e) => setDescription(e.target.value)} /></label>
              <label className="wide">Fotografía principal (máximo 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImage(e.target.files?.[0] ?? null)} /></label>
              <button className="cta" disabled={saving || categories.length === 0}>{saving ? "Guardando…" : "Guardar producto como borrador"}</button>
              {categories.length === 0 && <p className="form-error">No hay categorías disponibles. Revisa que existan categorías activas en Supabase.</p>}
            </form>
          )}
          {error && <p className="form-error">{error}</p>}
          {loading ? <p>Cargando catálogo…</p> : products.length === 0 ? (
            <div className="empty-state"><h3>Aún no tienes productos</h3><p>Añade el primero. Se guardará como borrador hasta que decidas publicarlo.</p></div>
          ) : (
            <div className="table-wrap">
              <table className="admin-table">
                <thead><tr><th>Producto</th><th>Referencia</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr></thead>
                <tbody>{products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td><td>{product.reference || "—"}</td>
                    <td>{new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(product.price)}</td>
                    <td>{product.stock}</td>
                    <td><span className={product.published ? "status-live" : "status-draft"}>{product.published ? "Publicado" : "Borrador"}</span></td>
                    <td><button className="table-action" onClick={() => setManageProduct(manageProduct?.id === product.id ? null : product)}>Colores</button><button className="table-action" onClick={() => toggle(product)}>{product.published ? "Ocultar" : "Publicar"}</button><button className="table-action danger" onClick={() => remove(product.id)}>Eliminar</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
          {manageProduct && <VariantManager productId={manageProduct.id} productName={manageProduct.name} />}
        </section>
        <HomepageEditor />
        <CollectionsManager />
        <section className="admin-panel" id="pedidos"><span className="eyebrow">Ventas</span><h2>Pedidos</h2><p>La gestión de pedidos se habilitará en la siguiente fase del panel.</p></section>
        <section className="admin-panel" id="ajustes"><span className="eyebrow">Tu tienda</span><h2>Configuración</h2><p>El número de WhatsApp, redes sociales y datos de la tienda se conectarán aquí.</p></section>
      </section>
    </main>
  );
}
