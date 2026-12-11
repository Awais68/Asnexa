import os, sys, shutil
from urllib.parse import quote

APPLY = "--apply" in sys.argv
IMG_DIRS = ["public/set", "public/Hotel", "public/agentic-ai"]
SRC_PATHS = ["src", "cloudflare", "scripts", "next.config.ts", "open-next.config.ts"]
SRC_EXT = (".ts", ".tsx", ".js", ".jsx", ".mjs", ".json", ".css", ".md", ".mdx")
OUT = "export/images-unused"
IMG_EXT = (".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif")

chunks = []
for p in SRC_PATHS:
    files = [p] if os.path.isfile(p) else [
        os.path.join(d, f) for d, _, fs in os.walk(p) for f in fs if f.endswith(SRC_EXT)]
    for f in files:
        try:
            chunks.append(open(f, encoding="utf-8", errors="ignore").read())
        except Exception:
            pass
text = "\n".join(chunks)

allf = []
for base in IMG_DIRS:
    for d, _, fs in os.walk(base):
        for f in fs:
            if f.lower().endswith(IMG_EXT):
                allf.append(os.path.join(d, f))

from collections import Counter
bn = Counter(os.path.basename(f) for f in allf)

def is_used(path):
    rel = os.path.relpath(path, "public").replace(os.sep, "/")
    for v in (rel, quote(rel, safe="/"), quote(rel, safe="")):
        if v in text:
            return True
    b = os.path.basename(path)
    return bn[b] == 1 and (b in text or quote(b) in text)

used, unused = [], []
for f in allf:
    (used if is_used(f) else unused).append(f)

print(f"Total: {len(allf)} | USED: {len(used)} | UNUSED: {len(unused)}")
by = Counter(os.path.dirname(f) for f in unused)
for d, c in sorted(by.items()):
    print(f"  {c:4d} unused  {ascii(d)}")

if not APPLY:
    sys.exit("\nPreview only. Theek lage to: python3 tools/organize_images.py --apply")

for f in unused:
    dest = os.path.join(OUT, os.path.relpath(f, "public"))
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    shutil.move(f, dest)
for base in IMG_DIRS:
    for d, _, _ in os.walk(base, topdown=False):
        if not os.listdir(d):
            os.rmdir(d)
print(f"\n{len(unused)} files {OUT}/ mein move ho gayin.")
