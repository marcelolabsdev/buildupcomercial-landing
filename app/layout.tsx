import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import { site } from "@/lib/site";

const ogTitle = "BUILD UP COMERCIAL — Transformamos espacios. Construimos negocios.";
const ogDescription =
  "Proyectos comerciales integrales: diseño, construcción, equipamiento y habilitación. Desde la primera idea hasta la apertura de tu local.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BUILD UP COMERCIAL | Habilitación de locales comerciales",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/",
    title: ogTitle,
    description: ogDescription,
    locale: "es_CL",
    images: [
      {
        url: "/img/og.jpg",
        width: 1200,
        height: 630,
        alt: ogTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: [
      {
        url: "/img/og.jpg",
        width: 1200,
        height: 630,
        alt: ogTitle,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#171C22",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // La clase "js" activa las animaciones de aparición desde el primer pintado.
  // Va fija en el HTML para que el contenido nunca parpadee; si el navegador no
  // ejecuta JavaScript, globals.css (scripting: none) deja todo visible.
  return (
    // Extensiones del navegador (ColorZilla, gestores de contraseñas, lectores,
    // etc.) inyectan atributos en <html>/<body> antes de que React hidrate y eso
    // aparece como "hydration mismatch". suppressHydrationWarning silencia solo
    // los atributos de estos dos nodos, no desajustes del contenido de la página.
    <html lang="es-CL" className="js" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
