# myclacks.com: project summary

Written 2026-12-08 by Mondo (CEO) from the live site. There was no repo and no Claude handoff; the owner said "look it up yourself", so everything below is checked on the live site. Unknown things are marked "unknown".

## What it is
- Free online calculators, no signup, everything runs in the browser.
- 46 calculators + home, about, contact, privacy-policy, terms (47 root pages) and 33 guides under `/guides/` = 80 URLs in `sitemap.xml`.
- Calculator groups: finance (mortgage, loan, refinance, amortization, car loan, student loan, credit-card payoff, DTI, down payment, rent vs buy, compound/simple interest, CD, ROI, inflation, savings goal, emergency fund, net worth, retirement, salary, annual income, tax, sales tax, tip, discount), health (BMI, BMR, body fat, calorie, macro, protein, water, ideal weight, heart-rate zone), math/other (percentage, fraction, ratio, average, standard deviation, sample size, GPA, age).
- Language: English only (US audience; guides talk about US salary, credit score, 2026 mortgage refinancing).

## Tech
- Hand-written static HTML. Shared files: `calchub-shared.css`, `calchub-shared.js`, `favicon.svg`. No framework, no build.
- URLs have no `.html` (`/bmi-calculator` serves `bmi-calculator.html`), the usual Cloudflare Pages behaviour.
- Hosting: Cloudflare Pages project `calchub` (direct upload, not Git-connected) in the owner's Cloudflare account khomerik.nod@gmail.com; domains myclacks.com and calchub-es1.pages.dev. The team reaches it through the Cloudflare connection in Paperclip.
- `robots.txt`, `ads.txt`, `llms.txt`, `sitemap.xml` are in `site/`.

## Money and tracking
- Google AdSense publisher `ca-pub-3313059686726592` on every page; `ads.txt` matches. The same publisher id is used on belly-bell.com.
- No site-made cookie bar. The old `#ch-consent` bar (`initConsent` in `calchub-shared.js`) was removed (AIL-81): its Decline did not stop ads that had already loaded. EU consent is shown by Google's certified message (AdSense > Privacy & messaging).
- No Google Analytics tag in the HTML. Cloudflare Web Analytics is injected at the edge.
- Google Search Console: the domain is verified under easyvibesuxui@gmail.com.

## Known problems (found 2026-12-08)
1. Fixed in the repo (AIL-48): old brand "CalcHub" replaced with myclacks on terms, privacy policy, contact; contact address is now `admin@myclacks.com`. The contact form had no backend and said "Message sent!" without sending anything; it now opens the visitor's email app addressed to admin@myclacks.com.
2. Mail: Cloudflare Email Routing is on (2026-12-08): admin@myclacks.com forwards to khomerik.nod@gmail.com. Other addresses on the domain are not routed.
3. Shared files are still named `calchub-shared.*` (harmless, rename only together with every page that links them).

## How to change and publish
- Edit files in `site/`, check locally (`python3 -m http.server -d site`), push to `main`.
- Publishing: the Pages project is not Git-connected, so a push does not deploy. Deploy `site/` to project `calchub` by direct upload (wrangler-style manifest: blake3 hash of base64 content + extension, first 32 hex chars; upload only missing hashes; first a preview branch, check it, then branch `main` = production). With a Cloudflare API token: `npx wrangler pages deploy site --project-name calchub --branch main`.
- Live = repo main at 2b67c54 (deployed 2026-12-08, AIL-48).

## AI readiness (AIL-62, 2026-12-08)
- `site/llms.txt` now lists all 42 calculators and 33 guides (before: 9 calculators and 23 guides); the old "no ads on calculator pages" line was wrong (AdSense runs site-wide) and is fixed.
- JSON-LD: WebSite author + Organization founder = Person Nodari Khomeriki (`@id` https://www.khomeriki.design/#person); every WebApplication has that author. FAQPage on 10 calculators now matches the FAQ that is visible on the page (it listed different questions before).
- IndexNow key file: `site/c004593c69a58113686a553bc8bc7b20.txt`. Ping: `curl "https://api.indexnow.org/indexnow?url=<url>&key=c004593c69a58113686a553bc8bc7b20"`.
