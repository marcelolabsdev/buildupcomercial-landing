import Image from "next/image";

const checklist = [
  "Máquinas de espresso, molinos y sistemas de agua",
  "Vitrinas, refrigeración y equipamiento de exhibición",
  "Mobiliario comercial y barras fabricadas a medida",
  "Instalaciones eléctricas, sanitarias y de extracción",
  "Puesta en marcha, proveedores y sistema de ventas",
];

export default function Equipment() {
  return (
    <section className="section section--dark">
      <div className="container equip">
        <figure className="equip__media" data-reveal>
          <Image
            src="/img/equipamiento.jpg"
            alt="Barra y equipamiento de cafetería"
            fill
            sizes="(min-width: 960px) 45vw, 100vw"
          />
          <figcaption>
            <span className="tag-ref">Imagen referencial</span>
          </figcaption>
        </figure>

        <div className="equip__content">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">06</span> Equipamiento
          </p>
          <h2 className="section__title" data-reveal>
            Equipamos para operar.
            <br />
            <span className="copper">No solo para exhibir.</span>
          </h2>
          <p className="section__intro" data-reveal>
            Seleccionamos cada equipo según el concepto, el volumen de venta y el presupuesto
            del proyecto. Después de la entrega, el negocio tiene que funcionar.
          </p>
          <ul className="checklist" data-reveal>
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn--copper" data-reveal>
            Cotiza tu equipamiento
          </a>
        </div>
      </div>
    </section>
  );
}
