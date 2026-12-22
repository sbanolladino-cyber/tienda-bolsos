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
        <div className="actions"><a href="#buscar">Buscar</a><a href="#favoritos">♡</a><a href="#carrito">Bolsa (0)</a></div>
      </header>
      <section className="hero">
        <div>
          <span className="eyebrow">SOLVIBEL · Selección multimarca</span>
          <h1>Tu estilo,<br/>en cada detalle.</h1>
          <p>Una selección multimarca de bolsos para acompañar tus días, tus planes y tu manera de expresarte.</p>
          <a className="cta" href="#categorias">Explorar colección</a>
        </div>
        <div className="hero-art" role="img" aria-label="Ilustración abstracta de un bolso" />
      </section>
      <section className="section" id="categorias">
        <div className="section-head"><span className="eyebrow">Encuentra tu favorito</span><h2>Compra por categoría</h2><p>Una colección pensada para diferentes estilos y momentos.</p></div>
        <div className="categories">{categories.map((category) => <a className="category" href="#coleccion" key={category}><span>{category} ↗</span></a>)}</div>
      </section>
      <section className="note" id="nosotros"><span className="eyebrow">El universo SOLVIBEL</span><p>Estamos preparando nuestra primera colección. Muy pronto encontrarás aquí bolsos seleccionados, marcas y detalles de cada pieza.</p></section>
      <footer className="footer"><span className="wordmark">SOLVIBEL</span><span>© {new Date().getFullYear()} · SOLVIBEL</span><span>Atención personalizada</span></footer>
    </main>
  );
}
