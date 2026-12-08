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
import QuoteSection from "@/components/QuoteSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollReveal from "@/components/ScrollReveal";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  description:
    "Diseño, construcción, equipamiento y habilitación integral de cafeterías, heladerías, pastelerías y restaurantes en Chile.",
  url: site.url,
  telephone: `+${site.whatsappNumber}`,
  email: site.email,
  slogan: site.slogan,
  areaServed: "Chile",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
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
