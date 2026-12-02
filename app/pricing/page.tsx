import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { copy } from "@/data/copy";
import { pricing } from "@/data/pricing";
import { SITE_URL } from "@/data/links";
import MotionRoot from "@/components/MotionRoot";
import InnerHeader from "@/components/InnerHeader";
import Faq from "@/components/Faq";
import TwoTone from "@/components/TwoTone";
import SiteFooter from "@/components/SiteFooter";
import FloatingShapes from "@/components/FloatingShapes";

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
      <InnerHeader crumbs={[{ label: "Home", href: "/" }, { label: "Prices" }]} current="/pricing">
        <h1 className="mt-8 max-w-4xl text-[2.3rem] font-[450] leading-[1.08] tracking-[-0.025em] sm:text-[3.6rem]">
          {pricing.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{pricing.intro}</p>
      </InnerHeader>

      <main id="main" data-shape-anchor="page">
        {pricing.groups.map((g, gi) => (
          <section key={g.id} aria-labelledby={`${g.id}-title`}>
            <div className={`mx-auto max-w-[1240px] px-5 sm:px-14 ${gi === 0 ? "pt-24 sm:pt-32" : "pt-10"} pb-20 sm:pb-28`}>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
                <TwoTone id={`${g.id}-title`} lines={[...g.heading]} className="md:shrink-0" />
                <p className="max-w-[40ch] min-w-0 text-[17px] leading-relaxed text-soft">{g.intro}</p>
              </div>

              <ul className="big-list mt-12 border-t border-hair sm:mt-16">
                {pricing.items
                  .filter((p) => p.group === g.id)
                  .map((p) => (
                    <li
                      key={p.id}
                      className="big-row grid gap-4 border-b border-hair py-8 transition-opacity duration-300 sm:py-10 md:grid-cols-[1.1fr_1.25fr_auto] md:gap-10"
                    >
                      <h3 className="text-[1.85rem] leading-[1.05] tracking-[-0.03em] sm:text-[2.4rem]">{p.name}</h3>
                      <div className="text-base leading-relaxed text-soft">
                        <p className="max-w-[46ch]">{p.summary}</p>
                        <ul className="mt-3 space-y-1">
                          {p.includes.map((t) => (
                            <li key={t} className="flex gap-2.5">
                              <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-ink/40" />
                              {t}
                            </li>
                          ))}
                        </ul>
                        {p.link && (
                          <a href={p.link.href} className="mt-3 inline-block font-medium text-ink underline underline-offset-4 hover:text-blue">
                            {p.link.label}
                          </a>
                        )}
                      </div>
                      <div className="flex flex-row items-center justify-between gap-4 md:flex-col md:items-end md:justify-start md:text-right">
                        <p className="text-[1.6rem] font-semibold leading-none tracking-[-0.02em] sm:text-[2rem]">{p.price}</p>
                        <a
                          href={`/?need=${p.need}#contact`}
                          className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue md:text-soft md:hover:text-ink"
                        >
                          Ask about this
                          <ArrowRight
                            aria-hidden
                            className="size-5 transition-transform duration-300 md:-translate-x-1 md:group-hover:translate-x-1"
                            strokeWidth={2.4}
                          />
                        </a>
                      </div>
                    </li>
                  ))}
              </ul>
              {g.id === "websites" && (
                <p className="mt-8 max-w-[62ch] text-base leading-relaxed text-soft">{pricing.websites_note}</p>
              )}

              {g.id === "websites" && (
                <div className="mt-16 grid gap-6 rounded-[2rem] bg-ink p-8 text-white sm:mt-20 sm:p-12 md:grid-cols-[auto_1fr] md:items-center md:gap-14">
                  <h3 className="two-tone text-[2.4rem] sm:text-5xl">
                    <span className="block">{pricing.founding.heading[0]}</span>
                    <span className="block text-dark-soft">{pricing.founding.heading[1]}</span>
                  </h3>
                  <div className="on-dark">
                    <p className="max-w-[60ch] text-[17px] leading-relaxed text-[#d6d7da]">{pricing.founding.text}</p>
                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-dark-soft">{pricing.founding.small}</p>
                    <a
                      href="/?need=websites#contact"
                      className="group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
                    >
                      {pricing.founding.cta}
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </section>
        ))}

        <section aria-labelledby="terms-title" className="bg-[#f4f4f5]">
          <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-14 sm:py-32">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
              <TwoTone id="terms-title" lines={pricing.terms_heading} className="md:shrink-0" />
              <p className="max-w-[40ch] min-w-0 text-[17px] leading-relaxed text-soft">{pricing.terms_intro}</p>
            </div>
            <ul className="mt-12 grid gap-x-10 gap-y-9 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
              {pricing.terms.map((t) => (
                <li key={t.lead} className="border-t border-[#d5d6d9] pt-5 text-base leading-relaxed text-soft">
                  <strong className="block text-lg font-semibold text-ink">{t.lead}</strong>
                  <span className="mt-1.5 block">{t.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="pt-24 sm:pt-32">
          <Faq copy={{ heading: ["Questions", "about prices"], items: faq }} />
        </div>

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
      <FloatingShapes layout="page" />
    </MotionRoot>
  );
}
