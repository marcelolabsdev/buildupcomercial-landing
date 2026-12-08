"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

const clamp = (value: number) => Math.max(0, Math.min(100, value));

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = containerRef.current;
    if (reduce || !el || !("IntersectionObserver" in window)) return;

    let seen = false;
    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (seen || !entries.some((entry) => entry.isIntersecting)) return;
        seen = true;

        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - start) / 900, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setPos(50 + Math.sin(eased * Math.PI) * 16);
          if (progress < 1) frame = requestAnimationFrame(animate);
          else setPos(50);
        };

        frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* el navegador no permite capturar el puntero */
    }
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) updateFromClientX(event.clientX);
  };

  const stopDragging = () => {
    dragging.current = false;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        setPos((value) => clamp(value - step));
        break;
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        setPos((value) => clamp(value + step));
        break;
      case "Home":
        event.preventDefault();
        setPos(0);
        break;
      case "End":
        event.preventDefault();
        setPos(100);
        break;
    }
  };

  return (
    <div className="ba-wrap" data-reveal>
      <div
        className="ba"
        data-ba
        ref={containerRef}
        style={{ "--pos": `${pos}%` } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        <Image
          className="ba__img ba__img--before"
          src="/img/antes.jpg"
          alt="Obra en bruto antes de la habilitación comercial"
          fill
          sizes="100vw"
        />
        <div className="ba__after" data-ba-after>
          <Image
            className="ba__img"
            src="/img/despues.jpg"
            alt="Interior de cafetería terminado y listo para operar"
            fill
            sizes="100vw"
          />
        </div>

        <div
          className="ba__handle"
          data-ba-handle
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
        >
          <span className="ba__handle-line"></span>
          <span className="ba__handle-knob" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M9 6 4 12l5 6M15 6l5 6-5 6" />
            </svg>
          </span>
        </div>

        <span className="ba__tag ba__tag--left">Antes</span>
        <span className="ba__tag ba__tag--right">Después</span>
      </div>

      <div className="ba__caption">
        <span className="tag-ref">Simulación referencial</span>
        <p>
          <strong>El punto de partida y el resultado.</strong> Así entendemos una
          transformación comercial: del local vacío a un negocio listo para operar.
        </p>
      </div>
    </div>
  );
}
