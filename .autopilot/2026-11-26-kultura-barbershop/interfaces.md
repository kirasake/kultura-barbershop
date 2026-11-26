# Границы и правила проекта

## Правила проекта
- Все тексты, цифры, цены, контакты — только из `.autopilot/2026-11-26-kultura-barbershop--wip/facts.md`. Ничего не выдумывать (имена, регалии, стаж, количество клиентов). Нет факта — не пишем.
- Язык сайта — русский. Комментарии в коде — по необходимости, кратко.
- Без сборщиков и npm. Только `index.html`, `css/styles.css`, `js/main.js`, `assets/`.

## Границы, решённые в спецификации
| Модуль | Владеет | Отдаёт другим |
|---|---|---|
| `assets/img/` | оптимизированные webp | файлы с именами по смыслу: `hero-*.webp`, `interior-*.webp`, `work-*.webp`, `cut-*.webp`, `logo.webp`, `gen-*.webp` (сгенерированные) |
| `index.html` | разметка всех секций, порядок: header, hero, perks, about, services, marquee, gallery, masters, reviews, stats, faq, contacts, final-cta, footer | атрибуты для JS: `data-reveal` (появление при прокрутке, опц. `data-reveal-delay="ms"`), `data-count="596"` (счётчик), `data-parallax="0.15"`, `data-lightbox` на ссылках галереи, `.faq details` (нативные), `#burger`/`#nav` |
| `css/styles.css` | токены в `:root` (`--bg`, `--bg-2`, `--gold`, `--text`, `--muted`, шрифты), все стили и keyframes | класс `.is-visible` (ставит JS для `[data-reveal]`), `.is-scrolled` на `header`, `.nav-open` на `body`, `.js` на `html` — анимационные скрытые состояния ТОЛЬКО под `.js` |
| `js/main.js` | поведение | ставит `html.js`; reveal, counters, parallax, header-scroll, burger, lightbox, preloader (снимается на load, но не позже 2.5 с); всё отключается при `prefers-reduced-motion` |

## Стек, запуск, проверка
- Статика: HTML5 + CSS + ванильный JS (ES2020), без npm. Шрифты Google Fonts по `<link>`.
- Python 3 вызывается как `py -3` (Windows; `python3` — заглушка Microsoft Store). Pillow 13 установлен.
- Запуск: открыть `index.html` или `py -3 -m http.server 8080` в корне.
- **Проверка (создаёт таск 01):** `py -3 tools/check.py` — одна команда, код выхода ≠0 при ошибке. Проверяет минимум: все `src`/`href` на локальные файлы существуют; все 6 цен из `facts.md` есть в `index.html` ровно; телефон/адрес/часы есть; нет `lorem`, `TODO`, `[`-заглушек; каждый `<img>` имеет `alt`, `width`, `height`; размер каждого webp ≤ 450 КБ; HTML парсится (html.parser) без незакрытых секций.
- Скрипт конвертации фото: `tools/build_images.py` (Pillow) — из `.autopilot/2026-11-26-kultura-barbershop--wip/source-photos/` и `.../generated/` в `assets/img/`. Исходники в `.autopilot/` не трогать.
- Не трогать: `.autopilot/**` (только читать), `AGENTS.md`, `CLAUDE.md`, `.gitignore`.
