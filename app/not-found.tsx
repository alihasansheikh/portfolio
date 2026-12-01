import type { Metadata } from "next";
import { allServicePages } from "@/data/services";
import InnerHeader from "@/components/InnerHeader";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// Next.js serves this with a real 404 status for any unknown URL.
export default function NotFound() {
  return (
    <>
      <InnerHeader crumbs={[{ label: "Home", href: "/" }, { label: "Page not found" }]}>
        <h1 className="text-4xl font-semibold sm:text-5xl">That page isn&apos;t here.</h1>
      </InnerHeader>
      <main className="mx-auto max-w-[1240px] px-5 py-16 sm:px-14">
        <p className="max-w-xl text-lg">
          The link may be old, or the address may have a typo. These pages are a good place to start:
        </p>
        <ul className="mt-8 space-y-3 text-lg">
          <li>
            <a className="underline underline-offset-4" href="/">Home</a>
          </li>
          {allServicePages.map((s) => (
            <li key={s.slug}>
              <a className="underline underline-offset-4" href={`/services/${s.slug}`}>{s.nav_label}</a>
            </li>
          ))}
          <li>
            <a className="underline underline-offset-4" href="/pricing">Prices</a>
          </li>
          <li>
            <a className="underline underline-offset-4" href="/guides">Guides</a>
          </li>
          <li>
            <a className="underline underline-offset-4" href="/#contact">Contact</a>
          </li>
        </ul>
      </main>
    </>
  );
}
