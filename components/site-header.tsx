"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "Mujer", href: "/categoria/mujer", note: "Bolsos y accesorios" },
  { label: "Hombre", href: "/categoria/hombre", note: "Diseño y funcionalidad" },
  { label: "Niños y niñas", href: "/categoria/ninos", note: "Pequeños grandes estilos" },
  { label: "Nosotros", href: "/nosotros", note: "Conoce SOLVIBEL" },
  { label: "Calendario", href: "/colecciones", note: "Lanzamientos y colecciones" },
  { label: "Dónde llegamos", href: "/#destinos", note: "Nuestra cobertura" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDesktopOpen(false);
      }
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
      <Link className="wordmark site-header-logo" href="/" aria-label="Volver al inicio de SOLVIBEL">
        <img className="brand-logo-image site-home-logo" src="/solvibel-logo.webp" alt="SOLVIBEL" />
      </Link>

      <div className="site-navigation">
        <div className="site-explore-wrap">
          <button className={"site-explore-button" + (desktopOpen ? " is-open" : "")}
            type="button" aria-expanded={desktopOpen} aria-controls="solvibel-explore-menu"
            onClick={() => setDesktopOpen(value => !value)}>
            Explorar <span className="site-explore-icon">{desktopOpen ? "−" : "+"}</span>
          </button>
          <nav id="solvibel-explore-menu" className={"site-explore-menu" + (desktopOpen ? " is-open" : "")}
            aria-label="Explorar secciones" aria-hidden={!desktopOpen}>
            <div className="site-explore-heading"><span>EL UNIVERSO SOLVIBEL</span><small>Encuentra tu próximo favorito.</small></div>
            {links.map((item, index) => <Link key={item.label} href={item.href} onClick={() => setDesktopOpen(false)}>
              <span className="site-explore-number">0{index + 1}</span>
              <span className="site-explore-copy"><b>{item.label}</b><small>{item.note}</small></span>
              <span className="site-explore-arrow">↗</span>
            </Link>)}
          </nav>
        </div>
        <Link className="site-bag-button" href="/carrito" aria-label="Abrir bolsa de compras">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 9V6.7a3 3 0 0 1 6 0V9"/></svg>
          <span>Mi bolsa</span>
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
