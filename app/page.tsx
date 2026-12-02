import { copy } from "@/data/copy";
import Preloader from "@/components/Preloader";
import SiteMenu from "@/components/SiteMenu";
import Shapes from "@/components/Shapes";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Services from "@/components/Services";
import Work from "@/components/Work";
import HowItWorks from "@/components/HowItWorks";
import WorkingWithMe from "@/components/WorkingWithMe";
import About from "@/components/About";
import Engineers from "@/components/Engineers";
import Faq from "@/components/Faq";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import MotionRoot from "@/components/MotionRoot";
import type { Metadata } from "next";
import { SITE_URL, EMAIL, GITHUB, LINKEDIN } from "@/data/links";

export const metadata: Metadata = {
  title: { absolute: copy.meta.title },
  alternates: { canonical: "/" },
};

// Built from the same copy the page shows, so the two cannot drift apart.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: "Ali Hasan Sheikh",
    description: copy.meta.description,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/opengraph-image`,
    email: EMAIL,
    sameAs: [GITHUB, LINKEDIN],
    founder: { "@id": `${SITE_URL}/#person` },
    areaServed: [
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Place", name: "Worldwide" },
    ],
    availableLanguage: "en",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: copy.services.heading.join(" "),
      itemListElement: copy.services.items.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.text },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Preloader greetings={copy.intro.greetings} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <SiteMenu header={copy.header} nav={copy.nav} />
      <div id="top" />
      <Hero hero={copy.hero} header={copy.header} nav={copy.nav} />
      <main id="main" tabIndex={-1} className="outline-none">
        <div className="relative isolate">
          <Shapes set="statement" />
          <Statement copy={copy.statement} />
        </div>
        <div className="relative isolate">
          <Shapes set="services" />
          <Services copy={copy.services} />
        </div>
        <div className="relative isolate">
          <Shapes set="work" />
          <Work copy={copy.work} />
        </div>
        <div className="relative isolate">
          <Shapes set="process" />
          <HowItWorks copy={copy.how_it_works} />
        </div>
        <WorkingWithMe copy={copy.working_with_me} agencies={copy.agencies} />
        <div className="relative isolate">
          <Shapes set="about" />
          <About copy={copy.about} />
        </div>
        <div className="relative isolate">
          <Shapes set="engineers" />
          <Engineers copy={copy.engineers} />
        </div>
        <div className="relative isolate">
          <Shapes set="faq" />
          <Faq copy={copy.faq} />
        </div>
        {/* white edge curving down into the dark contact section */}
        <div aria-hidden className="relative z-[1] h-16 rounded-b-[50%_100%] bg-paper sm:h-[120px]" />
        <ContactSection copy={copy.contact} />
      </main>
      <SiteFooter copy={copy.footer} />
    </MotionRoot>
  );
}
