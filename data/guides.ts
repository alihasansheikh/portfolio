// Guides: one search question, one page. Same copy rules as copy.ts: British spelling,
// plain English, no em-dashes, no invented facts or statistics. Prices are the owner's own
// published starting prices (data/pricing.ts). Examples are labelled as examples.
// Drafted 1 Dec 2026.

import type { NeedValue } from "@/data/copy";

export type GuideBlock = string | { list: string[] } | { steps: string[] };

export type Guide = {
  slug: string;
  title: string;
  seo_title: string;
  seo_description: string;
  summary: string;
  published: string;
  updated: string;
  sections: { h2: string; body: GuideBlock[] }[];
  related: { label: string; href: string }[];
  need: NeedValue;
  cta_heading: string;
};

export const guides: Guide[] = [
  {
    slug: "custom-crm-cost-uk",
    title: "How much does a custom CRM cost a UK small business?",
    seo_title: "How much does a custom CRM cost in the UK? (2027 prices)",
    seo_description:
      "A first working custom CRM for a UK small business usually costs £4,000 to £12,000. What drives the price, running costs, and how it compares with a subscription.",
    summary:
      "A first working custom CRM for a small UK business usually costs between £4,000 and £12,000. Here is what moves the number, what it costs to run, and when a subscription tool is the better buy.",
    published: "2026-12-01",
    updated: "2026-12-01",
    sections: [
      {
        h2: "The short answer",
        body: [
          "From me, a first working system starts at £4,000, and most first phases land between £4,000 and £12,000. That buys one connected flow, for example enquiry to quote to job to invoice, built around how your business already works.",
          "Agencies with account managers and larger teams usually charge more for the same scope. Freelance marketplaces can be cheaper, but the price often excludes the written scope, testing and handover that keep a system usable after launch.",
        ],
      },
      {
        h2: "What moves the price",
        body: [
          "The biggest driver is how many separate jobs the system has to do, not how many screens it has. These are the questions that change a quote most:",
          {
            list: [
              "How many stages a lead or job passes through, and whether the system must enforce rules between them.",
              "Whether customers need their own view, such as opening a quote from a link or logging in to a portal.",
              "Which documents it must produce, such as quotes, invoices or offer letters as PDF.",
              "How many other tools it must talk to, such as your website form, accounting software or WhatsApp.",
              "How much existing data must move across from spreadsheets or an old system.",
              "How many staff roles need different access.",
            ],
          },
          "A system with one pipeline, two staff roles and PDF quotes sits near the bottom of the range. One with a customer portal, storage billing and three integrations sits near the top.",
        ],
      },
      {
        h2: "What it costs to run",
        body: [
          "A custom CRM runs on a server you own. For a small business that is usually a modest monthly hosting bill, plus any paid services it connects to, such as an email sending service.",
          "After launch you can pay for changes as you need them, or take a care plan. Mine start at £250 a month for updates, monitoring and small fixes. Some owners do neither for months at a time, which is fine for a stable system.",
        ],
      },
      {
        h2: "Custom versus a subscription tool",
        body: [
          "Subscription CRMs are usually priced per user, per month. That is cheap to start and gets more expensive as you hire. A custom system is the reverse: a larger cost up front, then low running costs whoever you add.",
          "As an example only: a tool at £40 per user a month, for 8 staff, costs £3,840 a year, or £11,520 over three years. If a custom system costs £8,000 and £600 a year to host, it costs £9,800 over the same three years, and you own it at the end.",
          "That sum is not the whole story. A good subscription tool comes with support, a mobile app and features you may grow into. Choose custom when the tool keeps forcing you to work its way, or you pay for several tools that never talk to each other.",
        ],
      },
      {
        h2: "How to keep the cost down",
        body: [
          {
            list: [
              "Build in phases. Start with the part that wastes the most time, use it for a month, then decide what comes next.",
              "Bring examples. Your real spreadsheets, quote templates and emails save days of guessing.",
              "Agree a written scope and a fixed price before work starts, so changes are visible and priced.",
              "Make sure the code, hosting and accounts are in your name, so any developer can take over later.",
            ],
          },
        ],
      },
      {
        h2: "Questions to ask any developer before you pay",
        body: [
          {
            list: [
              "Is the price fixed, and what exactly does it include?",
              "How will I see progress before the final payment?",
              "Who owns the code and the hosting account at the end?",
              "What happens if something breaks a month after launch?",
              "Can I speak to the person writing the code?",
            ],
          },
          "If the answers are vague, the final bill usually is too.",
        ],
      },
    ],
    related: [
      { label: "Prices", href: "/pricing" },
      { label: "Custom CRMs and job systems", href: "/services/custom-crm-development" },
      { label: "Case study: a removals company system", href: "/work/removals-system" },
    ],
    need: "systems",
    cta_heading: "Want a fixed price for your system?",
  },
  {
    slug: "removals-software-vs-custom-system",
    title: "Removals software or a custom system: how to choose",
    seo_title: "Removals software vs a custom CRM: how UK removals firms choose",
    seo_description:
      "Off-the-shelf removals software or a system built for your company? A plain comparison of cost, fit, data and risk, with a checklist for UK removals firms.",
    summary:
      "Off-the-shelf removals software is the right answer for many firms. A custom system wins when the software keeps forcing you to work its way. Here is how to tell which camp you are in.",
    published: "2026-12-01",
    updated: "2026-12-01",
    sections: [
      {
        h2: "What off-the-shelf removals software does well",
        body: [
          {
            list: [
              "You can start this week, with no build time.",
              "Someone else fixes bugs and keeps it updated.",
              "It usually covers the common path: survey, quote, booking, invoice.",
              "Support, training material and a mobile app often come included.",
            ],
          },
          "If your process looks like the common path, and the monthly fee is comfortable, use the software. Building your own would be money spent on a problem you do not have.",
        ],
      },
      {
        h2: "Where it starts to pinch",
        body: [
          {
            list: [
              "You keep a spreadsheet next to it, because one part of your job does not fit.",
              "You pay for several tools, such as quoting, diary, storage and invoicing, and staff copy numbers between them.",
              "The fee grows with every person you add, including part-time and seasonal staff.",
              "You cannot get all your data out in a form you could take elsewhere.",
              "Customers get a generic experience, when how you quote is part of what wins work.",
            ],
          },
        ],
      },
      {
        h2: "What a custom system changes",
        body: [
          "A custom system is built around how your firm already quotes, books, moves and bills. It costs more up front and takes weeks to build. In return it fits, it runs on a server you own, and adding staff does not add a fee.",
          "It also carries risks you should weigh. You depend on a developer for changes, so make sure the code and hosting are in your name and the work is documented. A custom build is only as good as its scope, so the first step should be mapping how you work today.",
        ],
      },
      {
        h2: "A quick checklist",
        body: [
          "Count how many of these are true for your firm:",
          {
            steps: [
              "Someone retypes the same move details more than once.",
              "You run two or more tools that do not share data.",
              "A spreadsheet holds something the software cannot, such as storage or crew pay.",
              "Your monthly software bill rises every time you hire.",
              "You have changed how you work to suit the software, and it costs you jobs or time.",
            ],
          },
          "None or one: stay with off-the-shelf software and tune it. Two or three: look at automating around your current tool first. Four or five: a custom system is likely worth pricing.",
        ],
      },
      {
        h2: "The middle option",
        body: [
          "You do not have to replace everything. Many firms keep their main tool and add small automations around it. For example, web enquiries can land in your quote tool with the details filled in, or customers can get a booking confirmation automatically.",
          "That costs a fraction of a full build, and it shows quickly whether a bigger change is worth it.",
        ],
      },
    ],
    related: [
      { label: "Removals CRM software", href: "/services/removals-crm-software" },
      { label: "Case study: a removals company system", href: "/work/removals-system" },
      { label: "What a custom CRM costs", href: "/guides/custom-crm-cost-uk" },
    ],
    need: "systems",
    cta_heading: "Not sure which way to go?",
  },
  {
    slug: "website-losing-enquiries",
    title: "Is your website losing enquiries? 10 checks in 15 minutes",
    seo_title: "Is your website losing enquiries? 10 checks you can do today",
    seo_description:
      "Ten quick checks any UK small business can run on its own website: forms, email delivery, phones, speed, reviews and trust signals. No technical knowledge needed.",
    summary:
      "Most small business websites lose enquiries quietly. A form fails, an email lands in spam, or a phone visitor gives up. These ten checks take about 15 minutes and need no technical knowledge.",
    published: "2026-12-01",
    updated: "2026-12-01",
    sections: [
      {
        h2: "Checks 1 to 3: does an enquiry actually reach you?",
        body: [
          {
            steps: [
              "Fill in your own contact or quote form, from your phone, as a customer would. Did you get a thank-you message, or an error?",
              "Check the inbox the form sends to, and its spam folder. Many forms send to an address nobody reads any more.",
              "Reply to that test enquiry from the address a customer would use. Make sure your reply does not land in their spam.",
            ],
          },
          "If the form email or your replies land in spam, the usual cause is missing email settings on your domain, called SPF, DKIM and DMARC. Free tools such as mail-tester.com score this in a minute.",
        ],
      },
      {
        h2: "Checks 4 to 6: can a phone visitor get in touch?",
        body: [
          {
            steps: [
              "Open your site on your phone. Can you tell what you do, and where you work, without scrolling?",
              "Tap your phone number. It should start a call, not just sit there as text.",
              "Time how long the first screen takes to appear on mobile data. Google's free PageSpeed Insights gives a score and a list of what slows it down.",
            ],
          },
        ],
      },
      {
        h2: "Checks 7 to 8: do your trust signals work?",
        body: [
          {
            steps: [
              "Click every link to your reviews, such as Google, Trustpilot or Checkatrade. Broken or empty review links are common, and they undo the point of having reviews.",
              "Read your cookie banner, footer and contact details. Look for leftover template text, a blank email line, or an old address.",
            ],
          },
        ],
      },
      {
        h2: "Checks 9 to 10: does Google show the right thing?",
        body: [
          {
            steps: [
              "Search for your business name. Check that your site, phone number and opening hours are right in the results and on your Google Business Profile.",
              "Search for what you do plus your town, such as \"removals Leeds\". Note who appears above you, and look at what their pages do that yours does not.",
            ],
          },
        ],
      },
      {
        h2: "What to fix first",
        body: [
          "Fix anything that stops an enquiry arriving first: a broken form, mail landing in spam, a phone number that does not dial. Those cost you work today.",
          "Then fix trust problems, such as broken review links or template text. Speed and search come last, because they help over months rather than days.",
          "Most of these are small jobs. My fix slot covers one problem for a fixed price from £150, with no fee if I cannot fix it.",
        ],
      },
    ],
    related: [
      { label: "Prices, including the fix slot", href: "/pricing" },
      { label: "Business websites", href: "/services/business-websites" },
      { label: "Fixes and ongoing care", href: "/services/laravel-php-support" },
    ],
    need: "websites",
    cta_heading: "Found something broken?",
  },
];
