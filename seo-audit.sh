#!/usr/bin/env bash
set -euo pipefail

# Read-only live SEO/GEO snapshot for asnexatech.com. Writes its report to stdout.
base="${SEO_BASE:-${1:-https://asnexatech.com}}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

fetch() { curl --connect-timeout 10 --max-time 35 -sS -L "$1" -o "$2" -w '%{http_code} %{url_effective} %{time_total}\n'; }

echo '== Robots =='
fetch "$base/robots.txt" "$tmp/robots"
cat "$tmp/robots"
echo
for bot in Googlebot OAI-SearchBot GPTBot PerplexityBot ClaudeBot Bingbot; do
  code="$(curl --connect-timeout 10 --max-time 20 -sS -A "$bot" -o /dev/null -w '%{http_code}' "$base/")"
  printf '%-18s %s\n' "$bot" "$code"
done

echo; echo '== Origin redirects =='
if [[ "$base" == "https://asnexatech.com" ]]; then
  for url in http://asnexatech.com http://www.asnexatech.com https://www.asnexatech.com https://asnexatech.com; do
    printf '%s -> ' "$url"
    curl --connect-timeout 10 --max-time 35 -sS -L -o /dev/null -w '%{http_code} %{url_effective} %{time_total}s\n' "$url"
  done
else
  echo "Skipped: HTTP/www origin redirects are deployment-only checks (audit base: $base)."
fi

echo; echo '== Sitemap URL checks =='
fetch "$base/sitemap.xml" "$tmp/sitemap" | sed 's/^/fetch: /'
python3 - "$tmp/sitemap" "$base" <<'PY'
import sys, urllib.request, urllib.parse, xml.etree.ElementTree as ET
path, base = sys.argv[1:]
root = ET.parse(path).getroot()
urls = [e.text for e in root.findall('.//{*}loc') if e.text]
print(f'count={len(urls)} duplicates={len(urls)-len(set(urls))}')
for url in urls:
    try:
        target=base.rstrip('/') + urllib.parse.urlsplit(url).path
        req=urllib.request.Request(target, method='HEAD', headers={'User-Agent':'AsnexaSEOAudit/1.0'})
        with urllib.request.urlopen(req, timeout=25) as r:
            final=r.url
            status=r.status
        if status != 200 or final != target:
            print(f'ISSUE {status} redirect={final != target} {url} -> {final}')
    except Exception as e: print(f'ERROR {url}: {e}')
PY

echo; echo '== Per-page HTML signals (all sitemap URLs) =='
python3 - "$tmp/sitemap" "$base" <<'PY'
import sys, re, html, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=ET.parse(sys.argv[1]).getroot()
base=sys.argv[2]
urls=[e.text for e in root.findall('.//{*}loc') if e.text]
class P(HTMLParser):
 def __init__(self): super().__init__(); self.h1=0; self.title=''; self.desc=''; self.canon=''; self.noindex=False; self.ld=0; self.alts=0; self.images=0; self.links=0; self._title=False
 def handle_starttag(self,t,a):
  d=dict(a)
  if t=='h1': self.h1+=1
  if t=='title': self._title=True
  if t=='meta' and d.get('name','').lower()=='description': self.desc=d.get('content','')
  if t=='meta' and d.get('name','').lower()=='robots' and 'noindex' in d.get('content','').lower(): self.noindex=True
  if t=='link' and d.get('rel','').lower()=='canonical': self.canon=d.get('href','')
  if t=='script' and d.get('type')=='application/ld+json': self.ld+=1
  if t=='img': self.images+=1; self.alts+=bool(d.get('alt','').strip())
  if t=='a' and d.get('href','').startswith('/'): self.links+=1
 def handle_endtag(self,t):
  if t=='title': self._title=False
 def handle_data(self,d):
  if self._title: self.title+=d.strip()
print('STATUS H1 TITLELEN DESCRIPTION CANON NOINDEX LDJSON ALT/LINKS URL')
titles={}
descriptions={}
for u in urls:
 try:
  target=base.rstrip('/') + urllib.parse.urlsplit(u).path
  req=urllib.request.Request(target,headers={'User-Agent':'AsnexaSEOAudit/1.0'})
  with urllib.request.urlopen(req,timeout=35) as r: status=r.status; final=r.url; body=r.read().decode('utf-8','replace')
  p=P(); p.feed(body)
  titles.setdefault(p.title, []).append(u)
  descriptions.setdefault(p.desc, []).append(u)
  problems=[]
  if status!=200 or final!=target: problems.append('HTTP/redirect')
  if p.h1!=1: problems.append('H1')
  if not p.title: problems.append('title missing')
  if not p.desc: problems.append('description missing')
  if not p.canon: problems.append('canonical missing')
  if p.noindex: problems.append('noindex')
  print(f'{status} {p.h1} {len(p.title)} {len(p.desc)} {int(p.canon==u)} {int(p.noindex)} {p.ld} {p.alts}/{p.images} {p.links} {u} {",".join(problems)}')
 except Exception as e: print(f'ERROR 0 0 0 0 0 0 0/0 0 {u} {e}')
print('TITLE LENGTH TARGET (60-65 chars):')
for title, pages in titles.items():
 if not 60 <= len(title) <= 65: print(f'{len(title)} chars: {title!r} ({len(pages)} page(s))')
dupes={t:ps for t,ps in titles.items() if len(ps)>1}
print(f'DUPLICATE TITLES: {len(dupes)}')
for title, pages in dupes.items(): print(f'{title!r}: {", ".join(pages)}')
duplicate_descriptions={d:ps for d,ps in descriptions.items() if len(ps)>1}
too_long=[(d,ps) for d,ps in descriptions.items() if len(d)>160]
print(f'DUPLICATE META DESCRIPTIONS: {len(duplicate_descriptions)}')
for desc, pages in duplicate_descriptions.items(): print(f'{desc!r}: {", ".join(pages)}')
print(f'META DESCRIPTIONS OVER 160 CHARACTERS: {len(too_long)}')
for desc, pages in too_long: print(f'{len(desc)} chars, {", ".join(pages)}: {desc!r}')
PY

echo; echo '== Error handling =='
for url in "$base/not-a-real-seo-audit-route-123"; do
  curl --connect-timeout 10 --max-time 25 -sS -o /dev/null -w '%{http_code} %{url_effective}\n' "$url"
done
