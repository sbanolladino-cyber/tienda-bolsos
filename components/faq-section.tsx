"use client";

import { useState } from "react";

const questions = [
  { q: "¿Cómo puedo realizar un pedido?", a: <>Agrega tus bolsos favoritos al carrito y continúa por WhatsApp. Confirmaremos contigo la disponibilidad, el precio, el destino, el costo del envío y el medio de pago antes de aceptar el pedido.</> },
  { q: "¿Agregar un bolso al carrito significa que ya está reservado?", a: <>No todavía. El carrito prepara tu solicitud, pero primero verificamos por WhatsApp que la referencia siga disponible. El pedido queda confirmado cuando acordamos todos los detalles.</> },
  { q: "¿A qué lugares realiza envíos SOLVIBEL?", a: <>Actualmente llegamos a Medellín, Riosucio y Bonafont. Si estás en otro lugar, puedes consultarnos para confirmar si tenemos cobertura.</> },
  { q: "¿Cuánto tarda en llegar mi pedido?", a: <>El tiempo habitual es de 2 a 5 días hábiles. Te confirmaremos el plazo estimado para tu destino antes de aceptar el pedido.</> },
  { q: "¿Cuánto cuesta el envío?", a: <>El valor depende del destino y de las condiciones logísticas. Te informaremos el costo exacto por WhatsApp antes de confirmar, para que conozcas el total de tu compra.</> },
  { q: "¿Qué medios de pago puedo utilizar?", a: <>En Medellín contamos con pago contra entrega. En Bonafont puedes pagar en efectivo o por transferencia en el momento de recibir el pedido, nunca por anticipado. Para Riosucio confirmamos el medio de pago contigo antes de aceptar la compra.</> },
  { q: "¿Los bolsos son fabricados por SOLVIBEL?", a: <>No. SOLVIBEL es una tienda independiente que comercializa y revende bolsos de diferentes proveedores. Puedes conocer más sobre nuestro papel en la sección <a href="/nosotros">Nosotros</a>.</> },
  { q: "¿Qué garantía tienen los productos?", a: <>Atendemos solicitudes por defectos de fábrica reportadas durante el primer mes, sin limitar la garantía legal que corresponda. Consulta las condiciones en nuestra <a href="/cambios-y-devoluciones">política de cambios y garantías</a>.</> },
  { q: "¿Puedo solicitar una devolución?", a: <>Las compras a distancia pueden estar amparadas por el derecho legal de retracto, generalmente dentro de los cinco días hábiles siguientes a la entrega y sujeto a excepciones. Revisa nuestra <a href="/cambios-y-devoluciones">política de cambios y devoluciones</a> para conocer los detalles.</> },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="home-faq" id="preguntas-frecuentes" aria-labelledby="home-faq-title">
      <div className="home-faq-intro">
        <span className="eyebrow">Estamos aquí para ayudarte</span>
        <h2 id="home-faq-title">Lo que quieres saber,<br/><em>antes de elegir.</em></h2>
        <p>Resolvemos tus dudas para que compres con tranquilidad. Abre cada pregunta y encuentra la respuesta.</p>
        <a className="home-faq-contact" href="https://wa.me/573216522200?text=Hola%20SOLVIBEL%2C%20tengo%20una%20pregunta." target="_blank" rel="noreferrer">¿Tienes otra pregunta? Escríbenos ↗</a>
        <span className="home-faq-watermark" aria-hidden="true">S.</span>
      </div>
      <div className="home-faq-list">
        {questions.map((item, index) => {
          const expanded = open === index;
          return (
            <article className={`home-faq-item ${expanded ? "is-open" : ""}`} key={item.q}>
              <h3>
                <button type="button" aria-expanded={expanded} aria-controls={`home-faq-answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>
                  <span className="home-faq-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="home-faq-question">{item.q}</span>
                  <span className="home-faq-toggle" aria-hidden="true">{expanded ? "−" : "+"}</span>
                </button>
              </h3>
              <div className="home-faq-answer" id={`home-faq-answer-${index}`} hidden={!expanded}>
                <p>{item.a}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
