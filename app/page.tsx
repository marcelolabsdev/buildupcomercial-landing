import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Method from "@/components/Method";
import Projects from "@/components/Projects";
import Differentiator from "@/components/Differentiator";
import Equipment from "@/components/Equipment";
import Coverage from "@/components/Coverage";
import Brands from "@/components/Brands";
import QuoteSection from "@/components/QuoteSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollReveal from "@/components/ScrollReveal";
import { site } from "@/lib/site";
import { faqs } from "@/lib/faq";

const serviceNames = [
  "Evaluación y factibilidad",
  "Diseño y arquitectura",
  "Construcción y remodelación",
  "Fabricación de mobiliario",
  "Equipamiento integral",
  "Gestión de permisos",
  "Proyectos llave en mano",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      legalName: site.legalName,
      description:
        "Diseño, construcción, equipamiento y habilitación integral de cafeterías, heladerías, pastelerías y restaurantes en Chile.",
      url: site.url,
      logo: `${site.url}/icon.png`,
      image: `${site.url}/img/og.jpg`,
      telephone: `+${site.whatsappNumber}`,
      email: site.email,
      slogan: site.slogan,
      areaServed: [
        { "@type": "City", name: "Santiago" },
        { "@type": "City", name: "Villa Alemana" },
        { "@type": "Country", name: "Chile" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de habilitación comercial",
        itemListElement: serviceNames.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "es-CL",
      publisher: { "@id": `${site.url}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main id="contenido">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Method />
        <Projects />
        <Differentiator />
        <Equipment />
        <Coverage />
        <Brands />
        <QuoteSection />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <WhatsAppFloat />
      <ScrollReveal />
    </>
  );
}
