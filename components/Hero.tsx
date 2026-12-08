"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (imageRef.current) {
          const y = Math.min(window.scrollY, window.innerHeight);
          imageRef.current.style.transform = `translateY(${y * 0.16}px)`;
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero" id="inicio">
      <div className="hero__media">
        <Image
          ref={imageRef}
          src="/img/hero.jpg"
          alt="Interior de una cafetería con plantas, sillas de mimbre y luz natural"
          fill
          priority
          sizes="100vw"
          style={{ height: "112%" }}
        />
      </div>
      <div className="hero__scrim" aria-hidden="true"></div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light" data-reveal>
            Diseño · Construcción · Habilitación
          </p>
          <h1 className="hero__title" data-reveal>
            Transformamos espacios.
            <br />
            <span className="copper">Construimos negocios.</span>
          </h1>
          <p className="hero__lead" data-reveal>
            Desde la primera idea hasta la apertura de tu local. Desarrollamos proyectos
            gastronómicos y comerciales integrales, coordinando cada etapa bajo una misma
            dirección.
          </p>
          <div className="hero__actions" data-reveal>
            <a href="#contacto" className="btn btn--copper">
              Cotiza tu proyecto
            </a>
            <a href="#proyectos" className="btn btn--ghost">
              Ver proyectos
            </a>
          </div>
        </div>

        <p className="hero__vertical" aria-hidden="true">BUILD UP COMERCIAL · CHILE</p>
      </div>

      <div className="container hero__bottom">
        <div className="stat" data-reveal>
          <span className="stat__num">03</span>
          <span className="stat__label">
            Locales Leone
            <br />
            desarrollados
          </span>
        </div>
        <div className="stat" data-reveal>
          <span className="stat__num">02</span>
          <span className="stat__label">
            Regiones
            <br />
            de operación
          </span>
        </div>
        <div className="stat" data-reveal>
          <span className="stat__num">
            100<span className="stat__pct">%</span>
          </span>
          <span className="stat__label">
            Acompañamiento
            <br />
            llave en mano
          </span>
        </div>
        <a href="#nosotros" className="hero__scroll" aria-label="Bajar a la siguiente sección">
          <span className="hero__scroll-line"></span>
          <span>Descubre más</span>
        </a>
      </div>
    </section>
  );
}
