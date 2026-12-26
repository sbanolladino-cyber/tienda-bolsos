"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "Colección", href: "/#coleccion" },
  { label: "Categorías", href: "/#categorias" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Calendario", href: "/colecciones" },
  { label: "Dónde llegamos", href: "/#destinos" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="header site-header">
      <Link className="wordmark site-header-logo" href="/" aria-label="SOLVIBEL, inicio">
        <img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL" />
      </Link>
      <nav className="nav site-desktop-nav" aria-label="Navegación principal">
        {links.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="actions site-desktop-actions">
        <Link href="/#coleccion" aria-label="Buscar productos">Buscar</Link>
        <Link className="bag-link" href="/carrito" aria-label="Abrir bolsa de compras">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg><span>Bolsa</span>
        </Link>
      </div>
      <button className={"mobile-menu-toggle" + (open ? " is-open" : "")} type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open}
        aria-controls="solvibel-mobile-menu" onClick={() => setOpen(value => !value)}>
        <span/><span/><span/>
      </button>
      <div className={"mobile-menu-backdrop" + (open ? " is-visible" : "")}
        onClick={() => setOpen(false)} aria-hidden="true"/>
      <nav id="solvibel-mobile-menu" className={"mobile-menu-drawer" + (open ? " is-open" : "")}
        aria-label="Menú principal" aria-hidden={!open}>
        <div className="mobile-menu-heading"><span>EXPLORA SOLVIBEL</span><small>Tu estilo, tu elección.</small></div>
        {links.map((item, index) => <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>
          <span className="mobile-menu-number">0{index + 1}</span><span>{item.label}</span><span className="mobile-menu-arrow">↗</span>
        </Link>)}
        <div className="mobile-menu-actions">
          <Link href="/#coleccion" onClick={() => setOpen(false)}><span>⌕</span> Buscar productos</Link>
          <Link href="/carrito" onClick={() => setOpen(false)}><span>♧</span> Mi bolsa</Link>
        </div>
        <p className="mobile-menu-footer">SOLVIBEL · SELECCIÓN MULTIMARCA</p>
      </nav>
    </header>
  );
}
