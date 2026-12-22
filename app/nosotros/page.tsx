import Link from "next/link";

export const metadata = { title: "Nosotros | SOLVIBEL", description: "Conoce SOLVIBEL, tienda online multimarca de bolsos para mujer, hombre, niños y niñas." };

export default function AboutPage() {
  return <main className="site">
    <div className="topbar">SOLVIBEL · Una selección especial de bolsos y accesorios</div>
    <header className="header"><Link className="wordmark" href="/">SOLVIBEL</Link><nav className="nav"><Link href="/">Inicio</Link><Link href="/#categorias">Categorías</Link><Link href="/colecciones">Calendario</Link><Link href="/nosotros">Nosotros</Link></nav><div className="actions"><Link href="/carrito">Bolsa</Link></div></header>
    <div className="breadcrumbs"><Link href="/">Inicio</Link> / Nosotros</div>
    <section className="about-hero"><div className="about-copy"><span className="eyebrow">Conoce nuestra historia</span><h1>Más que un bolso,<br/><em>una forma de acompañarte.</em></h1>
    <p className="about-lead">En SOLVIBEL creemos que los detalles hacen parte de cada historia. Somos una tienda online multimarca especializada en bolsos y accesorios, creada para acercarte opciones que combinan estilo, funcionalidad y personalidad.</p>
    <p>Reunimos referencias para mujer, hombre y niños y niñas, porque creemos que el estilo no tiene una sola edad ni una sola manera de expresarse. Nuestra selección busca acompañarte en la rutina, en tus planes y en esos momentos que merecen algo especial.</p>
    <p>Ya hemos superado las <strong>200 ventas en diferentes referencias</strong>, una experiencia que nos impulsa a seguir creciendo y a cuidar cada pedido con atención cercana. Queremos que compres con tranquilidad: procuramos ofrecer información clara sobre nuestros productos, acompañarte durante el proceso y confirmar personalmente la disponibilidad antes de finalizar cada pedido.</p>
    <p>Por ahora realizamos envíos únicamente a los destinos que aparecen en nuestra sección <Link href="/#destinos">«Hasta dónde llegamos»</Link>. Estamos trabajando para ampliar nuestra cobertura y llegar próximamente a nuevos lugares. Si tu ciudad o municipio no aparece allí, puedes consultarnos antes de realizar tu pedido.</p>
    <p>Gracias por permitirnos ser parte de tu día a día. En SOLVIBEL seguimos construyendo una tienda cercana, transparente y en constante evolución.</p><Link className="cta" href="/#coleccion">Descubrir la colección ↗</Link></div>
    <div className="about-art"><div className="about-art-inner"><span>SOLVIBEL</span><i>Estilo que te acompaña.</i><small>SELECCIÓN MULTIMARCA · BAGS & ACCESSORIES</small></div></div></section>
    <section className="about-values"><article><span>01</span><h2>Selección para todos</h2><p>Opciones para mujer, hombre, niños y niñas, con diferentes estilos y necesidades.</p></article><article><span>02</span><h2>Experiencia real</h2><p>Más de 200 ventas en distintas referencias y el compromiso de seguir mejorando.</p></article><article><span>03</span><h2>Atención cercana</h2><p>Te acompañamos para resolver dudas y confirmar disponibilidad y cobertura.</p></article></section>
    <section className="about-bottom"><span className="eyebrow">SOLVIBEL · Colombia</span><h2>Tu próximo favorito<br/><em>te está esperando.</em></h2><Link className="text-link" href="/#coleccion">Explorar bolsos ↗</Link></section>
    <footer className="footer"><Link className="wordmark" href="/">SOLVIBEL</Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/">Volver al inicio</Link></footer>
  </main>;
}