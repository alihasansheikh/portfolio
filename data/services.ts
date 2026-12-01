// Copy for the service pages. Same rules as copy.ts: British spelling, plain English,
// sentences under 25 words, no em-dashes, no invented facts. Every claim here either
// restates the approved home-page copy or describes what is offered, not past results.
// Drafted 26 Nov 2026 for the owner's review.

import type { NeedValue, ServiceId } from "@/data/copy";

export type ServicePage = {
  slug: string;
  need: NeedValue;
  service?: ServiceId;
  nav_label: string;
  seo_title: string;
  seo_description: string;
  h1: string;
  intro: string;
  signs_heading: string;
  signs: string[];
  includes_heading: string;
  includes: { lead: string; text: string }[];
  built_with: string;
  work: string[];
  work_note?: string;
  faq: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "custom-crm-development",
    need: "systems",
    service: "systems",
    nav_label: "CRMs, client portals and job systems",
    seo_title: "Custom CRM development for UK small businesses",
    seo_description:
      "A custom CRM, client portal or job system built around how your business works. Fixed price before work starts, UK hours, and you own the code.",
    h1: "Custom CRMs, client portals and job systems",
    intro:
      "Off-the-shelf CRMs make you work their way. I build one system around the way your business already runs, so leads, quotes, jobs and invoices live in one place.",
    signs_heading: "Sound familiar?",
    signs: [
      "Quotes go out from a spreadsheet, and people edit the wrong version.",
      "Leads arrive by email, phone and web form, and some are never followed up.",
      "You pay for several tools that do not talk to each other.",
      "Only one person knows where everything is.",
    ],
    includes_heading: "What you get",
    includes: [
      {
        lead: "Leads to invoices in one place.",
        text: "Enquiries, quotes, jobs, invoices and payments, connected, with numbering and PDFs done for you.",
      },
      {
        lead: "A view for your customers.",
        text: "Customers open their quote or job from a private link, or log in to their own portal.",
      },
      {
        lead: "Rules the system enforces.",
        text: "Stages that cannot be skipped and changes that are recorded, so nothing depends on memory.",
      },
      {
        lead: "Staff access by role.",
        text: "Each person sees and changes only what their role allows.",
      },
      {
        lead: "Connected to what you use.",
        text: "Leads can arrive from your website and other tools without anyone retyping them.",
      },
      {
        lead: "Yours to keep.",
        text: "The code, hosting and accounts are in your name from handover.",
      },
    ],
    built_with:
      "Usually Laravel and PHP with MySQL, and Vue or React for the screens, on a server in your name.",
    work: ["removals-system", "property-pipeline"],
    faq: [
      {
        q: "Why not just use an off-the-shelf CRM?",
        a: "If one fits, use it. A custom system makes sense when you are bending a tool around your process, or paying for several that do not connect.",
      },
      {
        q: "How long does a build take?",
        a: "It depends on the size. Bigger builds start with a short call, then a written scope with the timeline and a fixed price.",
      },
      {
        q: "Can you bring in our existing spreadsheets?",
        a: "Tell me what you have. Moving your existing records across is agreed in the written scope, before anything starts.",
      },
      {
        q: "What happens after it goes live?",
        a: "Anything that breaks in the first 14 days after handover, I fix free. After that, I can look after it month to month.",
      },
    ],
  },
  {
    slug: "business-automation",
    need: "automation",
    service: "automation",
    nav_label: "Automation and AI assistants",
    seo_title: "Business automation and AI assistants",
    seo_description:
      "The admin someone does by hand every day, done automatically. n8n and Make workflows, customer updates and AI assistants that answer from your own information.",
    h1: "Automation and AI assistants",
    intro:
      "If someone copies details from one place to another every day, that job can usually run on its own. I set it up, test it with real cases and hand it over.",
    signs_heading: "Sound familiar?",
    signs: [
      "Someone retypes web enquiries into a spreadsheet or CRM.",
      "Customers chase you for updates you could send automatically.",
      "The same questions arrive every day, and someone answers each one by hand.",
      "The weekly numbers are put together by hand.",
    ],
    includes_heading: "What I can set up",
    includes: [
      {
        lead: "Forms into your CRM.",
        text: "Website enquiries land in the right place with the details filled in, and the right person is told.",
      },
      {
        lead: "Customer updates.",
        text: "Confirmations and progress updates go out by email or WhatsApp when something changes.",
      },
      {
        lead: "An assistant on your own information.",
        text: "A chatbot that answers only from your FAQ and documents, and points people to a person when it cannot.",
      },
      {
        lead: "Reports that build themselves.",
        text: "The weekly numbers gathered and sent to you, without anyone putting them together.",
      },
      {
        lead: "Workflows you can see.",
        text: "They run in n8n or Make accounts in your name, so you can see and change them.",
      },
    ],
    built_with:
      "n8n or Make for the workflows, connected to the tools you already use. AI assistants are limited to your own information.",
    work: ["builderconnect"],
    work_note: "BuilderConnect includes an AI assistant that answers only from the platform's own FAQ.",
    faq: [
      {
        q: "Which tools can you connect?",
        a: "Most tools that offer an API or webhooks, which covers most modern software. Tell me what you use, and I will check before quoting.",
      },
      {
        q: "Will an AI assistant make things up?",
        a: "It is set up to answer only from your own information, and to say when it does not know. You test it before it goes live.",
      },
      {
        q: "Who pays the running costs?",
        a: "You pay n8n, Make or the AI provider directly, on accounts in your name. The quote explains what those costs are.",
      },
    ],
  },
  {
    slug: "business-websites",
    need: "websites",
    service: "websites",
    nav_label: "Business websites",
    seo_title: "Business websites for UK small businesses",
    seo_description:
      "A fast, clear website that explains what you do and brings in enquiries. You can update it yourself, every login is yours, and the price is fixed before work starts.",
    h1: "Business websites that bring in enquiries",
    intro:
      "Your website should tell a visitor what you do, show that you do it well and make it easy to get in touch. I build sites that do those three things, and load fast.",
    signs_heading: "Sound familiar?",
    signs: [
      "Your site looks dated, or breaks on phones.",
      "Visitors cannot tell what you do from the first screen.",
      "Enquiries from the website are rare, or go missing.",
      "You cannot change a price or a photo without calling someone.",
    ],
    includes_heading: "What you get",
    includes: [
      {
        lead: "Clear pages.",
        text: "What you do, who it is for, proof and how to get in touch, in plain English.",
      },
      {
        lead: "Built for phones first.",
        text: "Many visitors arrive on a phone, so every page is built for small screens and loads fast.",
      },
      {
        lead: "An enquiry form that works.",
        text: "Messages reach your inbox, and the form is protected from spam.",
      },
      {
        lead: "Search basics done.",
        text: "Titles, descriptions, a sitemap and structured data, so search engines understand each page.",
      },
      {
        lead: "Edit it yourself.",
        text: "Change text, prices and photos without waiting for a developer.",
      },
      {
        lead: "Every login is yours.",
        text: "Domain, hosting and site accounts are in your name.",
      },
    ],
    built_with:
      "The tool depends on what you need: a site you edit through a simple admin, or a hand-built site like this one.",
    work: [],
    work_note: "This website is a work sample too: hand-built in Next.js and TypeScript.",
    faq: [
      {
        q: "How much does a website cost?",
        a: "A starter website of up to five pages is £650. A fuller business website, designed around you, starts at £1,400 and most land between £1,400 and £2,500. The full list is on the prices page.",
      },
      {
        q: "Can you rebuild my existing site?",
        a: "Yes. I can keep your domain and content and rebuild around them, or start fresh.",
      },
      {
        q: "Will it show up on Google?",
        a: "Every page is built so search engines can read it. Ranking also takes time and links from other sites, and nobody can promise a position.",
      },
      {
        q: "Who writes the words?",
        a: "You know your business best. I start from your notes and shape them into clear pages for you to approve.",
      },
    ],
  },
  {
    slug: "laravel-php-support",
    need: "care",
    service: "care",
    nav_label: "Fixes, features and ongoing care",
    seo_title: "Laravel and PHP support, fixes and maintenance",
    seo_description:
      "Your Laravel or PHP app has a fault, needs a feature or has no one looking after it. I read the code as it is, fix it, and can look after it month to month.",
    h1: "Fixes, features and ongoing care for Laravel and PHP apps",
    intro:
      "The developer who built your app has moved on, and now something is broken or needs to change. I read the code as it is, fix what is wrong and explain what I found.",
    signs_heading: "Sound familiar?",
    signs: [
      "Something broke, and the original developer is not around.",
      "You need a new feature, but nobody knows the code.",
      "The app runs on old versions, and nobody updates it.",
      "You hear about errors from customers before anyone else.",
    ],
    includes_heading: "What you get",
    includes: [
      {
        lead: "A clear diagnosis first.",
        text: "What is wrong, what caused it and what it costs to fix, before I change anything.",
      },
      {
        lead: "Fixes and new features.",
        text: "Built to fit the code you already have, not a rewrite you did not ask for.",
      },
      {
        lead: "Updates done carefully.",
        text: "PHP, Laravel and package updates, tested before they go live.",
      },
      {
        lead: "Tests where it matters.",
        text: "Automated tests on the journeys your business depends on, so fixes stay fixed.",
      },
      {
        lead: "Monthly care.",
        text: "Someone who knows your app, on UK hours, for fixes and small changes.",
      },
    ],
    built_with:
      "Laravel 10 and 11, PHP 8, MySQL, Vue and React, on Linux servers with Nginx or Apache.",
    work: ["removals-system"],
    work_note: "I built this system and still look after it.",
    faq: [
      {
        q: "Do you rewrite everything?",
        a: "No. Most apps need fixing, not replacing. If a rewrite really is the better option, I explain why and you decide.",
      },
      {
        q: "Can you work on an app you did not build?",
        a: "Yes. I start by reading the code and telling you what I find, before any work is agreed.",
      },
      {
        q: "Will you sign an NDA first?",
        a: "Yes. I can sign yours, or send mine before you share any code.",
      },
    ],
  },
  {
    slug: "white-label-development",
    need: "agency",
    nav_label: "White-label work for agencies",
    seo_title: "White-label Laravel and PHP developer for agencies",
    seo_description:
      "Got more work than developers? I build and maintain Laravel and PHP projects under your brand, in your repository, on UK hours, under NDA.",
    h1: "White-label Laravel and PHP development for agencies",
    intro:
      "Got more work than developers? I build and maintain Laravel and PHP projects under your brand, in your repository, on UK hours. Your client deals with you.",
    signs_heading: "Sound familiar?",
    signs: [
      "You are turning work down, or pushing it back, for lack of developers.",
      "A client project needs Laravel or PHP skills your team does not have.",
      "Old client apps need looking after, and nobody wants to own them.",
      "You need extra hands for a few weeks, not a permanent hire.",
    ],
    includes_heading: "How I work with agencies",
    includes: [
      {
        lead: "Your brand, your client.",
        text: "I stay behind the scenes. Your client deals with you.",
      },
      {
        lead: "Your repository and process.",
        text: "I work in your Git repository, your ticket system and your review process.",
      },
      {
        lead: "UK hours.",
        text: "Monday to Friday, 9:00 to 17:30 UK time, while your team is working.",
      },
      {
        lead: "A fixed price per piece of work.",
        text: "A written scope and a fixed price, so your margin is clear before work starts.",
      },
      {
        lead: "NDA as standard.",
        text: "Signed before you share any client details.",
      },
    ],
    built_with: "Laravel, PHP, MySQL, Vue and React. Java and Spring Boot too.",
    work: ["removals-system", "property-pipeline"],
    work_note: "Both are production systems I built alone, from requirements to deployment.",
    faq: [
      {
        q: "Will my client see your name?",
        a: "No, unless you want them to. The work is yours to present.",
      },
      {
        q: "Can you join our tools?",
        a: "Yes. I work in whatever you use for tickets, chat and code review.",
      },
      {
        q: "Do you take small pieces of work?",
        a: "Yes. A single fix or feature gets a fixed price in my first reply.",
      },
    ],
  },
];

