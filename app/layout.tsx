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
    default: "BUILD UP COMERCIAL — Diseño, construcción y habilitación de espacios comerciales",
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
  },
};

export const viewport: Viewport = {
  themeColor: "#171C22",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        {children}
      </body>
    </html>
  );
}
