import Image from "next/image";

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="final-cta__media">
        <Image src="/img/cta.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="container final-cta__inner">
        <p className="eyebrow eyebrow--light" data-reveal>
          Hablemos de tu proyecto
        </p>
        <h2 className="final-cta__title" data-reveal>
          De un espacio vacío
          <br />
          a un gran negocio.
        </h2>
        <p className="final-cta__lead" data-reveal>
          Cuéntanos tu idea. Nosotros la convertimos en un proyecto construido, equipado y
          listo para operar.
        </p>
        <a href="#contacto" className="btn btn--copper btn--lg" data-reveal>
          Cotiza tu proyecto
        </a>
      </div>
    </section>
  );
}
