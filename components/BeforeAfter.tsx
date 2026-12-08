"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

const clamp = (value: number) => Math.max(0, Math.min(100, value));

type BeforeAfterProps = {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  captionTitle: string;
  captionText: string;
  label?: string;
};

export default function BeforeAfter({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  captionTitle,
  captionText,
  label = "Comparar antes y después",
}: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // Demo automático: se cancela en cuanto la persona interactúa, para que su
  // movimiento no sea sobrescrito por la animación.
  const demo = useRef({ frame: 0, cancelled: false });

  const stopDemo = () => {
    demo.current.cancelled = true;
    cancelAnimationFrame(demo.current.frame);
  };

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

    const observer = new IntersectionObserver(
      (entries) => {
        if (seen || !entries.some((entry) => entry.isIntersecting)) return;
        seen = true;

        const start = performance.now();
        const animate = (now: number) => {
          if (demo.current.cancelled) return;
          const progress = Math.min((now - start) / 900, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setPos(50 + Math.sin(eased * Math.PI) * 16);
          if (progress < 1) demo.current.frame = requestAnimationFrame(animate);
          else setPos(50);
        };

        demo.current.frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(demo.current.frame);
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    stopDemo();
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
    stopDemo();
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
        <Image className="ba__img ba__img--before" src={beforeSrc} alt={beforeAlt} fill sizes="100vw" />
        <div className="ba__after" data-ba-after>
          <Image className="ba__img" src={afterSrc} alt={afterAlt} fill sizes="100vw" />
        </div>

        <div
          className="ba__handle"
          data-ba-handle
          role="slider"
          tabIndex={0}
          aria-label={label}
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
          <strong>{captionTitle}</strong> {captionText}
        </p>
      </div>
    </div>
  );
}
