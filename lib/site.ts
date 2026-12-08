const whatsappNumber = "56999960549";

export const site = {
  name: "BUILD UP COMERCIAL",
  legalName: "BUILD UP COMERCIAL SpA",
  slogan: "Espacios comerciales listos para operar",
  description:
    "Diseño, construcción, equipamiento y habilitación de cafeterías, heladerías, pastelerías y restaurantes en Chile. Proyectos llave en mano.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://buildupcomercial.cl",
  email: "jaimediazceo@gmail.com",
  phoneDisplay: "+56 9 9996 0549",
  phoneHref: "tel:+56999960549",
  whatsappNumber,
  whatsappHref: `https://wa.me/${whatsappNumber}`,
  address: {
    street: "Avenida Macul 3072",
    city: "Santiago",
    region: "Región Metropolitana",
    country: "CL",
    full: "Avenida Macul 3072, Santiago",
  },
} as const;
