const items = [
  {
    num: "01",
    title: "Visión de negocio",
  },
  {
    num: "02",
    title: "Cumplimiento normativo",
  },
  {
    num: "03",
    title: "Operación real",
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

        <div className="diff__grid">
          {items.map((item) => (
            <article className="diff__item" data-reveal key={item.num}>
              <span className="diff__num">{item.num}</span>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}