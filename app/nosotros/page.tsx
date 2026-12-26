import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata = { title: "Nosotros | SOLVIBEL", description: "Conoce SOLVIBEL, tienda online multimarca de bolsos para mujer, hombre, niños y niñas." };

export default function AboutPage() {
  return <main className="site about-page">
    <div className="topbar">SOLVIBEL · Una selección especial de bolsos y accesorios</div>
    <SiteHeader />
    <div className="breadcrumbs"><Link href="/">Inicio</Link> / Nosotros</div>
    <section className="about-hero">
      <div className="about-copy">
        <span className="eyebrow about-kicker">CONOCE NUESTRA HISTORIA · SOLVIBEL</span>
        <h1>Más que un bolso,<br/><em>una forma de acompañarte.</em></h1>
        <p className="about-lead">En SOLVIBEL creemos que los detalles hacen parte de cada historia. Somos una tienda online multimarca especializada en bolsos y accesorios, creada para acercarte opciones que combinan estilo, funcionalidad y personalidad.</p>
        <p>Reunimos referencias para mujer, hombre y niños y niñas, porque creemos que el estilo no tiene una sola edad ni una sola manera de expresarse. Nuestra selección busca acompañarte en la rutina, en tus planes y en esos momentos que merecen algo especial.</p>
        <p>Ya hemos superado las <strong>200 ventas en diferentes referencias</strong>, una experiencia que nos impulsa a seguir creciendo y a cuidar cada pedido con atención cercana. Queremos que compres con tranquilidad: procuramos ofrecer información clara sobre nuestros productos, acompañarte durante el proceso y confirmar personalmente la disponibilidad antes de finalizar cada pedido.</p>
        <p>Por ahora realizamos envíos únicamente a los destinos que aparecen en nuestra sección <Link href="/#destinos">«Hasta dónde llegamos»</Link>. Estamos trabajando para ampliar nuestra cobertura y llegar próximamente a nuevos lugares. Si tu ciudad o municipio no aparece allí, puedes consultarnos antes de realizar tu pedido.</p>
        <p>Gracias por permitirnos ser parte de tu día a día. En SOLVIBEL seguimos construyendo una tienda cercana, transparente y en constante evolución.</p>
        <Link className="cta" href="/#coleccion">Descubrir la colección ↗</Link>
      </div>
      <div className="about-art"><div className="about-orbit about-orbit-one"/><div className="about-orbit about-orbit-two"/><div className="about-art-inner"><img className="about-art-logo" src="/solvibel-logo.webp" alt="SOLVIBEL"/><i>Estilo que te acompaña.</i><small>SELECCIÓN MULTIMARCA · BAGS & ACCESSORIES</small></div><span className="about-art-stamp">HECHO PARA<br/>ACOMPAÑARTE</span></div>
    </section>

    <section className="about-impact" aria-label="SOLVIBEL en cifras y compromisos">
      <div className="impact-intro"><span className="eyebrow">UNA HISTORIA QUE SIGUE CRECIENDO</span><h2>Lo que nos<br/><em>mueve.</em></h2><p>Cada pedido, cada destino y cada conversación hacen parte de lo que estamos construyendo.</p></div>
      <article className="impact-card impact-sales"><span className="impact-label">EXPERIENCIA REAL</span><strong className="impact-number">200<span>+</span></strong><h3>ventas realizadas</h3><p>En diferentes referencias. La confianza de nuestros clientes nos impulsa a seguir mejorando.</p><span className="impact-index">01 / 03</span></article>
      <article className="impact-card impact-selection"><span className="impact-label">NUESTRA SELECCIÓN</span><strong className="impact-number impact-word">PARA<br/>TODOS</strong><h3>Estilos y momentos</h3><p>Opciones para mujer, hombre, niños y niñas. Diferentes referencias para distintas formas de vivir.</p><span className="impact-index">02 / 03</span></article>
      <article className="impact-card impact-care"><span className="impact-label">NUESTRO COMPROMISO</span><strong className="impact-number impact-word">CERCA<br/>DE TI</strong><h3>Atención cercana</h3><p>Te acompañamos para resolver tus dudas y confirmar disponibilidad y cobertura antes de finalizar tu pedido.</p><span className="impact-index">03 / 03</span></article>
    </section>

    <section className="about-transparency" aria-labelledby="transparency-title">
      <div className="transparency-topline"><span className="eyebrow">UNA ACLARACIÓN IMPORTANTE</span><span className="transparency-star" aria-hidden="true">✳</span></div>
      <p className="transparency-pretitle">ANTES DE ELEGIR TU PRÓXIMO BOLSO</p>
      <h2 id="transparency-title">Queremos que sepas<br/><em>quiénes somos.</em></h2>
      <div className="transparency-main">
        <span className="transparency-mark" aria-hidden="true">S.</span>
        <div>
          <h3>No somos los fabricantes ni los propietarios de las marcas o de los bolsos que ofrecemos.</h3>
          <p>SOLVIBEL es una tienda independiente que selecciona, adquiere y revende bolsos de diferentes referencias y proveedores. Los productos que ves en esta página no son fabricados por nosotros ni esta web representa necesariamente a sus marcas.</p>
          <p>Creamos este sitio para que nuestros clientes tengan una experiencia más cómoda, clara y organizada: puedan conocer las referencias disponibles, explorar opciones y gestionar sus pedidos de una manera sencilla. Somos el canal que facilita esa experiencia de compra.</p>
        </div>
      </div>
      <div className="transparency-details">
        <details>
          <summary><span>01</span> ¿Qué papel cumple SOLVIBEL?<b aria-hidden="true">＋</b></summary>
          <p>Actuamos como comerciantes revendedores independientes. Seleccionamos productos de terceros, los ofrecemos a nuestros clientes y acompañamos el proceso de compra y atención.</p>
        </details>
        <details>
          <summary><span>02</span> ¿Para qué existe esta página?<b aria-hidden="true">＋</b></summary>
          <p>Es nuestro espacio de catálogo y atención: facilita descubrir productos, consultar información y realizar pedidos. No es la página oficial de los fabricantes ni de las marcas que puedan aparecer en los productos.</p>
        </details>
        <details>
          <summary><span>03</span> ¿Cómo compruebo un producto?<b aria-hidden="true">＋</b></summary>
          <p>Puedes escribirnos antes de comprar para confirmar disponibilidad, características, precio y cobertura de entrega. Queremos que tengas la información clara antes de tomar tu decisión.</p>
        </details>
      </div>
      <div className="transparency-signoff"><span>TRANSPARENCIA EN CADA COMPRA</span><span>Gracias por elegir SOLVIBEL ↗</span></div>
    </section>

    <section className="about-journey">
      <div className="journey-heading"><span className="eyebrow">HASTA DÓNDE LLEGAMOS</span><h2>Seguimos abriendo<br/><em>caminos.</em></h2></div>
      <div className="journey-copy"><p>Hoy llegamos a los destinos que tenemos habilitados en nuestra tienda. Queremos ampliar esa cobertura poco a poco y acercar SOLVIBEL a nuevos lugares.</p><Link className="text-link" href="/#destinos">Conoce nuestra cobertura ↗</Link></div>
    </section>
    <section className="about-bottom"><span className="eyebrow">SOLVIBEL · COLOMBIA</span><h2>Tu próximo favorito<br/><em>te está esperando.</em></h2><Link className="text-link" href="/#coleccion">Explorar bolsos ↗</Link></section>
    <footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/contacto">Contacto</Link><Link href="/preguntas-frecuentes">Preguntas frecuentes</Link><Link href="/envios-y-entregas">Envíos y entregas</Link><Link href="/cambios-y-devoluciones">Cambios y garantías</Link><Link href="/terminos-y-condiciones">Términos y condiciones</Link><Link href="/politicas-de-privacidad">Políticas de privacidad</Link><Link href="/">Volver al inicio</Link></footer>
  </main>;
}
