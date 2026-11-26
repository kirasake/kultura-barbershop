"""Конвертация фото в webp: py -3 tools/build_images.py

Источники — .autopilot/.../source-photos/ (их галерея на Яндекс Картах) и .../generated/.
Исходники не меняются. Результат — assets/img/<имя по смыслу>.webp.
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

sys.path.insert(0, str(Path(__file__).resolve().parent))
from find_run import find_run  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
RUN = find_run(ROOT)
SRC = RUN / "source-photos"
GEN = RUN / "generated"
OUT = ROOT / "assets" / "img"

MAX_SIDE = 1600
QUALITY = 80

# имя в assets/img -> (источник, макс. ширина)
PLAN = {
    "gen-hero-tools": (GEN / "gen-hero-tools.jpg", 2000),
    "hero-master": (SRC / "y08.jpg", 900),
    "interior-hall": (SRC / "y43.jpg", 1100),
    "interior-neon": (SRC / "y37.jpg", 800),
    "interior-detail": (SRC / "y41.jpg", 800),
    "interior-wide": (SRC / "y42.jpg", 1600),
    "interior-chair": (SRC / "y44.jpg", 900),
    "interior-lounge": (SRC / "y38.jpg", 900),
    "interior-wash": (SRC / "y46.jpg", 1179),
    "interior-final": (SRC / "y45.jpg", 1400),
    "cut-men": (SRC / "y20.jpg", 800),
    "cut-kids": (SRC / "y35.jpg", 800),
    "cut-beard": (SRC / "y06.jpg", 800),
    "cut-edging": (SRC / "y28.jpg", 800),
    "cut-clipper": (SRC / "y52.jpg", 800),
    "cut-styling": (SRC / "y34.jpg", 800),
}
GALLERY = ["y01", "y02", "y04", "y29", "y30", "y31", "y32", "y33", "y49", "y53", "y21", "y22", "y23", "y25"]
for i, name in enumerate(GALLERY, 1):
    PLAN[f"work-{i:02d}"] = (SRC / f"{name}.jpg", 1000)


def trim_black_bars(img):
    """Срезает чёрные поля сверху/снизу (скриншоты с телефона, напр. y06)."""
    gray = img.convert("L")
    w, h = gray.size
    px = gray.load()

    def dark_row(y):
        return all(px[x, y] < 18 for x in range(0, w, max(1, w // 40)))

    top = 0
    while top < h // 3 and dark_row(top):
        top += 1
    bottom = h
    while bottom > h * 2 // 3 and dark_row(bottom - 1):
        bottom -= 1
    return img.crop((0, top, w, bottom)) if top or bottom < h else img


def convert(src, dst, max_w):
    img = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    img = trim_black_bars(img)
    max_w = min(max_w, MAX_SIDE if img.width <= img.height else 2000)
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    q = QUALITY
    while True:
        img.save(dst, "WEBP", quality=q, method=6)
        if dst.stat().st_size <= 440 * 1024 or q <= 50:
            break
        q -= 5
    return img.size, dst.stat().st_size, q


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (src, max_w) in PLAN.items():
        dst = OUT / f"{name}.webp"
        (w, h), size, q = convert(src, dst, max_w)
        print(f"{name:18} {src.name:20} {w}x{h}  {size // 1024} KB  q{q}")


if __name__ == "__main__":
    main()