export const servicePageFor = (id: ServiceId) => servicePages.find((s) => s.service === id);

// Pages for the two kinds of business the outreach targets first. Same rules as above.
// They build on the two case studies and describe what is offered, not invented results.
// Drafted 1 Dec 2026.
export const industryPages: ServicePage[] = [
  {
    slug: "removals-crm-software",
    need: "systems",
    service: "systems",
    nav_label: "Removals companies",
    seo_title: "Removals CRM software built for your company · UK",
    seo_description:
      "A removals CRM built around how your company quotes, books and invoices moves. Quotes from a link, jobs and storage in one place, fixed price, you own the code.",
    h1: "Removals CRM software, built around how your company works",
    intro:
      "Most removals firms run on a quote spreadsheet, a diary, an inbox and an invoicing tool. I build one system that joins them up, from the first enquiry to the paid invoice.",
    signs_heading: "Sound familiar?",
    signs: [
      "Customers email a list of furniture, and someone retypes it into a quote.",
      "Quotes, bookings and invoices live in different places, and numbers get copied by hand.",
      "You find out a quote was never followed up when the customer has booked someone else.",
      "Storage customers are tracked in a spreadsheet that one person understands.",
      "Off-the-shelf removals software makes you work its way, not yours.",
    ],
    includes_heading: "What a removals system can include",
    includes: [
      {
        lead: "Enquiry to quote.",
        text: "Web enquiries land in the system with the move details filled in, ready to price.",
      },
      {
        lead: "Quotes from a link.",
        text: "Customers open and accept their quote from a private link, with no account to create.",
      },
      {
        lead: "Jobs and the diary.",
        text: "Accepted quotes become jobs with dates, crews and vehicles, without retyping.",
      },
      {
        lead: "Invoices and payments.",
        text: "Every job and invoice gets its own number, and documents go out as PDF.",
      },
      {
        lead: "Storage.",
        text: "Storage customers, units and recurring charges, tracked in the same place as moves.",
      },
      {
        lead: "Every change recorded.",
        text: "Who changed a quote, and when, so disputes are settled from the record.",
      },
    ],
    built_with:
      "Laravel and PHP with MySQL, on a server in your name. You own the code, so you are not tied to a per-user subscription.",
    work: ["removals-system"],
    work_note:
      "A UK removals company runs its daily work on a system I built alone, from first quote to paid invoice. I still look after it.",
    faq: [
      {
        q: "Why not use off-the-shelf removals software?",
        a: "If one fits how you work, use it. A custom system makes sense when you are bending a tool around your process or paying for several that do not connect.",
      },
      {
        q: "Can it work with our current website?",
        a: "Yes. Your quote form can send enquiries straight into the system, whoever built the site.",
      },
      {
        q: "Can we start small?",
        a: "Yes. Most firms start with quotes and jobs, then add invoicing, storage or a customer portal once the first part is in daily use.",
      },
      {
        q: "How much does it cost?",
        a: "A systems review that maps how you work today is from £450, and its fee comes off any build. A first working system usually starts from £4,000.",
      },
    ],
  },
  {
    slug: "property-lead-crm",
    need: "systems",
    service: "systems",
    nav_label: "Property buyers and sourcing",
    seo_title: "CRM for UK property buyers and sourcing companies",
    seo_description:
      "A lead pipeline CRM for UK cash house buyers and property sourcing companies. Leads from your sites, stages that cannot be skipped, offer PDFs generated.",
    h1: "A lead pipeline CRM for property buyers and sourcing companies",
    intro:
      "Most CRMs for property investors are built for the US market. I build pipelines around how your UK business qualifies, values and offers on a property, step by step.",
    signs_heading: "Sound familiar?",
    signs: [
      "Leads arrive from several websites and lead providers, and some are never called back.",
      "Deals skip steps, and nobody notices until an offer goes out wrong.",
      "Offer letters are typed by hand from a template.",
      "Partners or branches can see each other's leads.",
    ],
    includes_heading: "What a property pipeline can include",
    includes: [
      {
        lead: "Leads in automatically.",
        text: "Leads from your websites and other tools arrive in the pipeline without retyping.",
      },
      {
        lead: "Stages with rules.",
        text: "Every lead moves through the stages you set, and the system refuses a jump that breaks the rules.",
      },
      {
        lead: "One board for every lead.",
        text: "A summary view shows where every lead sits, and who owns it.",
      },
      {
        lead: "Offer documents generated.",
        text: "Offer letters come out as PDFs from the lead's own details.",
      },
      {
        lead: "Each company sees its own leads.",
        text: "Access is set by company and role, so partners only see what is theirs.",
      },
      {
        lead: "Tested journeys.",
        text: "Automated tests walk the key pipeline journeys, so changes do not break the rules.",
      },
    ],
    built_with: "Laravel and PHP with MySQL, on a server in your name.",
    work: ["property-pipeline"],
    work_note:
      "A UK property-buying business runs its leads through an 18-stage pipeline I built alone. I still look after it.",
    faq: [
      {
        q: "We already use a CRM. Can you add to it?",
        a: "Often, yes, if it has an API. If it is holding you back, I can explain what a move would involve before you decide.",
      },
      {
        q: "Can leads come from our lead providers?",
        a: "Usually. If a provider can send email, a webhook or a file, the lead can land in the pipeline automatically.",
      },
      {
        q: "How much does it cost?",
        a: "A systems review that maps your pipeline is from £450, and its fee comes off any build. A first working system usually starts from £4,000.",
      },
    ],
  },
];

export const allServicePages: ServicePage[] = [...servicePages, ...industryPages];
