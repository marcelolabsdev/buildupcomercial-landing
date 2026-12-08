const steps = [
  {
    num: "01",
    title: "Conocemos tu proyecto",
    text: "Identificamos tu idea, presupuesto, ubicación y objetivos comerciales.",
  },
  {
    num: "02",
    title: "Evaluamos el inmueble",
    text: "Revisamos factibilidad técnica, normativa, sanitaria y operacional antes de firmar.",
  },
  {
    num: "03",
    title: "Diseñamos tu negocio",
    text: "Desarrollamos la propuesta arquitectónica, comercial y de identidad visual.",
  },
  {
    num: "04",
    title: "Definimos la inversión",
    text: "Presentamos presupuesto, alcance por partidas y planificación de obra.",
  },
  {
    num: "05",
    title: "Construimos y equipamos",
    text: "Coordinamos la ejecución y todas las especialidades técnicas del proyecto.",
  },
  {
    num: "06",
    title: "Gestionamos la habilitación",
    text: "Coordinamos la documentación y los permisos aplicables ante cada autoridad.",
  },
  {
    num: "07",
    title: "Entregamos tu proyecto",
    text: "Entrega conforme al alcance contratado y acompañamiento en la puesta en marcha.",
  },
];

export default function Method() {
  return (
    <section className="section section--dark" id="metodo">
      <div className="container method">
        <div className="method__aside">
          <div className="method__sticky">
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__num">03</span> Metodología
            </p>
            <h2 className="section__title" data-reveal>
              Un proceso
              <br />
              <span className="copper">claro y controlado.</span>
            </h2>
            <p className="section__intro" data-reveal>
              Siete etapas, un solo interlocutor. Sabes en qué punto está tu proyecto,
              cuánto cuesta y qué viene después.
            </p>
            <a href="#contacto" className="btn btn--line" data-reveal>
              Agenda una evaluación
            </a>
          </div>
        </div>

        <ol className="steps">
          {steps.map((step) => (
            <li className="step" data-reveal key={step.num}>
              <span className="step__num">{step.num}</span>
              <div className="step__body">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
