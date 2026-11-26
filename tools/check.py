"""Проверка сайта «Культура»: py -3 tools/check.py [корень_сайта]

Код выхода 0 — всё в порядке, 1 — есть ошибки (список печатается).
Факты (цены, описания, контакты) берутся из facts.md прогона, а не из вёрстки.
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
from find_run import find_run  # noqa: E402

ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
FACTS = find_run(Path(__file__).resolve().parent.parent) / "facts.md"

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
        "source", "track", "wbr", "path", "circle", "rect", "line", "polyline", "polygon", "use", "stop"}
MAX_WEBP = 450 * 1024

PHONE = "+7 (918) 850-18-18"
ADDRESS = "Тургеневская ул., 27"
HOURS = "10:00–20:00"
LINKS = [
    "tel:+79188501818",
    "https://t.me/+79188501818",
    "https://wa.me/79188501818",
    "https://yandex.ru/web-maps/webview?mode=booking&booking[permalink]=139999251495&booking[standalone]=true",
]


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.errors = [], []
        self.refs, self.imgs = [], []
        self.text_parts, self._skip = [], 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "img":
            self.imgs.append((a, self.getpos()[0]))
        for key in ("src", "href"):
            if a.get(key):
                self.refs.append((a[key], self.getpos()[0]))
        if tag in ("script", "style"):
            self._skip += 1
        if tag not in VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        # <x/> — самозакрытый: проверяем атрибуты, в стек не кладём
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack and self.stack[-1][0] == tag:
            self.stack.pop()
            if tag in ("script", "style"):
                self._skip -= 1

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack or self.stack[-1][0] != tag:
            opened = self.stack[-1] if self.stack else ("—", 0)
            self.errors.append(f"строка {self.getpos()[0]}: </{tag}> закрывает <{opened[0]}> (открыт на строке {opened[1]})")
            # восстановление: снимаем до совпадающего тега, если он есть
            for i in range(len(self.stack) - 1, -1, -1):
                if self.stack[i][0] == tag:
                    del self.stack[i:]
                    break
        else:
            self.stack.pop()
        if tag in ("script", "style"):
            self._skip -= 1

    def handle_data(self, data):
        if not self._skip:
            self.text_parts.append(data)


def norm(s):
    return re.sub(r"\s+", " ", s.replace(" ", " ").replace(" ", " ")).strip()


def read_prices():
    """Строки таблицы цен из facts.md: (услуга, цена, описание)."""
    rows = []
    for line in FACTS.read_text(encoding="utf-8").splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 3 and re.fullmatch(r"\d+ ₽", cells[1]):
            rows.append(tuple(cells))
    return rows


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass
    errors = []
    index = ROOT / "index.html"
    if not index.is_file():
        print(f"FAIL: нет {index}")
        return 1
    html = index.read_text(encoding="utf-8")

    page = Page()
    page.feed(html)
    page.close()
    errors += page.errors
    for tag, line in page.stack:
        errors.append(f"незакрыт <{tag}> (строка {line})")

    text = norm(" ".join(page.text_parts))
    raw = norm(html)

    # локальные ссылки и картинки существуют
    for ref, line in page.refs:
        u = urlparse(ref)
        if u.scheme or ref.startswith(("#", "//", "data:")):
            continue
        path = unquote(u.path)
        if not path:
            continue
        target = (ROOT / path.lstrip("/")).resolve()
        if not target.exists():
            errors.append(f"строка {line}: нет файла {ref}")

    # css/js, на которые ссылается страница, тоже проверяем на url(...)
    css = ROOT / "css" / "styles.css"
    if css.is_file():
        for ref in re.findall(r"url\(['\"]?([^'\")]+)", css.read_text(encoding="utf-8")):
            if ref.startswith(("data:", "http", "#")):
                continue
            if not (css.parent / ref).resolve().exists():
                errors.append(f"styles.css: нет файла {ref}")

    # цены и описания — ровно как в facts.md
    prices = read_prices()
    if len(prices) != 6:
        errors.append(f"facts.md: ожидалось 6 строк цен, найдено {len(prices)}")
    for name, price, desc in prices:
        for needle in (name, price, desc):
            if norm(needle) not in text:
                errors.append(f"нет в тексте страницы: «{needle}»")

    # контакты
    for needle in (PHONE, ADDRESS, HOURS):
        if needle not in text:
            errors.append(f"нет в тексте страницы: «{needle}»")
    hrefs = {r for r, _ in page.refs}
    for link in LINKS:
        if link not in hrefs:
            errors.append(f"нет ссылки {link}")

    # заглушки
    low = raw.lower()
    for bad in ("lorem", "todo", "ipsum"):
        if bad in low:
            errors.append(f"в index.html есть «{bad}»")
    m = re.search(r"\[[^\]]{0,60}\]", text)
    if m:
        errors.append(f"в тексте страницы заглушка: {m.group(0)}")

    # img: alt, width, height
    for attrs, line in page.imgs:
        for key in ("alt", "width", "height"):
            if key not in attrs or (key != "alt" and not str(attrs[key]).isdigit()):
                errors.append(f"строка {line}: <img> без {key}")

    # размер webp
    img_dir = ROOT / "assets" / "img"
    webps = sorted(img_dir.glob("*.webp")) if img_dir.is_dir() else []
    if not webps:
        errors.append("нет webp в assets/img/")
    for f in webps:
        if f.stat().st_size > MAX_WEBP:
            errors.append(f"{f.name}: {f.stat().st_size // 1024} КБ > 450 КБ")

    if errors:
        print(f"FAIL: {len(errors)} ошибок")
        for e in errors:
            print(" -", e)
        return 1
    print(f"OK: {len(page.imgs)} img, {len(webps)} webp, {len(prices)} цен, {len(page.refs)} ссылок")
    return 0


if __name__ == "__main__":
    sys.exit(main())
