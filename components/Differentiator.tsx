const items = [
  {
    num: "01",
    title: "Visión de negocio",
    text: "El local se diseña para vender, operar y crecer. No solo para verse bien en una fotografía.",
  },
  {
    num: "02",
    title: "Cumplimiento normativo",
    text: "Conocemos los requerimientos sanitarios y municipales que debe cumplir un establecimiento.",
  },
  {
    num: "03",
    title: "Operación real",
    text: "Sabemos qué equipamiento, flujos y terminaciones resisten el día a día de un negocio.",
  },
];

export default function Differentiator() {
  return (
    <section className="section section--acero">
      <div className="container diff">
        <p className="eyebrow eyebrow--light" data-reveal>
          <span className="eyebrow__num">05</span> Nuestra diferencia
        </p>
        <h2 className="diff__title" data-reveal>
          Sabemos cómo funciona una cafetería.
          <br />
          <span className="copper">Porque también las operamos.</span>
        </h2>
        <p className="diff__lead" data-reveal>
          La experiencia de desarrollar y operar cafeterías propias cambia la forma de
          construir. Diseñamos pensando en los flujos de trabajo, el costo por metro
          cuadrado, la mantención, la normativa y el retorno de cada decisión.
        </p>

        <div className="diff__grid">
          {items.map((item) => (
            <article className="diff__item" data-reveal key={item.num}>
              <span className="diff__num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
