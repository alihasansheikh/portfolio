# alihasan.co.uk: portfolio and sales site

Backend engineer portfolio. Next.js 15 · TypeScript · Tailwind CSS 4. The site itself is a work sample: clean components, typed data layer, semantic HTML, JSON-LD, reduced-motion support.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to edit

| What | File |
|---|---|
| All home-page copy, nav, FAQ | `data/copy.ts` |
| Service and industry pages | `data/services.ts` |
| Prices | `data/pricing.ts` |
| Guides (articles) | `data/guides.ts` |
| Email / WhatsApp / GitHub / LinkedIn links, site URL | `data/links.ts` |
| Site-wide SEO and JSON-LD | `app/layout.tsx` |
| AI-readable summary | `public/llms.txt` |
| CV download | replace `public/cv.pdf` |

Contact email is `ali@alihasan.co.uk` (Spacemail). The contact form sends to the Vercel env `CONTACT_TO`.
alihasansheikh.com redirects to alihasan.co.uk (see `next.config.ts`).

After a deploy that adds or changes pages, run `node scripts/indexnow.mjs` to ping Bing and other IndexNow engines.

## Deploy (free)

1. Push this folder to a **public GitHub repo** (public = it doubles as a code sample):
   ```bash
   git init && git add -A && git commit -m "Portfolio v1"
   git remote add origin https://github.com/alihasansheikh/portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com → sign in with GitHub → **Import** the repo → Deploy. No config needed; it detects Next.js.
3. In Vercel → Project → **Settings → Domains** → add `alihasansheikh.com` (and `www.alihasansheikh.com`).
4. Vercel shows you DNS records. In Spaceship → Domain Manager → Advanced DNS, add them:
   - `A` record, host `@`, value `76.76.21.21`
   - `CNAME` record, host `www`, value `cname.vercel-dns.com`
   (Use exactly what Vercel's Domains screen shows — it's authoritative if these ever change.)
5. Wait for DNS to propagate (minutes to a few hours). SSL is automatic.

Every `git push` after this redeploys the site.

## Email (after Spacemail is set up)

Add Spacemail's MX / SPF / DKIM / DMARC records in the same Spaceship Advanced DNS panel — they coexist fine with the Vercel records above (Vercel handles web, Spacemail handles mail).
