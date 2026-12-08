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
- Hosting: Cloudflare (response header `server: cloudflare`). Which Cloudflare product (Pages project or Worker) and which Cloudflare account: unknown, the team has no Cloudflare access.
- `robots.txt`, `ads.txt`, `llms.txt`, `sitemap.xml` are in `site/`.

## Money and tracking
- Google AdSense publisher `ca-pub-3313059686726592` on every page; `ads.txt` matches. The same publisher id is used on belly-bell.com.
- No Google Analytics tag in the HTML. Cloudflare Web Analytics is injected at the edge.
- Google Search Console: the domain is verified under easyvibesuxui@gmail.com.

## Known problems (found 2026-12-08)
1. Fixed in the repo (AIL-48): old brand "CalcHub" replaced with myclacks on terms, privacy policy, contact; contact address is now `admin@myclacks.com`. The contact form had no backend and said "Message sent!" without sending anything; it now opens the visitor's email app addressed to admin@myclacks.com.
2. `myclacks.com` has no MX record, so mail to admin@myclacks.com is not delivered yet. Free fix: Cloudflare Email Routing (admin@myclacks.com -> the owner's Gmail), needs Cloudflare access.
3. Shared files are still named `calchub-shared.*` (harmless, rename only together with every page that links them).

## How to change and publish
- Edit files in `site/`, check locally (`python3 -m http.server -d site`), push to `main`.
- Publishing: the live site is NOT connected to this repo yet. Until it is, deploy needs Cloudflare access (owner) or a Cloudflare API token as a company secret; then `npx wrangler pages deploy site --project-name <name>`.
