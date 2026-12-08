"use client";

import { useState } from "react";
import { faqs } from "@/lib/faq";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section section--dark">
      <div className="container faq">
        <div className="faq__aside">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">09</span> Preguntas frecuentes
          </p>
          <h2 className="section__title" data-reveal>
            Antes de
            <br />
            <span className="copper">invertir.</span>
          </h2>
          <p className="section__intro" data-reveal>
            Las dudas que más escuchamos cuando alguien decide abrir un local comercial en
            Chile.
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div className={`faq__item${isOpen ? " is-open" : ""}`} data-reveal key={faq.question}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq__icon" aria-hidden="true"></span>
                </button>
                <div className="faq__a">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
