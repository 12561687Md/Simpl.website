"""Rebuild public/llms.txt's page index and public/llms-full.txt from the live sitemap.

usage: python -I scripts/build_llms.py [base_url]   (default https://www.simpl.pro)
llms.txt keeps its hand-written top (everything above "## Key pages") and gets a full, grouped page list
with each page's meta description. llms-full.txt is the readable text of every page's <main>, one section
per page, for AI tools that read a site in one fetch. Run after adding or changing pages, then commit both.
"""
import html, re, sys, urllib.request

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://www.simpl.pro"
SITE = "https://www.simpl.pro"
UA = {"User-Agent": "Mozilla/5.0 simpl-llms-builder"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read().decode("utf-8", "ignore")

urls = re.findall(r"<loc>([^<]+)</loc>", get(BASE + "/sitemap-0.xml"))
GROUPS = [("Services", ("/growth", "/operations", "/enterprise", "/industries")), ("Proof", ("/success-stories",)),
          ("Guides", ("/resources",)), ("Blog", ("/blog",)), ("Company", ("/", "/why-simpl", "/how-it-works", "/faq", "/report", "/get-started", "/privacy", "/terms"))]

def text_of(b):
    m = re.search(r"<main[^>]*>(.*)</main>", b, re.S)
    b = m.group(1) if m else b
    b = re.sub(r"<(script|style|svg|noscript)[^>]*>.*?</\1>", " ", b, flags=re.S)
    b = re.sub(r"<h([1-3])[^>]*>", lambda m: "\n" + "#" * (int(m.group(1)) + 1) + " ", b)
    b = re.sub(r"</(h[1-6]|p|li|div|section|tr|dt|dd|figcaption)>", "\n", b)
    b = re.sub(r"<li[^>]*>", "- ", b)
    b = html.unescape(re.sub(r"<[^>]+>", "", b))
    lines = [re.sub(r"[ \t ]+", " ", l).strip() for l in b.splitlines()]
    out, prev = [], None
    for l in lines:
        if l and l != prev and l != "-":
            out.append(l)
        prev = l
    return "\n".join(out)

pages = []
for u in urls:
    path = u.replace(SITE, "") or "/"
    b = get(BASE + (path if path != "/" else "/"))
    t = re.search(r"<title>(.*?)</title>", b, re.S)
    d = re.search(r'<meta name="description" content="([^"]*)"', b)
    pages.append((path, html.unescape(t.group(1)).strip() if t else path, html.unescape(d.group(1)) if d else "", text_of(b)))

def group(path):
    for name, pre in GROUPS:
        if any(path == p or (p != "/" and path.startswith(p + "/")) or path == p for p in pre):
            return name
    for name, pre in GROUPS:
        if any(p != "/" and path.startswith(p) for p in pre):
            return name
    return "Company"

top = open("public/llms.txt", encoding="utf-8").read().split("## Key pages")[0].rstrip() + "\n\n## Key pages\n"
for name, _ in GROUPS:
    rows = [p for p in pages if group(p[0]) == name]
    if rows:
        top += f"\n### {name}\n\n" + "".join(f"- [{t.split(' | ')[0]}]({SITE}{p if p != '/' else ''}): {d}\n" for p, t, d, _ in rows)
top += "\nFull text of every page: " + SITE + "/llms-full.txt\n"
open("public/llms.txt", "w", encoding="utf-8", newline="\n").write(top)

full = "# Simpl: full text of simpl.pro\n\n> Every public page of " + SITE + ", as plain text. Index: " + SITE + "/llms.txt\n"
for p, t, d, body in pages:
    full += f"\n\n---\n\n# {t}\n\nURL: {SITE}{p if p != '/' else ''}\n\n{body}\n"
open("public/llms-full.txt", "w", encoding="utf-8", newline="\n").write(full)
print(len(pages), "pages;", len(top), "chars llms.txt;", len(full), "chars llms-full.txt")
