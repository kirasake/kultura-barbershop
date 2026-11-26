"""Поиск папки сборки в .autopilot/*/ (имя меняется: при сдаче суффикс --wip снимается)."""
from pathlib import Path


def find_run(root: Path) -> Path:
    base = root / ".autopilot"
    found = sorted(p for p in base.glob("*/") if p.is_dir() and (p / "facts.md").is_file()) if base.is_dir() else []
    if len(found) != 1:
        names = ", ".join(p.name for p in found) or "нет"
        raise SystemExit(
            f"ОШИБКА: в {base} нужна ровно одна папка сборки с facts.md, найдено {len(found)} ({names})"
        )
    return found[0]
