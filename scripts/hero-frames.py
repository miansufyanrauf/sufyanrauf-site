"""Convert the two hero frames to WebP: 1920px and 960px wide, each under 200 KB.
Usage: python3 scripts/hero-frames.py path/to/frame-a.png path/to/frame-b.png
Writes public/hero/frame-{a,b}-{1920,960}.webp and prints the sizes."""
import io, sys, os
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "hero")
LIMIT = 200 * 1024

def save(img, path, limit):
    for q in range(86, 30, -4):
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= limit:
            break
    open(path, "wb").write(buf.getvalue())
    return q, buf.tell()

for name, src in zip("ab", sys.argv[1:3]):
    im = Image.open(src).convert("RGB")
    for w in (1920, 960):
        h = round(im.height * w / im.width)
        q, n = save(im.resize((w, h), Image.LANCZOS), os.path.join(OUT, f"frame-{name}-{w}.webp"), LIMIT if w == 1920 else 90 * 1024)
        print(f"frame-{name}-{w}.webp {w}x{h} q{q} {n // 1024} KB")
