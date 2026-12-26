import Link from "next/link";
import SiteHeader from "@/components/site-header";
export const metadata = { title: "Envíos y entregas | SOLVIBEL", description: "Cobertura, tiempos y coordinación de envíos SOLVIBEL." };
export default function InfoPage() { return <main className="site">
<div className="topbar">SOLVIBEL · Información clara para cada compra</div><SiteHeader/>
<div className="breadcrumbs"><Link href="/">Inicio</Link> / Envíos y entregas</div>
<section className="legal-page"><div className="legal-heading"><span className="eyebrow">COBERTURA Y LOGÍSTICA</span><h1>Envíos y<br/><em>entregas.</em></h1><p>Última actualización: 25 de diciembre de 2026</p></div>
<div className="legal-content"><p>Te contamos dónde podemos entregar tu pedido, cuánto puede tardar y cómo confirmamos el valor del envío.</p>
<h2>1. Zonas de cobertura</h2><ul><li>Medellín, Antioquia.</li><li>Riosucio, Caldas.</li><li>Bonafont, corregimiento de Riosucio, Caldas.</li></ul><p>Por ahora no tenemos cobertura confirmada en otros destinos.</p>
<h2>2. Tiempo estimado</h2><p>El tiempo habitual de entrega es de 2 a 5 días hábiles, sujeto a la ruta y operación logística. Antes de aceptar el pedido te informaremos el plazo estimado aplicable.</p>
<h2>3. Costo del envío</h2><p>El costo depende del destino y de las condiciones logísticas. Te comunicaremos el valor exacto por WhatsApp antes de confirmar. No se despachará un pedido sin que conozcas y aceptes el costo total.</p>
<h2>4. Preparación y despacho</h2><p>Primero verificamos por WhatsApp la disponibilidad, el precio, el destino y el envío. Una vez confirmados los datos, preparamos y despachamos el pedido.</p>
<h2>5. Medios de pago por destino</h2><ul><li><strong>Medellín:</strong> pago contra entrega.</li><li><strong>Bonafont:</strong> efectivo o transferencia en el momento de la entrega; no se solicita pago anticipado.</li><li><strong>Riosucio:</strong> el medio de pago se confirma directamente antes de aceptar el pedido.</li></ul>
<h2>6. Novedades</h2><p>Verifica que los datos de contacto y dirección sean correctos. Si hay retrasos, pérdida, daño o falta de disponibilidad, comunícate con nosotros para gestionar la novedad. Se respetarán tus derechos legales.</p>
<p className="legal-note">Para consultas o reclamaciones: WhatsApp +57 321 652 2200 · solvibeltech@gmail.com. Esta información no limita los derechos reconocidos por la legislación colombiana.</p><Link className="text-link" href="/">Volver a SOLVIBEL ↗</Link></div></section>
<footer className="footer"><Link className="wordmark" href="/"><img className="brand-logo-image" src="/solvibel-logo.webp" alt="SOLVIBEL"/></Link><span>© {new Date().getFullYear()} · SOLVIBEL</span><Link href="/nosotros">Nosotros</Link><Link href="/contacto">Contacto</Link><Link href="/terminos-y-condiciones">Términos</Link><Link href="/politicas-de-privacidad">Privacidad</Link><Link href="/">Inicio</Link></footer></main>; }
