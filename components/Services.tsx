import Image from "next/image";

type Service = {
  num: string;
  title: string;
  text: string;
  img: string;
  alt: string;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
} as const;

// Cuatro bloques con foto: cada tarjeta agrupa etapas que antes estaban
// separadas en siete tarjetas con texto.
const services: Service[] = [
  {
    num: "01",
    title: "Evaluación y diseño",
    text: "Revisamos el local y diseñamos tu proyecto.",
    img: "/img/serv-diseno.webp",
    alt: "Manos dibujando un plano con lápiz y regla sobre una mesa de madera",
  },
  {
    num: "02",
    title: "Construcción y remodelación",
    text: "Obra, instalaciones y terminaciones.",
    img: "/img/serv-obra.webp",
    alt: "Trabajadores con chaleco naranja en una obra de construcción",
  },
  {
    num: "03",
    title: "Mobiliario y equipamiento",
    text: "Barras a medida, maquinaria y vitrinas.",
    img: "/img/serv-mobiliario.webp",
    alt: "Personas cortando madera con sierra en un taller de carpintería",
  },
  {
    num: "04",
    title: "Permisos y llave en mano",
    text: "Trámites, entrega y puesta en marcha.",
    img: "/img/serv-entrega.webp",
    alt: "Letrero de abierto en la vitrina de un local comercial",
  },
];

export default function Services() {
  return (
    <section className="section section--light" id="servicios">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__num">02</span> Servicios
            </p>
            <h2 className="section__title" data-reveal>
              Un solo equipo.
              <br />
              <span className="ink-soft">Todas las etapas.</span>
            </h2>
          </div>
          <p className="section__intro" data-reveal>
            El proyecto completo o las etapas que necesites.
          </p>
        </div>

        <div className="services">
          {services.map((service) => (
            <article className="service" data-reveal key={service.num}>
              <div className="service__media">
                <Image
                  src={service.img}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 961px) 25vw, (min-width: 641px) 50vw, 100vw"
                />
                <span className="tag-ref tag-ref--float">Referencial</span>
              </div>
              <div className="service__body">
                <span className="service__num">{service.num}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </article>
          ))}

          <a href="#contacto" className="service service--cta" data-reveal>
            <div>
              <h3>¿No sabes por dónde empezar?</h3>
              <p>Evaluamos tu idea antes de invertir.</p>
            </div>
            <span className="service__arrow" aria-hidden="true">
              <svg {...iconProps}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}