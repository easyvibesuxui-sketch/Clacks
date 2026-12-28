#!/usr/bin/env python3
"""Keep the byline, date line, read time and Article author of every guide honest.

The site has no build step, so this script is the shared "template" for the
guide header. Run it after adding or editing a guide:

    python3 tools/guide_meta.py          # rewrite site/guides/*.html in place
    python3 tools/guide_meta.py --check  # report problems, exit 1 if any

Rules (AIL-360):
- Byline is "By Nodari Khomeriki"; the Article/BlogPosting author in JSON-LD is
  that Person, the publisher stays the myclacks Organization.
- Read time = visible words / 230, rounded up, minimum 1.
- A date line is shown only for a real content change: "Published <date>" when
  the guide is new (datePublished == dateModified), "Last reviewed <date>" when
  its figures and text were really reviewed (slug listed in REVIEWED). Every other
  guide shows no date. No datePublished is ever invented.
- NOINDEX guides get <meta name="robots" content="noindex, follow"> and must not
  be linked from sitemap.xml, llms.txt, the homepage or any related-guides block.
"""
import html
import json
import re
import sys
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
WPM = 230
AUTHOR_NAME = "Nodari Khomeriki"
PERSON = {
    "@type": "Person",
    "@id": "https://www.khomeriki.design/#person",
    "name": AUTHOR_NAME,
    "url": "https://www.khomeriki.design/",
}

# Guides whose text and figures were really rewritten/reviewed, with that date.
# Add a slug here (and set the same dateModified in its JSON-LD) only after a
# real review of the page's numbers, never for a cosmetic edit.
REVIEWED = {
    "50-30-20-budget-rule-explained": "2026-12-17",  # AIL-116 rewrite with sources
    "biweekly-mortgage-payments-worth-it": "2026-12-17",
    "credit-score-needed-to-buy-a-house-2026": "2026-12-17",
    "gross-vs-net-pay-real-take-home": "2026-12-17",
    "high-yield-savings-vs-cd-vs-money-market-2026": "2026-12-17",
    "is-refinancing-your-mortgage-worth-it-2026": "2026-12-17",
    "personal-loan-vs-credit-card-debt-consolidation": "2026-12-17",
    "average-ceo-salary": "2026-12-25",  # AIL-317 direct answer, sources, FAQs
    "how-to-calculate-income-tax": "2026-12-28",  # AIL-359 2026 IRS figures, worked example, sources
    "what-is-a-good-salary": "2026-12-28",  # AIL-359 BLS percentiles, MIT living wage, sources
    "average-american-salary": "2026-12-28",  # AIL-359 BLS Q3 2026 weekly earnings, OEWS, Census, sources
    "how-much-should-i-have-in-savings": "2026-12-28",  # AIL-359 Fed SCF 2025 by age, SHED, sources
    "how-to-calculate-mortgage-payment": "2026-12-28",  # AIL-359 worked example first, PMMS rate, CFPB sources
    # AIL-362: every figure checked against a linked primary source
    "roth-ira-vs-401k-where-to-start": "2026-12-28",
    "how-to-start-investing-with-little-money": "2026-12-28",
    "true-cost-of-owning-a-car": "2026-12-28",
    "how-to-negotiate-salary": "2026-12-28",
    "why-your-budget-keeps-failing": "2026-12-28",
    "how-to-pay-off-credit-card-debt": "2026-12-28",
    "how-to-calculate-net-worth": "2026-12-28",
    "what-is-a-good-credit-score": "2026-12-28",
    "how-to-build-credit-from-scratch": "2026-12-28",
    "what-is-a-healthy-bmi": "2026-12-28",
    "how-much-house-can-i-afford": "2026-12-28",  # AIL-361 rebuilt income table, PMMS rate
    "how-much-to-retire-at-55-60-65": "2026-12-28",  # AIL-361 merge, 2026/2027 IRS limits
}

NOINDEX = {"how-to-make-extra-money-on-the-side"}  # AIL-355 audit verdict

