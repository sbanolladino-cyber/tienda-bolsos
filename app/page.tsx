const categories = ["Mujer", "Hombre", "Niños"];

export default function Home() {
  return (
    <main className="site">
      <div className="topbar">SOLVIBEL · Una selección especial de bolsos y accesorios</div>
      <header className="header">
        <a className="wordmark" href="/" aria-label="SOLVIBEL, inicio">SOLVIBEL</a>
        <nav className="nav" aria-label="Navegación principal">
          <a href="#coleccion">Colección</a><a href="#categorias">Categorías</a><a href="#nosotros">Nosotros</a>
        </nav>
        <div className="actions"><a href="#buscar">Buscar</a><a href="#favoritos" aria-label="Favoritos">♡</a><a href="#carrito">Bolsa (0)</a></div>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">SOLVIBEL · Selección multimarca</span>
          <h1>Encuentra ese bolso<br/>que habla de ti.</h1>
          <p>Una selección multimarca de bolsos y accesorios para acompañar tus días, tus planes y tu manera de expresarte.</p>
          <a className="cta" href="#categorias">Explorar colección</a>
        </div>
        <div className="hero-art" role="img" aria-label="Fotografía editorial de un bolso de cuero en un ambiente neutro">
          <span className="photo-credit">IMAGEN EDITORIAL · UNSPLASH</span>
          <div className="hero-stamp"><span>S</span><small>SOLVIBEL</small></div>
        </div>
      </section>
      <section className="section" id="categorias">
        <div className="section-head"><span className="eyebrow">Encuentra tu favorito</span><h2>Compra por categoría</h2><p>Una colección pensada para diferentes estilos y momentos.</p></div>
        <div className="categories">{categories.map((category, index) => <a className={`category category-${index + 1}`} href="#coleccion" key={category}><span>{category} <b>↗</b></span></a>)}</div>
      </section>
      <section className="editorial" id="coleccion">
        <div className="editorial-image" role="img" aria-label="Detalle editorial de bolso de cuero"></div>
        <div className="editorial-copy"><span className="eyebrow">El detalle importa</span><h2>Estilo que permanece.</h2><p>Piezas seleccionadas para acompañarte más allá de una temporada. Descubre una forma personal de llevar tus esenciales.</p><a className="text-link" href="#categorias">Descubrir SOLVIBEL ↗</a></div>
      </section>
      <section className="note" id="nosotros"><span className="eyebrow">El universo SOLVIBEL</span><p>Estamos preparando nuestra primera colección. Muy pronto encontrarás aquí bolsos seleccionados, marcas y detalles de cada pieza.</p></section>
      <footer className="footer"><span className="wordmark">SOLVIBEL</span><span>© {new Date().getFullYear()} · SOLVIBEL</span><span>Atención personalizada</span></footer>
    </main>
  );
}
