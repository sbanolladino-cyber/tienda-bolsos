import Link from "next/link";
import SiteHeader from "@/components/site-header";
export const metadata = { title: "Preguntas frecuentes | SOLVIBEL", description: "Respuestas sobre pedidos, pagos, cobertura, envíos y garantías SOLVIBEL." };
export default function InfoPage() { return <main className="site">
<div className="topbar">SOLVIBEL · Información clara para cada compra</div><SiteHeader/>
<div className="breadcrumbs"><Link href="/">Inicio</Link> / Preguntas frecuentes</div>
<section className="legal-page"><div className="legal-heading"><span className="eyebrow">TE AYUDAMOS</span><h1>Preguntas<br/><em>frecuentes.</em></h1><p>Última actualización: 25 de diciembre de 2026</p></div>
<div className="legal-content"><p>Respuestas rápidas para que compres con mayor tranquilidad. Si no encuentras lo que necesitas, escríbenos.</p>
<h2>¿Cómo hago un pedido?</h2><p>Agrega los bolsos al carrito y continúa por WhatsApp. Confirmaremos disponibilidad, precio, destino, envío y pago antes de aceptar.</p>
<h2>¿Agregar al carrito reserva el producto?</h2><p>No. La disponibilidad se verifica por WhatsApp y el pedido se confirma al acordar los detalles.</p>
<h2>¿A qué lugares realizan envíos?</h2><p>Actualmente a Medellín, Riosucio y Bonafont.</p>
<h2>¿Cuánto tarda la entrega?</h2><p>El tiempo habitual es de 2 a 5 días hábiles. Confirmaremos el plazo estimado antes de aceptar el pedido.</p>
<h2>¿Cuánto cuesta el envío?</h2><p>Depende del destino. Te diremos el valor exacto por WhatsApp antes de confirmar.</p>
<h2>¿Qué medios de pago aceptan?</h2><p>En Medellín hay pago contra entrega. En Bonafont puedes pagar en efectivo o por transferencia en el momento de la entrega, no antes. Para Riosucio confirmamos el medio de pago directamente antes de aceptar.</p>
<h2>¿Los bolsos son fabricados por SOLVIBEL?</h2><p>No. Somos una tienda independiente que selecciona, compra y revende productos de diferentes proveedores. Lee <Link href="/nosotros">Nosotros</Link>.</p>
<h2>¿Qué garantía tienen?</h2><p>Atendemos solicitudes por defectos de fábrica reportadas durante el primer mes, sin reducir la garantía legal que corresponda al producto. Consulta la <Link href="/cambios-y-devoluciones">política de cambios y garantías</Link>.</p>
<h2>¿Puedo devolver un bolso si cambio de opinión?</h2><p>Las compras a distancia pueden estar amparadas por el retracto legal, generalmente dentro de los cinco días hábiles siguientes a la entrega y sujeto a excepciones. Revisa la política completa.</p>
<h2>¿Cómo contacto a SOLVIBEL?</h2><p>WhatsApp +57 321 652 2200 o solvibeltech@gmail.com. Visita <Link href="/contacto">Contacto</Link>.</p>
<p className="legal-note">Para consultas o reclamaciones: WhatsApp +57 321 652 2200 · solvibeltech@gmail.com. Esta información no limita los derechos reconocidos por la legislación colombiana.</p><Link className="text-link" href="/">Volver a SOLVIBEL ↗</Link></div></section>
<footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/nosotros">Nosotros</Link><Link href="/contacto">Contacto</Link><Link href="/terminos-y-condiciones">Términos</Link><Link href="/politicas-de-privacidad">Privacidad</Link><Link href="/">Inicio</Link></footer></main>; }