ROBOTS_NOINDEX = '<meta name="robots" content="noindex, follow">'
LD_RE = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)
META_RE = re.compile(r'<div class="guide-meta">(.*?)</div>', re.S)
SPAN_RE = re.compile(r"<span>(.*?)</span>", re.S)
SKIP_CLASSES = {"guide-meta", "guide-try", "guide-cta-box", "related-guides"}


class _Words(HTMLParser):
    """Collect the visible article text: guide-body minus header/CTA/related blocks."""

    VOID = {"br", "img", "meta", "link", "input", "hr", "source", "wbr"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.parts, self.script = [], [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.script += 1
        if tag not in self.VOID:
            self.stack.append((tag, set((dict(attrs).get("class") or "").split())))

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.script -= 1
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if self.script:
            return
        classes = set().union(*(c for _, c in self.stack)) if self.stack else set()
        if "guide-body" in classes and not classes & SKIP_CLASSES:
            self.parts.append(data)


def word_count(page: str) -> int:
    p = _Words()
    p.feed(page)
    return len(re.findall(r"[A-Za-z0-9$%][\w$%,.'\u2019-]*", " ".join(p.parts)))


def read_minutes(words: int) -> int:
    return max(1, -(-words // WPM))


def long_date(iso: str) -> str:
    d = date.fromisoformat(iso)
    return f"{d:%B} {d.day}, {d.year}"


def articles(page: str):
    """Yield (match, parsed json, article dict) for each Article/BlogPosting block."""
    for m in LD_RE.finditer(page):
        data = json.loads(m.group(2))
        items = data.get("@graph", [data]) if isinstance(data, dict) else data
        for it in items:
            if isinstance(it, dict) and it.get("@type") in ("Article", "BlogPosting"):
                yield m, it


def person_json(compact: bool) -> str:
    if compact:
        return json.dumps(PERSON, ensure_ascii=False, separators=(",", ":"))
    return json.dumps(PERSON, ensure_ascii=False)


AUTHOR_RE = re.compile(r'"author":(\s*)\{[^{}]*\}')


def fix_author(page: str) -> str:
    def repl_block(m):
        body = m.group(2)
        if not re.search(r'"@type":\s*"(Article|BlogPosting)"', body):
            return m.group(0)
        compact = '"@type":"' in body  # keep each block's own JSON spacing
        body = AUTHOR_RE.sub(lambda a: '"author":' + a.group(1) + person_json(compact), body, count=1)
        return m.group(1) + body + m.group(3)

    return LD_RE.sub(repl_block, page)


def date_line(slug: str, page: str):
    art = next((a for _, a in articles(page)), {})
    pub, mod = art.get("datePublished"), art.get("dateModified")
    if pub and pub == mod:
        return "Published " + long_date(pub)
    if slug in REVIEWED:
        return "Last reviewed " + long_date(REVIEWED[slug])
    return None


def is_byline(text: str) -> bool:
    return bool(re.search(r"\bBy\b", html.unescape(text)))


def is_date(text: str) -> bool:
    return bool(re.search(r"\b(Updated|Published|Last reviewed|Reviewed)\b", html.unescape(text)))


def is_readtime(text: str) -> bool:
    return bool(re.search(r"\bmin read\b", html.unescape(text)))


def build_meta(slug: str, page: str, old_inner: str) -> str:
    extras = [s for s in SPAN_RE.findall(old_inner)
              if not (is_byline(s) or is_date(s) or is_readtime(s))]
    spans = [f"&#9997;&#65039; By {AUTHOR_NAME}"]
    dl = date_line(slug, page)
    if dl:
        spans.append(f"&#128197; {dl}")
    spans.append(f"&#9201; {read_minutes(word_count(page))} min read")
    spans += [e.strip() for e in extras]
    return '<div class="guide-meta">' + "".join(f"<span>{s}</span>" for s in spans) + "</div>"


def fix_robots(slug: str, page: str) -> str:
    has = ROBOTS_NOINDEX in page
    if slug in NOINDEX and not has:
        page = page.replace("<title>", ROBOTS_NOINDEX + "<title>", 1)
    elif slug not in NOINDEX and has:
        page = page.replace(ROBOTS_NOINDEX, "", 1)
    return page


def fix_page(slug: str, page: str) -> str:
    page = fix_author(page)
    page = fix_robots(slug, page)
    m = META_RE.search(page)
    if not m:
        raise SystemExit(f"{slug}: no guide-meta block")
    # Count words once the old meta is out of the way; meta text is excluded anyway.
    return page[: m.start()] + build_meta(slug, page, m.group(1)) + page[m.end():]


def check() -> list:
    problems = []
    for f in sorted((SITE / "guides").glob("*.html")):
        slug, page = f.stem, f.read_text(encoding="utf-8")
        for m in LD_RE.finditer(page):
            try:
                json.loads(m.group(2))
            except ValueError as e:
                problems.append(f"{slug}: JSON-LD does not parse ({e})")
        arts = [a for _, a in articles(page)]
        if len(arts) != 1:
            problems.append(f"{slug}: {len(arts)} Article blocks")
        for a in arts:
            au, pubr = a.get("author", {}), a.get("publisher", {})
            if au.get("@type") != "Person" or au.get("name") != AUTHOR_NAME:
                problems.append(f"{slug}: author is {au}")
            if pubr.get("@type") != "Organization" or pubr.get("name") != "myclacks":
                problems.append(f"{slug}: publisher is {pubr}")
        metas = META_RE.findall(page)
        if len(metas) != 1:
            problems.append(f"{slug}: {len(metas)} guide-meta blocks")
            continue
        spans = SPAN_RE.findall(metas[0])
        bylines = [s for s in spans if is_byline(s)]
        if len(bylines) != 1 or AUTHOR_NAME not in bylines[0]:
            problems.append(f"{slug}: bylines {bylines}")
        if "editorial team" in page:
            problems.append(f"{slug}: still mentions an editorial team")
        rt = [s for s in spans if is_readtime(s)]
        want = word_count(page) / WPM
        m_rt = re.search(r"(\d+) min read", html.unescape(rt[0])) if rt else None
        got = int(m_rt.group(1)) if m_rt else None
        if got is None or abs(got - want) > 1:
            problems.append(f"{slug}: read time {got} min for {word_count(page)} words")
        dates = [html.unescape(s) for s in spans if is_date(s)]
        dl = date_line(slug, page)
        if (dl is None and dates) or (dl and (len(dates) != 1 or dl not in dates[0])):
            problems.append(f"{slug}: date line {dates}, expected {dl}")
        if (slug in NOINDEX) != (ROBOTS_NOINDEX in page):
            problems.append(f"{slug}: robots meta wrong")
    # Noindexed guides must not be advertised anywhere.
    for slug in NOINDEX:
        url = f"/guides/{slug}"
        for f in [SITE / "sitemap.xml", SITE / "llms.txt", SITE / "index.html"]:
            if url in f.read_text(encoding="utf-8"):
                problems.append(f"{f.name} still links {url}")
        for f in (SITE / "guides").glob("*.html"):
            for block in re.findall(r'<div class="related-guides">.*?</ul>', f.read_text(encoding="utf-8"), re.S):
                if f'href="{url}"' in block:
                    problems.append(f"{f.stem}: related block links {url}")
        if not (SITE / "guides" / f"{slug}.html").exists():
            problems.append(f"{slug}: page missing (must stay reachable)")
    return problems


def main():
    if "--check" in sys.argv:
        problems = check()
        print("\n".join(problems) or "all guides OK")
        sys.exit(1 if problems else 0)
    for f in sorted((SITE / "guides").glob("*.html")):
        old = f.read_text(encoding="utf-8")
        new = fix_page(f.stem, old)
        if new != old:
            f.write_text(new, encoding="utf-8")
            print("updated", f.stem)


if __name__ == "__main__":
    main()
