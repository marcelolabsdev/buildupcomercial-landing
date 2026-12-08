export type Faq = {
  question: string;
  answer: string;
};

// Fuente única para la sección de preguntas frecuentes y para el schema
// FAQPage: así los datos estructurados siempre coinciden con el texto visible.
export const faqs: Faq[] = [
  {
    question: "¿Cuánto cuesta habilitar una cafetería?",
    answer:
      "Depende de la superficie, el estado del inmueble, las instalaciones existentes y el nivel de equipamiento. Un proyecto de transformación comercial suele partir entre $8 y $25 millones, mientras que un llave en mano completo puede superar los $30 millones. Entregamos un presupuesto detallado por partidas antes de comenzar.",
  },
  {
    question: "¿Se encargan de los permisos sanitarios y municipales?",
    answer:
      "Sí. Coordinamos la documentación y los trámites ante la SEREMI de Salud, la Dirección de Obras Municipales y los departamentos de Rentas y Patentes. Nos hacemos cargo del cumplimiento técnico y de la gestión, aunque la aprobación final corresponde siempre a la autoridad competente.",
  },
  {
    question: "¿Trabajan en todo Chile?",
    answer:
      "Nuestra base operativa está en la Región Metropolitana y Valparaíso. Para proyectos en otras regiones coordinamos equipos y especialistas locales, con dirección y supervisión de nuestro equipo.",
  },
  {
    question: "¿Puedo contratar solo el diseño o solo la construcción?",
    answer:
      "Sí. Trabajamos por etapas según lo que necesites: evaluación de local, diseño, obra, mobiliario, equipamiento o gestión de permisos. También podemos desarrollar el proyecto completo llave en mano.",
  },
  {
    question: "¿Cuánto demora un proyecto?",
    answer:
      "Un proyecto de habilitación comercial suele tomar entre 2 y 6 meses, según la superficie, la complejidad de las instalaciones y los plazos de permisos. En la evaluación inicial entregamos una planificación referencial por etapas.",
  },
  {
    question: "¿Pueden evaluar un local antes de que firme el arriendo?",
    answer:
      "Es lo que recomendamos. Revisamos factibilidad técnica, sanitaria, normativa y comercial del inmueble para evitar que firmes un arriendo con condiciones que impidan o encarezcan tu proyecto.",
  },
];
