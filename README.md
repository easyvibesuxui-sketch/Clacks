# myclacks.com

Free online calculators (finance, health, math) plus 33 long-form guides. Live at https://myclacks.com (Cloudflare).

- `site/` is the exact live site, pulled from https://myclacks.com on 2026-12-08 (80 sitemap URLs, all assets). Plain static HTML/CSS/JS, no build step. Cloudflare-injected scripts (bot challenge, Web Analytics beacon, email obfuscation) were removed; they are added by Cloudflare at the edge, not part of the source.
- `docs/knowledge/myclacks.md` is the project summary for the team. Read it before changing anything.

The original files were made in a Claude chat and uploaded straight to Cloudflare; there was no Git repo before this one.
