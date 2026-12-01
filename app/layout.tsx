import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { copy } from "@/data/copy";
import { SITE_URL, EMAIL, GITHUB, LINKEDIN } from "@/data/links";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: copy.meta.title, template: "%s · Ali Hasan Sheikh" },
  description: copy.meta.description,
  authors: [{ name: "Ali Hasan Sheikh", url: SITE_URL }],
  creator: "Ali Hasan Sheikh",
  openGraph: {
    title: copy.meta.title,
    description: copy.meta.description,
    url: SITE_URL,
    siteName: "alihasan.co.uk",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: copy.meta.title,
    description: copy.meta.description,
  },
  // Bing Webmaster Tools ownership check. Keep it: removing it unverifies the site.
  verification: { other: { "msvalidate.01": "87D0E6E893F082DA64EE941774CA0D61" } },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Ali Hasan Sheikh",
  jobTitle: "Software developer",
  url: SITE_URL,
  email: EMAIL,
  image: `${SITE_URL}/ali-portrait.jpg`,
  sameAs: [GITHUB, LINKEDIN],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sir Syed University of Engineering and Technology",
  },
  knowsAbout: [
    "Custom CRM development",
    "Removals CRM software",
    "Property lead pipeline CRM",
    "Client portals",
    "Business process automation",
    "Laravel",
    "PHP",
    "Vue.js",
    "React",
    "MySQL",
    "Java",
    "Spring Boot",
    "n8n",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Ali Hasan Sheikh",
  alternateName: ["alihasan.co.uk", "alihasansheikh.com"],
  url: `${SITE_URL}/`,
  inLanguage: "en-GB",
  publisher: { "@id": `${SITE_URL}/#person` },
};

// The business entity. Directory and LinkedIn profile URLs go in sameAs as they go live,
// so Google and AI tools tie them to one business.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "Ali Hasan Sheikh",
  description: copy.meta.description,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/ali-portrait.jpg`,
  logo: `${SITE_URL}/apple-icon.png`,
  email: EMAIL,
  telephone: "+92 310 2022630",
  priceRange: "£150 to £12,000",
  founder: { "@id": `${SITE_URL}/#person` },
  foundingDate: "2026",
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Place", name: "Europe" },
    { "@type": "Place", name: "Gulf Cooperation Council" },
  ],
  knowsLanguage: "en",
  sameAs: [LINKEDIN, GITHUB],
};

// Runs before first paint: skip the greeting if it already played in this tab.
const introScript = `try{if(sessionStorage.getItem('intro-seen'))document.documentElement.setAttribute('data-intro-seen','')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`[data-reveal]{transform:none!important}`}</style>
        </noscript>
      </head>
      <body className={archivo.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, websiteSchema, businessSchema]) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
