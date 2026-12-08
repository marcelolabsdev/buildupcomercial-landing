import QuoteForm from "./QuoteForm";
import { site } from "@/lib/site";

export default function QuoteSection() {
  return (
    <section className="section section--light quote-section" id="contacto">
      <div className="container quote">
        <div className="quote__aside">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">08</span> Cotiza tu proyecto
          </p>
          <h2 className="section__title" data-reveal>
            Tu próximo negocio
            <br />
            <span className="ink-soft">comienza aquí.</span>
          </h2>
          <p className="section__intro" data-reveal>
            Completa el formulario y recibe una primera evaluación de tu proyecto. Sin costo
            y sin compromiso.
          </p>

          <ul className="quote__benefits" data-reveal>
            <li>Evaluación inicial de factibilidad</li>
            <li>Orientación de inversión por etapas</li>
            <li>Respuesta en menos de 24 horas hábiles</li>
          </ul>

          <div className="quote__direct" data-reveal>
            <p className="quote__direct-label">Prefieres hablar ahora</p>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>

          <div className="quote__direct" data-reveal>
            <p className="quote__direct-label">Oficina</p>
            <address>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region}
            </address>
          </div>
        </div>

        <div className="quote__form-wrap" data-reveal>
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
