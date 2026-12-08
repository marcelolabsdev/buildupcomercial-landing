import Image from "next/image";

export default function About() {
  return (
    <section className="section section--dark" id="nosotros">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">01</span> Quiénes somos
          </p>
          <h2 className="section__title" data-reveal>
            No solo construimos locales.
            <br />
            Desarrollamos <span className="copper">negocios que funcionan.</span>
          </h2>
        </div>

        <div className="about">
          <div className="about__copy">
            <p className="lead" data-reveal>
              BUILD UP COMERCIAL nace de la experiencia directa en el desarrollo,
              habilitación y operación de establecimientos gastronómicos y comerciales.
            </p>
            <p data-reveal>
              Nuestro propósito es entregar soluciones integrales a empresarios,
              emprendedores e inversionistas que buscan transformar un espacio comercial en
              un negocio funcional, atractivo y preparado para operar.
            </p>
            <p data-reveal>
              Integramos diseño arquitectónico, construcción, equipamiento, gestión
              documental y planificación comercial, coordinando cada etapa del proyecto
              bajo una misma dirección.
            </p>
            <p className="about__quote" data-reveal>
              “Nuestra visión es convertirnos en un referente nacional en el desarrollo de
              espacios comerciales bajo la modalidad llave en mano.”
            </p>
          </div>

          <figure className="about__media" data-reveal>
            <Image
              src="/img/obra.jpg"
              alt="Estructura de construcción: experiencia real en obra"
              fill
              sizes="(min-width: 960px) 45vw, 100vw"
            />
            <figcaption>
              <span className="tag-ref">Imagen referencial</span>
              Habilitación comercial · Obra en proceso
            </figcaption>
          </figure>
        </div>

        <div className="values">
          <article className="value" data-reveal>
            <span className="value__num">01</span>
            <h3>Calidad</h3>
            <p>
              Terminaciones y estándares constructivos pensados para resistir el uso diario
              de un negocio.
            </p>
          </article>
          <article className="value" data-reveal>
            <span className="value__num">02</span>
            <h3>Confianza</h3>
            <p>
              Un solo responsable de principio a fin, con información clara, plazos y
              presupuestos definidos.
            </p>
          </article>
          <article className="value" data-reveal>
            <span className="value__num">03</span>
            <h3>Funcionalidad</h3>
            <p>
              Cada decisión de diseño responde a la operación real del negocio y a sus
              objetivos comerciales.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
