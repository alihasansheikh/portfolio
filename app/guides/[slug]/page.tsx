import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { copy } from "@/data/copy";
import { guides, type GuideBlock } from "@/data/guides";
import { SITE_URL } from "@/data/links";
import MotionRoot from "@/components/MotionRoot";
import InnerHeader from "@/components/InnerHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingShapes from "@/components/FloatingShapes";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: { absolute: g.seo_title },
    description: g.seo_description,
    alternates: { canonical: path },
    openGraph: {
      title: g.seo_title,
      description: g.seo_description,
      url: `${SITE_URL}${path}`,
      siteName: "alihasan.co.uk",
      type: "article",
      locale: "en_GB",
      publishedTime: g.published,
      modifiedTime: g.updated,
      authors: [`${SITE_URL}/#person`],
    },
    twitter: { card: "summary_large_image", title: g.seo_title, description: g.seo_description },
  };
}

function Block({ b }: { b: GuideBlock }) {
  if (typeof b === "string") return <p className="mt-5 text-[18px] leading-[1.7]">{b}</p>;
  if ("list" in b)
    return (
      <ul className="mt-5 list-disc space-y-2 pl-6 text-[18px] leading-[1.7]">
        {b.list.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    );
  return (
    <ol className="mt-5 list-decimal space-y-2 pl-6 text-[18px] leading-[1.7]">
      {b.steps.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ol>
  );
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guides/${g.slug}`;
  const others = guides.filter((x) => x.slug !== g.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.seo_description,
      url,
      mainEntityOfPage: url,
      datePublished: g.published,
      dateModified: g.updated,
      inLanguage: "en-GB",
      image: `${SITE_URL}/opengraph-image`,
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ];

  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InnerHeader crumbs={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: g.title }]}>
        <h1 className="mt-8 max-w-4xl text-[2.1rem] font-[450] leading-[1.1] tracking-[-0.025em] sm:text-[3.2rem]">
          {g.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{g.summary}</p>
        <p className="mt-6 text-sm font-medium">
          By <a href="/#about" className="underline underline-offset-4">Ali Hasan Sheikh</a> · Updated{" "}
          <time dateTime={g.updated}>{fmt(g.updated)}</time>
        </p>
      </InnerHeader>

      <main id="main" data-shape-anchor="page">
        <article className="mx-auto max-w-[760px] px-5 py-16 sm:px-8 sm:py-24">
          {g.sections.map((s) => (
            <section key={s.h2} className="mt-12 first:mt-0">
              <h2 className="text-[1.7rem] leading-tight tracking-[-0.02em] sm:text-[2rem]">{s.h2}</h2>
              {s.body.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </section>
          ))}

          <nav aria-labelledby="related" className="mt-16 border-t border-hair pt-8">
            <h2 id="related" className="text-xl font-semibold">Related</h2>
            <ul className="mt-4 space-y-2 text-[17px]">
              {g.related.map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="underline underline-offset-4 hover:text-blue">{r.label}</a>
                </li>
              ))}
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={`/guides/${o.slug}`} className="underline underline-offset-4 hover:text-blue">{o.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </article>

        <div className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-14 sm:pb-32">
          <section
            aria-labelledby="cta"
            className="on-dark grid gap-6 rounded-[2rem] bg-ink p-8 text-white sm:p-12 md:grid-cols-[1fr_auto] md:items-center"
          >
            <div>
              <h2 id="cta" className="text-3xl tracking-[-0.02em] sm:text-4xl">{g.cta_heading}</h2>
              <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-[#d6d7da]">{copy.contact.intro}</p>
            </div>
            <a
              href={`/?need=${g.need}#contact`}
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
