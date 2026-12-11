import os, re, sys, json, hashlib, unicodedata
from urllib.parse import quote

APPLY = "--apply" in sys.argv
ROOT = "public"
SRC = ["src", "cloudflare", "scripts", "next.config.ts"]
EXT = (".ts", ".tsx", ".js", ".jsx", ".mjs", ".json", ".css", ".md", ".mdx")
SAFE = re.compile(r"^[A-Za-z0-9._-]+$")

def slug(c):
    if SAFE.match(c):
        return c
    stem, ext = os.path.splitext(c)
    s = unicodedata.normalize("NFKD", stem.encode("utf-8", "replace").decode())
    s = re.sub(r"[^A-Za-z0-9]+", "-", s.encode("ascii", "ignore").decode()).strip("-").lower()[:80] or "file"
    return s + re.sub(r"[^A-Za-z0-9.]", "", ext)

plan, used = {}, {}
for d, _, fs in os.walk(ROOT):
    for f in fs:
        old = os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, "/")
        new = "/".join(slug(c) for c in old.split("/"))
        if new == old:
            continue
        if new in used or os.path.exists(os.path.join(ROOT, new)):
            n, e = os.path.splitext(new)
            new = f"{n}-{hashlib.md5(old.encode('utf-8','replace')).hexdigest()[:6]}{e}"
        used[new] = old
        plan[old] = new

print(f"{len(plan)} files rename hongi")
for o, n in plan.items():
    print(f"  {ascii(o)} -> {n}")
if not APPLY:
    sys.exit("\nPreview only. --apply se chalayein.")

for o, n in plan.items():
    os.makedirs(os.path.dirname(os.path.join(ROOT, n)) or ROOT, exist_ok=True)
    os.rename(os.path.join(ROOT, o), os.path.join(ROOT, n))
for d, _, _ in os.walk(ROOT, topdown=False):
    if d != ROOT and not os.listdir(d):
        os.rmdir(d)

pairs = []
for o, n in plan.items():
    pairs += [("/" + o, "/" + n), ("/" + quote(o, safe="/"), "/" + n), ("/" + quote(o, safe=""), "/" + n)]
pairs.sort(key=lambda p: -len(p[0]))
changed = 0
for s in SRC:
    paths = [s] if os.path.isfile(s) else [os.path.join(d, f) for d, _, fs in os.walk(s) for f in fs if f.endswith(EXT)]
    for p in paths:
        try:
            t = open(p, encoding="utf-8").read()
        except Exception:
            continue
        t2 = t
        for a, b in pairs:
            t2 = t2.replace(a, b)
        if t2 != t:
            open(p, "w", encoding="utf-8").write(t2)
            changed += 1
print(f"done. {changed} source files update hui.")
