"use client";

import { useState } from "react";

const faqs = [
  {
    question: "¿Cuánto cuesta habilitar una cafetería?",
    answer:
      "Depende de la superficie, el estado del inmueble, las instalaciones existentes y el nivel de equipamiento. Un proyecto de transformación comercial suele partir entre $8 y $25 millones, mientras que un llave en mano completo puede superar los $30 millones. Entregamos un presupuesto detallado por partidas antes de comenzar.",
  },
  {
    question: "¿Se encargan de los permisos sanitarios y municipales?",
    answer:
      "Sí. Coordinamos la documentación y los trámites ante la SEREMI de Salud, la Dirección de Obras Municipales y los departamentos de Rentas y Patentes. Nos hacemos cargo del cumplimiento técnico y de la gestión, aunque la aprobación final corresponde siempre a la autoridad competente.",
  },
  {
    question: "¿Trabajan en todo Chile?",
    answer:
      "Nuestra base operativa está en la Región Metropolitana y Valparaíso. Para proyectos en otras regiones coordinamos equipos y especialistas locales, con dirección y supervisión de nuestro equipo.",
  },
  {
    question: "¿Puedo contratar solo el diseño o solo la construcción?",
    answer:
      "Sí. Trabajamos por etapas según lo que necesites: evaluación de local, diseño, obra, mobiliario, equipamiento o gestión de permisos. También podemos desarrollar el proyecto completo llave en mano.",
  },
  {
    question: "¿Cuánto demora un proyecto?",
    answer:
      "Un proyecto de habilitación comercial suele tomar entre 2 y 6 meses, según la superficie, la complejidad de las instalaciones y los plazos de permisos. En la evaluación inicial entregamos una planificación referencial por etapas.",
  },
  {
    question: "¿Pueden evaluar un local antes de que firme el arriendo?",
    answer:
      "Es lo que recomendamos. Revisamos factibilidad técnica, sanitaria, normativa y comercial del inmueble para evitar que firmes un arriendo con condiciones que impidan o encarezcan tu proyecto.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section section--dark">
      <div className="container faq">
        <div className="faq__aside">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">09</span> Preguntas frecuentes
          </p>
          <h2 className="section__title" data-reveal>
            Antes de
            <br />
            <span className="copper">invertir.</span>
          </h2>
          <p className="section__intro" data-reveal>
            Las dudas que más escuchamos cuando alguien decide abrir un local comercial en
            Chile.
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div className={`faq__item${isOpen ? " is-open" : ""}`} data-reveal key={faq.question}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq__icon" aria-hidden="true"></span>
                </button>
                <div className="faq__a">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
