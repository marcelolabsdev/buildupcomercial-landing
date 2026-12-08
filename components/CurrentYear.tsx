"use client";

import { useEffect, useState } from "react";

export default function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // La página es estática: en el HTML queda el año del build y el efecto lo
  // actualiza al del visitante. suppressHydrationWarning evita el aviso de
  // desajuste cuando cambia el año sin volver a desplegar.
  return <span suppressHydrationWarning>{year}</span>;
}
