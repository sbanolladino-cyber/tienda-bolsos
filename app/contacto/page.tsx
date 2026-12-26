import Link from "next/link";
import SiteHeader from "@/components/site-header";
export const metadata = { title: "Contacto | SOLVIBEL", description: "Canales de atención al cliente de SOLVIBEL en Colombia." };
export default function InfoPage() { return <main className="site">
<div className="topbar">SOLVIBEL · Información clara para cada compra</div><SiteHeader/>
<div className="breadcrumbs"><Link href="/">Inicio</Link> / Contacto</div>
<section className="legal-page"><div className="legal-heading"><span className="eyebrow">ESTAMOS PARA AYUDARTE</span><h1>Hablemos<br/><em>contigo.</em></h1><p>Última actualización: 25 de diciembre de 2026</p></div>
<div className="legal-content"><p>¿Tienes preguntas sobre una referencia, quieres confirmar un pedido o necesitas ayuda después de recibirlo? Escríbenos.</p>
<h2>Atención por WhatsApp</h2><p><strong>+57 321 652 2200</strong></p><p><a href="https://wa.me/573216522200?text=Hola%20SOLVIBEL%2C%20quiero%20recibir%20informaci%C3%B3n." target="_blank" rel="noreferrer">Escribir a SOLVIBEL por WhatsApp ↗</a></p>
<h2>Correo electrónico</h2><p><a href="mailto:solvibeltech@gmail.com">solvibeltech@gmail.com</a></p>
<h2>Domicilio</h2><p>Medellín, Antioquia, Colombia.</p>
<h2>¿Qué información debes incluir?</h2><p>Si consultas por un pedido, comparte tu nombre, fecha aproximada de compra y una breve descripción. Para una garantía, adjunta fotos o videos si ayudan a explicar la situación. No envíes claves ni datos bancarios completos.</p>
<h2>Pedidos y reclamaciones</h2><p>La disponibilidad, el costo de envío, el plazo y el medio de pago se confirman antes de aceptar cada pedido. Puedes usar WhatsApp o correo para presentar preguntas, peticiones, quejas, reclamos o solicitudes relacionadas con tus datos personales.</p>
<p className="legal-note">Para consultas o reclamaciones: WhatsApp +57 321 652 2200 · solvibeltech@gmail.com. Esta información no limita los derechos reconocidos por la legislación colombiana.</p><Link className="text-link" href="/">Volver a SOLVIBEL ↗</Link></div></section>
<footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/nosotros">Nosotros</Link><Link href="/contacto">Contacto</Link><Link href="/terminos-y-condiciones">Términos</Link><Link href="/politicas-de-privacidad">Privacidad</Link><Link href="/">Inicio</Link></footer></main>; }
