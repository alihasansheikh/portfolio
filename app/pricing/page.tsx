import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { copy } from "@/data/copy";
import { pricing } from "@/data/pricing";
import { SITE_URL } from "@/data/links";
import MotionRoot from "@/components/MotionRoot";
import InnerHeader from "@/components/InnerHeader";
import Faq from "@/components/Faq";
import SiteFooter from "@/components/SiteFooter";

const path = "/pricing";

export const metadata: Metadata = {
  title: pricing.seo_title,
  description: pricing.seo_description,
  alternates: { canonical: path },
  openGraph: {
    title: pricing.seo_title,
    description: pricing.seo_description,
    url: `${SITE_URL}${path}`,
    siteName: "alihasan.co.uk",
    type: "website",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: pricing.seo_title, description: pricing.seo_description },
};

const faq = [
  {
    q: "Why publish prices?",
    a: "So you can tell in a minute whether we are a fit, before anyone spends time on a call.",
  },
  {
    q: "Do you charge by the hour?",
    a: "No. Every job gets a fixed price in writing before I start, so the number you agree is the number you pay.",
  },
  {
    q: "What if the work turns out bigger than the quote?",
    a: "I tell you before doing anything outside the agreed scope. You decide whether to add it, at a price agreed first.",
  },
  {
    q: "I only need a simple website. Is £4,000 the minimum?",
    a: "No. £4,000 is for custom CRMs and job systems. A starter website of up to five pages is £650, and a fuller business website starts at £1,400.",
  },
  {
    q: "Is the systems review worth it if we already know what we want?",
    a: "If you have a clear written spec, you can skip it and ask for a quote. The review is for when the problem is clear but the answer is not.",
  },
];

export default function PricingPage() {
  const url = `${SITE_URL}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Prices", item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: "Prices",
      url,
      itemListElement: pricing.items
        .filter((p) => p.from !== undefined)
        .map((p) => ({
          "@type": "Offer",
          name: p.name,
          description: p.summary,
          seller: { "@id": `${SITE_URL}/#business` },
          priceSpecification: {
            "@type": p.unit ? "UnitPriceSpecification" : "PriceSpecification",
            minPrice: p.from,
            priceCurrency: "GBP",
            ...(p.unit ? { unitText: "MONTH" } : {}),
          },
        })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InnerHeader crumbs={[{ label: "Home", href: "/" }, { label: "Prices" }]}>
        <h1 className="mt-8 max-w-4xl text-[2.3rem] font-[450] leading-[1.08] tracking-[-0.025em] sm:text-[3.6rem]">
          {pricing.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{pricing.intro}</p>
      </InnerHeader>

      <main id="main">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-14 sm:py-28">
          <ul className="border-t border-hair">
            {pricing.items.map((p) => (
              <li key={p.id} className="grid gap-4 border-b border-hair py-9 md:grid-cols-[1.1fr_1.6fr_auto] md:gap-10">
                <div>
                  <h2 className="text-2xl tracking-[-0.02em] sm:text-[1.75rem]">{p.name}</h2>
                  <p className="mt-2 text-xl font-semibold text-blue">{p.price}</p>
                </div>
                <div className="text-[17px] leading-relaxed">
                  <p>{p.summary}</p>
                  <ul className="mt-3 space-y-1 text-soft">
                    {p.includes.map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden>·</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.link && (
                    <a href={p.link.href} className="mt-3 inline-block font-medium underline underline-offset-4 hover:text-blue">
                      {p.link.label}
                    </a>
                  )}
                </div>
                <a
                  href={`/?need=${p.need}#contact`}
                  className="inline-flex min-h-11 items-center gap-2 self-start justify-self-start rounded-full border border-ink px-5 font-semibold transition-colors hover:bg-ink hover:text-white"
                >
                  Ask about this
                  <ArrowRight aria-hidden className="size-4" strokeWidth={2.4} />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[62ch] text-[17px] leading-relaxed text-soft">{pricing.websites_note}</p>

          <section
            aria-labelledby="founding"
            className="mt-12 max-w-3xl rounded-[1.5rem] border border-blue p-7 sm:p-9"
          >
            <h2 id="founding" className="text-2xl tracking-[-0.02em] sm:text-[1.75rem]">{pricing.founding.heading}</h2>
            <p className="mt-3 text-[17px] leading-relaxed">{pricing.founding.text}</p>
            <p className="mt-3 text-base leading-relaxed text-soft">{pricing.founding.small}</p>
          </section>

          <section aria-labelledby="terms" className="mt-20 sm:mt-28">
            <h2 id="terms" className="text-3xl tracking-[-0.02em] sm:text-4xl">{pricing.terms_heading}</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {pricing.terms.map((t) => (
                <li key={t.lead} className="border-t border-ink pt-5 text-base leading-relaxed text-soft">
                  <strong className="block text-lg font-semibold text-ink">{t.lead}</strong>
                  <span className="mt-1.5 block">{t.text}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <Faq copy={{ heading: ["Questions", "about prices"], items: faq }} />

        <div className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-14 sm:pb-32">
          <section
            aria-labelledby="cta"
            className="on-dark grid gap-6 rounded-[2rem] bg-ink p-8 text-white sm:p-12 md:grid-cols-[1fr_auto] md:items-center"
          >
            <div>
              <h2 id="cta" className="text-3xl tracking-[-0.02em] sm:text-4xl">Not sure which one fits?</h2>
              <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-[#d6d7da]">{copy.contact.intro}</p>
            </div>
            <a
              href="/#contact"
              className="inline-flex min-h-12 items-center gap-2 justify-self-start rounded-full bg-blue px-6 font-semibold text-white transition-colors hover:bg-blue-hover"
            >
              {copy.work.page.cta_button}
              <ArrowRight aria-hidden className="size-4" strokeWidth={2.4} />
            </a>
          </section>
        </div>
      </main>
      <SiteFooter copy={copy.footer} />
    </MotionRoot>
  );
}
