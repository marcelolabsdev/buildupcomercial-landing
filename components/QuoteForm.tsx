"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const TOTAL_STEPS = 4;
const stepLabels = ["Negocio", "Local", "Inversión", "Contacto"];

export default function QuoteForm() {
  const [current, setCurrent] = useState(0);
  const [summary, setSummary] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const getStep = (index: number) =>
    formRef.current?.querySelectorAll<HTMLElement>(".form-step")[index];

  const validateStep = (): boolean => {
    const step = getStep(current);
    if (!step) return false;

    const inputs = Array.from(step.querySelectorAll<HTMLInputElement>("input"));
    for (const input of inputs) {
      if (!input.checkValidity()) {
        input.reportValidity();
        return false;
      }
    }

    const phone = step.querySelector<HTMLInputElement>('input[type="tel"]');
    if (phone && phone.value.trim()) {
      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 8) {
        phone.setCustomValidity("Ingresa un teléfono válido.");
        phone.reportValidity();
        phone.setCustomValidity("");
        return false;
      }
    }

    return true;
  };

  const buildSummary = () => {
    if (!formRef.current) return "";
    const data = new FormData(formRef.current);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const negocio = value("negocio") || "Por definir";
    const ciudad = value("ciudad") || "Por definir";
    const local = value("local") || "Por definir";
    const metros = value("metros");
    const presupuesto = value("presupuesto") || "Por definir";
    const surface = metros ? `${metros} m²` : "Superficie por definir";

    return `Resumen: ${negocio} en ${ciudad} · ${local} · ${surface} · Inversión: ${presupuesto}`;
  };

  useEffect(() => {
    if (current === TOTAL_STEPS - 1) setSummary(buildSummary());
    // buildSummary solo depende del DOM del formulario.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const goNext = () => {
    if (!validateStep()) return;
    setCurrent((value) => Math.min(value + 1, TOTAL_STEPS - 1));
  };

  const goBack = () => {
    setCurrent((value) => Math.max(value - 1, 0));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (current < TOTAL_STEPS - 1) {
      if (validateStep()) setCurrent((value) => value + 1);
      return;
    }

    if (!validateStep()) return;

    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const metros = value("metros");

    const lines = [
      "Hola BUILD UP COMERCIAL, quiero cotizar mi proyecto:",
      "",
      `• Negocio: ${value("negocio") || "Por definir"}`,
      `• Ciudad / comuna: ${value("ciudad") || "Por definir"}`,
      `• Local: ${value("local") || "Por definir"}`,
      `• Superficie: ${metros ? `${metros} m²` : "Por definir"}`,
      `• Inversión estimada: ${value("presupuesto") || "Por definir"}`,
      "",
      `• Nombre: ${value("nombre")}`,
      `• Teléfono: ${value("telefono")}`,
    ];

    if (value("email")) lines.push(`• Correo: ${value("email")}`);

    const url = `${site.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <form className="quote-form" id="quote-form" noValidate onSubmit={onSubmit} ref={formRef}>
      <div className="form-progress">
        <div className="form-progress__track">
          <span
            className="form-progress__bar"
            id="form-bar"
            style={{ width: `${((current + 1) / TOTAL_STEPS) * 100}%` }}
          ></span>
        </div>
        <div className="form-progress__labels">
          {stepLabels.map((label, index) => (
            <span className={index === current ? "is-active" : ""} key={label}>
              {label}
            </span>
          ))}
        </div>
      </div>

      <fieldset className={`form-step${current === 0 ? " is-active" : ""}`} data-step="1">
        <legend className="form-step__title">¿Qué negocio quieres desarrollar?</legend>
        <div className="pills" role="radiogroup" aria-label="Tipo de negocio">
          <label className="pill">
            <input type="radio" name="negocio" value="Cafetería" required />
            <span>Cafetería</span>
          </label>
          <label className="pill">
            <input type="radio" name="negocio" value="Heladería" />
            <span>Heladería</span>
          </label>
          <label className="pill">
            <input type="radio" name="negocio" value="Restaurante" />
            <span>Restaurante</span>
          </label>
          <label className="pill">
            <input type="radio" name="negocio" value="Panadería o pastelería" />
            <span>Panadería / pastelería</span>
          </label>
          <label className="pill">
            <input type="radio" name="negocio" value="Otro local comercial" />
            <span>Otro local comercial</span>
          </label>
        </div>
        <div className="field">
          <label htmlFor="ciudad">Ciudad o comuna</label>
          <input
            type="text"
            id="ciudad"
            name="ciudad"
            placeholder="Ej: Ñuñoa, Santiago"
            required
            autoComplete="address-level2"
          />
        </div>
      </fieldset>

      <fieldset className={`form-step${current === 1 ? " is-active" : ""}`} data-step="2">
        <legend className="form-step__title">¿Ya tienes un local comercial?</legend>
        <div className="pills pills--two" role="radiogroup" aria-label="Estado del local">
          <label className="pill">
            <input type="radio" name="local" value="Sí, ya tengo local" defaultChecked />
            <span>Sí, ya tengo local</span>
          </label>
          <label className="pill">
            <input type="radio" name="local" value="Estoy buscando local" />
            <span>Estoy buscando local</span>
          </label>
        </div>
        <div className="field">
          <label htmlFor="metros">Superficie aproximada (m²)</label>
          <input
            type="text"
            id="metros"
            name="metros"
            inputMode="numeric"
            placeholder="Ej: 80"
          />
        </div>
      </fieldset>

      <fieldset className={`form-step${current === 2 ? " is-active" : ""}`} data-step="3">
        <legend className="form-step__title">¿Cuál es tu presupuesto estimado?</legend>
        <div className="pills" role="radiogroup" aria-label="Presupuesto estimado">
          <label className="pill">
            <input
              type="radio"
              name="presupuesto"
              value="Menos de $15 millones"
              defaultChecked
            />
            <span>Menos de $15 MM</span>
          </label>
          <label className="pill">
            <input type="radio" name="presupuesto" value="$15 a $30 millones" />
            <span>$15 – $30 MM</span>
          </label>
          <label className="pill">
            <input type="radio" name="presupuesto" value="$30 a $50 millones" />
            <span>$30 – $50 MM</span>
          </label>
          <label className="pill">
            <input type="radio" name="presupuesto" value="$50 a $100 millones" />
            <span>$50 – $100 MM</span>
          </label>
          <label className="pill">
            <input type="radio" name="presupuesto" value="Más de $100 millones" />
            <span>Más de $100 MM</span>
          </label>
          <label className="pill">
            <input type="radio" name="presupuesto" value="Por definir" />
            <span>Por definir</span>
          </label>
        </div>
      </fieldset>

      <fieldset className={`form-step${current === 3 ? " is-active" : ""}`} data-step="4">
        <legend className="form-step__title">¿Dónde te contactamos?</legend>
        <div className="field-row">
          <div className="field">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Tu nombre"
              required
              autoComplete="name"
            />
          </div>
          <div className="field">
            <label htmlFor="telefono">Teléfono</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              placeholder="+56 9 ..."
              required
              autoComplete="tel"
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="email">Correo (opcional)</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="tucorreo@ejemplo.cl"
            autoComplete="email"
          />
        </div>
        <div className="form-summary" id="form-summary" aria-live="polite">
          {summary}
        </div>
        <p className="form-legal">
          Al enviar, aceptas ser contactado por BUILD UP COMERCIAL para evaluar tu proyecto.
        </p>
      </fieldset>

      <div className="form-nav">
        <button
          type="button"
          className="btn btn--line-dark"
          id="form-back"
          onClick={goBack}
          hidden={current === 0}
        >
          Atrás
        </button>
        <button
          type="button"
          className="btn btn--copper"
          id="form-next"
          onClick={goNext}
          hidden={current === TOTAL_STEPS - 1}
        >
          Continuar
        </button>
        <button
          type="submit"
          className="btn btn--copper"
          id="form-submit"
          hidden={current !== TOTAL_STEPS - 1}
        >
          Enviar por WhatsApp
        </button>
      </div>
    </form>
  );
}
