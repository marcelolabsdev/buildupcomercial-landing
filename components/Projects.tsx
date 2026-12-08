"use client";

import Image from "next/image";
import { useState } from "react";
import BeforeAfter from "./BeforeAfter";

const filters = [
  { value: "all", label: "Todos" },
  { value: "cafeterias", label: "Cafeterías" },
  { value: "heladerias", label: "Heladerías" },
  { value: "pastelerias", label: "Pastelerías" },
  { value: "restaurantes", label: "Restaurantes" },
];

const projects = [
  {
    cat: "cafeterias",
    img: "/img/cafe.jpg",
    alt: "Interior de cafetería de especialidad con mesas de madera",
    tag: "Cafetería de especialidad",
    title: "Concepto Cafetería · Barra y salón",
    full: true,
  },
  {
    cat: "heladerias",
    img: "/img/heladeria.jpg",
    alt: "Helado artesanal, detalle de producto",
    tag: "Heladería",
    title: "Concepto Gelateria · Vitrina y atención",
    full: false,
  },
  {
    cat: "pastelerias",
    img: "/img/pasteleria.jpg",
    alt: "Mostrador de panadería con panes y pastelería artesanal",
    tag: "Pastelería",
    title: "Concepto Boulangerie · Exhibición",
    full: false,
  },
  {
    cat: "restaurantes",
    img: "/img/restaurante.jpg",
    alt: "Interior cálido de restaurante con mesas y luz ambiente",
    tag: "Restaurante",
    title: "Concepto Restaurante · Salón y barra",
    full: false,
  },
  {
    cat: "cafeterias",
    img: "/img/equipamiento.jpg",
    alt: "Equipamiento y barra de cafetería",
    tag: "Equipamiento",
    title: "Puesta en marcha · Maquinaria y operación",
    full: false,
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  return (
    <section className="section section--dark section--tight" id="proyectos">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="eyebrow__num">04</span> Proyectos
            </p>
            <h2 className="section__title" data-reveal>
              Espacios que
              <br />
              <span className="copper">se convierten en marcas.</span>
            </h2>
          </div>
          <p className="section__intro" data-reveal>
            Una selección del estándar de diseño, materialidad y equipamiento que aplicamos
            en cada proyecto comercial.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filtrar proyectos" data-reveal>
          {filters.map((item) => (
            <button
              type="button"
              className={`filter${filter === item.value ? " is-active" : ""}`}
              data-filter={item.value}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
              key={item.value}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="projects" id="projects-grid">
          {projects.map((project) => {
            const visible = filter === "all" || project.cat === filter;
            return (
              <article
                className={`project${project.full ? " project--full" : ""}`}
                data-cat={project.cat}
                data-reveal
                hidden={!visible}
                key={project.title}
              >
                <div className="project__media">
                  <Image
                    src={project.img}
                    alt={project.alt}
                    fill
                    sizes={project.full ? "100vw" : "(min-width: 960px) 50vw, 100vw"}
                  />
                  <span className="tag-ref tag-ref--float">Referencial</span>
                </div>
                <div className="project__meta">
                  <span className="project__cat">{project.tag}</span>
                  <h3>{project.title}</h3>
                </div>
              </article>
            );
          })}
        </div>

        <p className="projects__note" data-reveal>
          Imágenes referenciales del estándar de diseño. El portafolio fotográfico de los
          proyectos Leone (Macul, Villa Alemana e Irarrázabal) está disponible en el dossier
          comercial.
        </p>

        <BeforeAfter
          beforeSrc="/img/antes.jpg"
          beforeAlt="Arquitecto dibujando el plano de un local antes de su habilitación"
          afterSrc="/img/despues.jpg"
          afterAlt="Interior de cafetería terminado y listo para operar"
          captionTitle="El punto de partida y el resultado."
          captionText="Así entendemos una transformación comercial: del local vacío a un negocio listo para operar."
          label="Comparar antes y después: local vacío y cafetería terminada"
        />

        <BeforeAfter
          beforeSrc="/img/obra.jpg"
          beforeAlt="Estructura de construcción en obra antes de la habilitación del local"
          afterSrc="/img/restaurante.jpg"
          afterAlt="Restaurante terminado, amoblado y en operación"
          captionTitle="De la obra a la apertura."
          captionText="La misma disciplina en todas las etapas: ejecución, terminaciones y puesta en marcha del local."
          label="Comparar antes y después: obra en ejecución y restaurante terminado"
        />
      </div>
    </section>
  );
}
