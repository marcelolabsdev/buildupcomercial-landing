import Image from "next/image";

type Brand = {
  name: string;
  src: string;
  width: number;
  height: number;
  className: string;
  href: string;
};

// Marcas y proveedores presentes en los proyectos. No son clientes ni socios:
// el texto de la franja lo deja claro.
const brands: Brand[] = [
  {
    name: "Bosch",
    src: "/img/brands/bosch.png",
    width: 640,
    height: 146,
    className: "brands__logo brands__logo--bosch",
    href: "https://www.bosch.cl/",
  },
  {
    name: "Masisa",
    src: "/img/brands/masisa.png",
    width: 250,
    height: 33,
    className: "brands__logo brands__logo--masisa",
    href: "https://www.masisa.com/",
  },
  {
    name: "Design Soluciones Constructivas",
    src: "/img/brands/design.png",
    width: 107,
    height: 85,
    className: "brands__logo brands__logo--design",
    href: "https://designsa.cl/",
  },
];

export default function Brands() {
  return (
    <section className="brands" aria-labelledby="marcas">
      <div className="container brands__inner">
        <div className="brands__text" data-reveal>
          <h2 className="eyebrow brands__title" id="marcas">
            Marcas y proveedores
          </h2>
          <p>
            En obra, mobiliario y equipamiento incorporamos productos de marcas reconocidas,
            según las necesidades de cada proyecto.
          </p>
        </div>

        <ul className="brands__list">
          {brands.map((brand) => (
            <li className="brands__item" data-reveal key={brand.src}>
              <a
                className="brands__link"
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={brand.src}
                  alt={brand.name}
                  width={brand.width}
                  height={brand.height}
                  className={brand.className}
                />
                <span className="sr-only">(se abre en pestaña nueva)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
