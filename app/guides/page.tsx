import type { Metadata } from "next";
import { copy } from "@/data/copy";
import { guides } from "@/data/guides";
import { SITE_URL } from "@/data/links";
import MotionRoot from "@/components/MotionRoot";
import InnerHeader from "@/components/InnerHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingShapes from "@/components/FloatingShapes";

const title = "Guides for UK small businesses: CRMs, systems and websites";
const description =
  "Plain-English guides on what custom CRMs cost, choosing removals software, and checking whether your website is losing enquiries.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/guides" },
  openGraph: { title, description, url: `${SITE_URL}/guides`, siteName: "alihasan.co.uk", type: "website", locale: "en_GB" },
};

export default function GuidesIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
    ],
  };
  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InnerHeader crumbs={[{ label: "Home", href: "/" }, { label: "Guides" }]} current="/guides">
        <h1 className="mt-8 max-w-4xl text-[2.3rem] font-[450] leading-[1.08] tracking-[-0.025em] sm:text-[3.6rem]">
          Guides
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Straight answers to the questions small business owners ask me most, written in plain English.
        </p>
      </InnerHeader>
      <main id="main" data-shape-anchor="page" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-14 sm:py-28">
        <ul className="border-t border-hair">
          {guides.map((g) => (
            <li key={g.slug} className="border-b border-hair">
              <a href={`/guides/${g.slug}`} className="group block py-8">
                <span className="block text-[1.6rem] leading-tight tracking-[-0.03em] group-hover:text-blue sm:text-[2.1rem]">
                  {g.title}
                </span>
                <span className="mt-2 block max-w-[70ch] text-[17px] leading-relaxed text-soft">{g.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter copy={copy.footer} />
      <FloatingShapes layout="page" />
    </MotionRoot>
  );
}
