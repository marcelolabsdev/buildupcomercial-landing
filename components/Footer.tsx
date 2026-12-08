import Image from "next/image";
import CurrentYear from "./CurrentYear";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="#inicio" className="brand" aria-label="BUILD UP COMERCIAL — inicio">
            <Image
              src="/img/logo-buildup.png"
              alt=""
              width={256}
              height={131}
              className="brand__mark"
            />
            <span className="brand__text">
              <span className="brand__name">BUILD UP</span>
              <span className="brand__sub">C O M E R C I A L</span>
            </span>
          </a>
          <p className="footer__tagline">{site.slogan}.</p>
          <p className="footer__desc">
            Diseño, construcción, equipamiento y habilitación integral de locales
            comerciales en Chile.
          </p>
        </div>

        <div className="footer__col">
          <h4>Contacto</h4>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <span>Santiago · Región Metropolitana</span>
          <span>Villa Alemana · Región de Valparaíso</span>
        </div>

        <div className="footer__col">
          <h4>Navegación</h4>
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#metodo">Método</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer__col">
          <h4>Oficina</h4>
          <span>{site.address.street}</span>
          <span>
            {site.address.city}, {site.address.region}
          </span>
          <span>Chile</span>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © <CurrentYear /> {site.legalName}. Todos los derechos reservados.
        </p>
        <p className="footer__credit">Santiago · Chile</p>
        <a href="#inicio" className="footer__up">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}
