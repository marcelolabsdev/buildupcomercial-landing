"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#metodo", label: "Método" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      id="site-header"
    >
      <div className="container header__inner">
        <a href="#inicio" className="brand" aria-label="BUILD UP COMERCIAL — inicio">
          <Image
            src="/img/logo-buildup.png"
            alt=""
            width={256}
            height={131}
            className="brand__mark"
            priority
          />
          <span className="brand__text">
            <span className="brand__name">BUILD UP</span>
            <span className="brand__sub">C O M E R C I A L</span>
          </span>
        </a>

        <nav
          className={`nav${open ? " is-open" : ""}`}
          id="nav"
          aria-label="Navegación principal"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav__link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#contacto" className="btn btn--copper nav__cta" onClick={closeMenu}>
            Cotiza tu proyecto
          </a>
        </nav>

        <button
          className="menu-toggle"
          id="menu-toggle"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
