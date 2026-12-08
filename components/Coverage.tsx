const areas = [
  {
    code: "RM",
    title: "Región Metropolitana",
    text: "Santiago y comunas aledañas. Base de operaciones, diseño y dirección de proyectos.",
    ghost: false,
  },
  {
    code: "V",
    title: "Región de Valparaíso",
    text: "Villa Alemana, Viña del Mar, Quilpué, Valparaíso y zona interior.",
    ghost: false,
  },
  {
    code: "CL",
    title: "Resto de Chile",
    text: "Coordinación de equipos regionales y supervisión técnica para proyectos fuera de zona.",
    ghost: true,
  },
];

export default function Coverage() {
  return (
    <section className="section section--light section--tight">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__num">07</span> Cobertura
            </p>
            <h2 className="section__title" data-reveal>
              Cobertura nacional.
              <br />
              <span className="ink-soft">Ejecución local.</span>
            </h2>
          </div>
          <p className="section__intro" data-reveal>
            Operamos desde la Región Metropolitana y la Región de Valparaíso, con
            especialistas y contratistas para ejecutar proyectos en todo Chile.
          </p>
        </div>

        <div className="coverage">
          {areas.map((area) => (
            <article
              className={`coverage__card${area.ghost ? " coverage__card--ghost" : ""}`}
              data-reveal
              key={area.code}
            >
              <span className="coverage__code">{area.code}</span>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
