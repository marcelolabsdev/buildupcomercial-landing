"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const showAll = () => {
      elements.forEach((element) => element.setAttribute("data-reveal-in", ""));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          const parent = element.parentElement;
          const siblings = parent
            ? Array.from(parent.children).filter(
                (node) => node instanceof HTMLElement && node.hasAttribute("data-reveal")
              )
            : [];
          const index = Math.max(0, siblings.indexOf(element));

          element.style.transitionDelay = `${Math.min(index, 5) * 70}ms`;
          // Atributo en vez de clase: React reescribe className al re-renderizar
          // (p. ej. al abrir una pregunta del FAQ) y borraría la clase.
          element.setAttribute("data-reveal-in", "");
          observer.unobserve(element);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    const onError = () => showAll();
    window.addEventListener("error", onError);

    return () => {
      observer.disconnect();
      window.removeEventListener("error", onError);
    };
  }, []);

  return null;
}
