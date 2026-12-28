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
- No Google Analytics tag in the HTML. Cloudflare Web Analytics is injected at the edge.
- Google Search Console: the domain is verified under easyvibesuxui@gmail.com.

## Known problems (found 2026-12-08)
1. Fixed in the repo (AIL-48): old brand "CalcHub" replaced with myclacks on terms, privacy policy, contact; contact address is now `admin@myclacks.com`. The contact form had no backend and said "Message sent!" without sending anything; it now opens the visitor's email app addressed to admin@myclacks.com.
2. Mail: Cloudflare Email Routing is on (2026-12-08): admin@myclacks.com forwards to khomerik.nod@gmail.com. Other addresses on the domain are not routed.
3. Shared files are still named `calchub-shared.*` (harmless, rename only together with every page that links them).
4. Fixed in the repo (AIL-114): unknown URLs returned 200 with the homepage (soft 404). `site/404.html` (noindex, absolute `/calchub-shared.*` paths so it works at any depth) makes Cloudflare Pages return a real 404.

## How to change and publish
- Edit files in `site/`, check locally (`python3 -m http.server -d site`), push to `main`.
- Publishing: the Pages project is not Git-connected, so a push does not deploy. Deploy `site/` to project `calchub` by direct upload (wrangler-style manifest: blake3 hash of base64 content + extension, first 32 hex chars; upload only missing hashes; first a preview branch, check it, then branch `main` = production). With a Cloudflare API token: `npx wrangler pages deploy site --project-name calchub --branch main`.
- Live = repo main at 2b67c54 (deployed 2026-12-08, AIL-48).

## AI readiness (AIL-62, 2026-12-08)
- `site/llms.txt` now lists all 42 calculators and 33 guides (before: 9 calculators and 23 guides); the old "no ads on calculator pages" line was wrong (AdSense runs site-wide) and is fixed.
- JSON-LD: WebSite author + Organization founder = Person Nodari Khomeriki (`@id` https://www.khomeriki.design/#person); every WebApplication has that author. FAQPage on 10 calculators now matches the FAQ that is visible on the page (it listed different questions before).
- IndexNow key file: `site/c004593c69a58113686a553bc8bc7b20.txt`. Ping: `curl "https://api.indexnow.org/indexnow?url=<url>&key=c004593c69a58113686a553bc8bc7b20"`.

## Guide header and author (AIL-360, 2026-12-28)
- Every guide's byline, date line, read time and Article author come from `tools/guide_meta.py` (the site has no build, so this script is the shared guide template). After adding or editing a guide run `python3 tools/guide_meta.py`, then `python3 tools/guide_meta.py --check` (exit 0 = OK).
- Byline "By Nodari Khomeriki"; Article/BlogPosting author = Person `https://www.khomeriki.design/#person`; publisher stays the myclacks Organization.
- Read time = visible article words / 230, rounded up (header, "Try it", CTA box and related-guides block are not counted).
- Date line only after a real content change: "Published <date>" for a new guide (datePublished = dateModified), "Last reviewed <date>" for slugs in `REVIEWED` in the script. The 25 original guides show no date until their figures are reviewed; then add the slug and date to `REVIEWED` and set the same `dateModified`. Never invent a `datePublished`. AIL-362 (2026-12-28) reviewed 10 of them (roth-ira-vs-401k, how-to-start-investing, true-cost-of-owning-a-car, how-to-negotiate-salary, why-your-budget-keeps-failing, how-to-pay-off-credit-card-debt, how-to-calculate-net-worth, what-is-a-good-credit-score, how-to-build-credit-from-scratch, what-is-a-healthy-bmi): each now has a Sources section with primary links.
- `/guides/how-to-make-extra-money-on-the-side` is noindex, follow (`NOINDEX` in the script): not in `sitemap.xml`, `llms.txt`, the homepage or any related-guides block; the page itself still loads.

## Merged guides and redirects (AIL-361 copy, AIL-363 redirects, 2026-12-28)
- 7 guides were merged into a target page and their files deleted; `site/_redirects` sends each one to its target with a single 301 (clean, trailing-slash and `.html` forms each have their own rule, because Pages only adds its 308 for files that exist):
  - `/guides/how-much-to-save-for-retirement` → `/guides/how-much-to-retire-at-55-60-65`
  - `/guides/how-much-house-can-i-afford-100k-salary` → `/guides/how-much-house-can-i-afford`
  - `/guides/what-is-debt-to-income-ratio` → `/dti-calculator`
  - `/guides/how-compound-interest-works` → `/compound-interest-calculator`
  - `/guides/rent-vs-buy-a-home` → `/rent-vs-buy-calculator`
  - `/guides/how-many-calories-should-i-eat` → `/calorie-calculator`
  - `/guides/how-to-build-emergency-fund` → `/emergency-fund-calculator`
- Never link to these old URLs again (sitemap, llms.txt, homepage, related-guides blocks); link the target.
- After the merge: 27 guide files (26 indexable + the noindex one), `sitemap.xml` = 73 URLs.
- Test `_redirects` locally with `npx wrangler pages dev site` (plain `python3 -m http.server` ignores it).
