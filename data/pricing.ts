// Starting prices in GBP, from the owner's positioning doc (offer ladder). Every job still
// gets a written, fixed quote before work starts; these are the published starting points.
// Same copy rules as copy.ts. Website tiers and founding offer approved by the owner 1 Dec 2026.

import type { NeedValue } from "@/data/copy";

export type PriceItem = {
  id: string;
  name: string;
  price: string;
  /** Lowest price as a number, for structured data. Omit when the item is free or quoted. */
  from?: number;
  unit?: "month";
  summary: string;
  includes: string[];
  need: NeedValue;
  group: "websites" | "systems" | "care";
  link?: { label: string; href: string };
};

export const pricing = {
  seo_title: "Prices: websites, custom CRMs and fixes in GBP",
  seo_description:
    "Published prices in GBP: a starter website for £650, business websites from £1,400, a half-day fix from £150, a systems review from £450 and custom CRM builds from £4,000.",
  h1: "Prices",
  intro:
    "Most developers make you ask. These are my starting prices in pounds. Every job still gets a written, fixed quote before I start, and nothing is billed by the hour.",
  groups: [
    {
      id: "websites",
      heading: ["Websites", "and fixes"],
      intro: "A new site for a small business, or one problem on the site you have, fixed for a set price.",
    },
    {
      id: "systems",
      heading: ["Systems and", "automation"],
      intro: "Custom software for the work you now do in spreadsheets, inboxes and memory. It starts with a review, so the price is clear before anything is built.",
    },
    {
      id: "care",
      heading: ["Care and", "a free call"],
      intro: "Someone who knows your app and keeps it running, and a short call when you are not sure what you need.",
    },
  ] as const,
  items: [
    {
      id: "starter-site",
      group: "websites",
      name: "Starter website",
      price: "£650",
      from: 650,
      summary:
        "Up to five pages for a small business that needs to look credible and be easy to contact. Built on a proven layout, set in your colours and words.",
      includes: [
        "Works on phones, loads fast",
        "Contact or quote form that emails you",
        "Google Search Console and basic SEO set up",
        "Live in about two weeks once I have your text and photos",
      ],
      need: "websites",
      link: { label: "Business websites", href: "/services/business-websites" },
    },
    {
      id: "business-site",
      group: "websites",
      name: "Business website",
      price: "From £1,400",
      from: 1400,
      summary:
        "Up to ten pages, designed around your business, for firms that win work from their site. Most land between £1,400 and £2,500.",
      includes: [
        "Custom design, not a template",
        "Help writing pages that answer what customers ask",
        "Quote or booking form, with enquiries tracked",
        "Service and area pages set up for local search",
      ],
      need: "websites",
      link: { label: "Business websites", href: "/services/business-websites" },
    },
    {
      id: "fix",
      group: "websites",
      name: "Fix slot",
      price: "From £150",
      from: 150,
      summary: "Half a day on one problem: a broken form, a site error, email that lands in spam, or a small change.",
      includes: ["A fixed price in my first reply", "No fix, no fee", "A short note on what was wrong"],
      need: "care",
      link: { label: "Fixes and ongoing care", href: "/services/laravel-php-support" },
    },
    {
      id: "review",
      group: "systems",
      name: "Systems review and roadmap",
      price: "From £450",
      from: 450,
      summary:
        "One to two days mapping the tools, spreadsheets and steps your business runs on, then a written plan and a fixed quote.",
      includes: [
        "A map of how work moves through your business today",
        "A written plan, in plain English",
        "The fee comes off the build if you go ahead",
      ],
      need: "systems",
    },
    {
      id: "build",
      group: "systems",
      name: "Custom CRM or job system",
      price: "From £4,000",
      from: 4000,
      summary:
        "A first working system, for example enquiry to quote to job to invoice. Most first phases land between £4,000 and £12,000.",
      includes: [
        "A written scope and fixed price",
        "Regular demos while it is built",
        "Payment in stages, the last one when you approve it live",
        "Free fixes for 14 days after handover",
      ],
      need: "systems",
      link: { label: "Custom CRMs and job systems", href: "/services/custom-crm-development" },
    },
    {
      id: "automation",
      group: "systems",
      name: "Automation sprint",
      price: "From £900",
      from: 900,
      summary: "Up to three workflows that take a daily job off someone's desk, such as enquiries into your CRM.",
      includes: ["Workflows in accounts in your name", "Tested with real cases before handover"],
      need: "automation",
      link: { label: "Automation and AI assistants", href: "/services/business-automation" },
    },
    {
      id: "ai",
      group: "systems",
      name: "AI assistant",
      price: "From £1,200",
      from: 1200,
      summary: "An assistant that answers only from your own FAQ and documents, and hands over to a person when it cannot.",
      includes: ["You test it before it goes live", "Running costs on accounts in your name"],
      need: "automation",
    },
    {
      id: "care",
      group: "care",
      name: "Care plan",
      price: "From £250 a month",
      from: 250,
      unit: "month",
      summary: "Updates, monitoring, fixes and small changes. Plans at £250, £450 and £800 a month, depending on the size of the app.",
      includes: ["Someone who knows your app, on UK hours", "A monthly report on what was done"],
      need: "care",
    },
    {
      id: "call",
      group: "care",
      name: "Fit call",
      price: "Free",
      summary: "Twenty minutes to work out whether you need a custom system, an off-the-shelf tool or a quick fix.",
      includes: ["An honest answer, even when it is not me", "A rough price range before we go further"],
      need: "other",
    },
  ] satisfies PriceItem[],
  websites_note:
    "Hosting is on accounts in your name, usually £0 to £20 a month. Bigger rebuilds, shops and sites tied into a CRM are quoted after a short call.",
  founding: {
    heading: ["Founding", "clients"] as [string, string],
    cta: "Ask for a founding place",
    text: "30% off any website or build for my first three UK clients. In return you let me write up the project as a case study on this site, with your honest words about how it went, good or bad. Each case study will say that the client received this discount.",
    small: "Not tied to any review on Google or elsewhere. Ends when three places are taken.",
  },
  terms_heading: ["How paying", "works"] as [string, string],
  terms_intro: "No hourly billing and no surprises. The price you agree is the price you pay.",
  terms: [
    { lead: "Fixed price first.", text: "You get a written scope and price before any work starts." },
    { lead: "Paid in stages.", text: "Bigger builds are split into stages, and you pay the last one when you approve it live." },
    { lead: "You own it.", text: "Code, hosting and accounts are in your name from handover." },
    { lead: "Invoiced in pounds.", text: "Prices are in GBP. Upwork works too, if you prefer its payment protection." },
  ],
};
