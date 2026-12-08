import type { ReactNode } from "react";

type Service = {
  num: string;
  title: string;
  text: string;
  icon: ReactNode;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
} as const;

const services: Service[] = [
  {
    num: "01",
    title: "Evaluación y factibilidad",
    text: "Revisamos el inmueble antes de invertir: condiciones técnicas, sanitarias, normativas y comerciales.",
    icon: (
      <svg {...iconProps}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Diseño y arquitectura",
    text: "Distribución de espacios, renders, materiales, iluminación, identidad comercial y mobiliario.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20h16M6 20V9l6-5 6 5v11" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Construcción y remodelación",
    text: "Ejecución y coordinación de obra: revestimientos, instalaciones, pisos, cielos y terminaciones.",
    icon: (
      <svg {...iconProps}>
        <path d="M14 5l5 5-8 8H6v-5l8-8Z" />
        <path d="M12 7l5 5" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Fabricación de mobiliario",
    text: "Barras, mesones, exhibidores y piezas a medida, diseñadas para el espacio y su operación.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 9l9-5 9 5-9 5-9-5Z" />
        <path d="M3 9v6l9 5 9-5V9" />
        <path d="M12 14v6" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Equipamiento integral",
    text: "Selección, adquisición e instalación de maquinaria y equipamiento gastronómico.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
        <path d="M16 9h2a2 2 0 0 1 0 4h-2" />
        <path d="M6 4v1M9 4v1M12 4v1" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Gestión de permisos",
    text: "Coordinación de trámites ante SEREMI de Salud, Dirección de Obras Municipales y Rentas.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h9l4 4v14H6V3Z" />
        <path d="M15 3v4h4" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "Proyectos llave en mano",
    text: "Desarrollo completo, desde la planificación hasta la entrega y la puesta en marcha del negocio.",
    icon: (
      <svg {...iconProps}>
        <circle cx="8" cy="8" r="4" />
        <path d="M11 11l9 9M16 16l2-2M18 18l2-2" />
      </svg>
    ),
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
            Coordinamos el proyecto completo o las etapas que necesites. Diseño, obra,
            mobiliario, equipamiento y permisos, integrados en una misma dirección técnica y
            comercial.
          </p>
        </div>

        <div className="services">
          {services.map((service) => (
            <article className="service" data-reveal key={service.num}>
              <div className="service__top">
                <span className="service__icon" aria-hidden="true">
                  {service.icon}
                </span>
                <span className="service__num">{service.num}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}

          <a href="#contacto" className="service service--cta" data-reveal>
            <div>
              <span className="service__num">08</span>
              <h3>¿No sabes por dónde empezar?</h3>
              <p>Conversemos. Evaluamos tu idea y te orientamos antes de invertir.</p>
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
