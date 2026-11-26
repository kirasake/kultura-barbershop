window.STATE =
{
  "version": 2,
  "slug": "kultura-barbershop",
  "dir": "2026-11-26-kultura-barbershop--wip",
  "title": "Сайт барбершопа «Культура»",
  "mode": "semi",
  "depth": "normal",
  "tier": "T0",
  "briefFile": "2026-11-26-brief.md",
  "memoryFile": "AGENTS.md",
  "memoryOwner": "autopilot",
  "skillDir": "C:/Users/X-GAMING/.claude/skills/autopilot",
  "baseCommit": null,
  "startedAt": "2026-11-26T22:57:02+03:00",
  "updatedAt": "2026-11-26T23:02:40+03:00",
  "finishedAt": null,
  "stages": [
    {
      "id": "preflight",
      "status": "done",
      "startedAt": "2026-11-26T22:57:02+03:00",
      "finishedAt": "2026-11-26T22:57:22+03:00"
    },
    {
      "id": "manifest",
      "status": "done",
      "startedAt": "2026-11-26T22:57:22+03:00",
      "finishedAt": "2026-11-26T22:57:33+03:00"
    },
    {
      "id": "briefing",
      "status": "skipped",
      "startedAt": "2026-11-26T22:57:33+03:00",
      "finishedAt": "2026-11-26T22:59:51+03:00",
      "note": "вопросов не потребовалось: цены, фото, контакты взяты с их карточки на Яндексе"
    },
    {
      "id": "spec",
      "status": "done",
      "startedAt": "2026-11-26T22:59:58+03:00",
      "finishedAt": "2026-11-26T23:01:15+03:00"
    },
    {
      "id": "plan",
      "status": "active",
      "startedAt": "2026-11-26T23:01:15+03:00"
    },
    {
      "id": "build",
      "status": "pending"
    },
    {
      "id": "review",
      "status": "pending"
    },
    {
      "id": "final",
      "status": "pending"
    }
  ],
  "requirements": {
    "total": 9,
    "done": 0,
    "inTicket": 9,
    "inSpec": 0,
    "placeholder": 0,
    "deferred": 0,
    "dropped": 0
  },
  "tickets": [
    {
      "id": "01",
      "title": "Сайт барбершопа «Культура» целиком",
      "requirements": [
        "R01",
        "R02",
        "R03",
        "R04",
        "R05",
        "R06",
        "R07i",
        "R08i",
        "R09i"
      ],
      "blockedBy": [],
      "wave": 1,
      "zone": [
        "index.html",
        "css/",
        "js/",
        "assets/",
        "tools/"
      ],
      "review": "нет",
      "model": "сильная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    }
  ],
  "tests": null,
  "debt": {
    "placeholders": [],
    "assumptions": [],
    "emptyEnv": []
  },
  "additions": [],
  "coverage": {
    "found": 3,
    "fixed": 3,
    "deferred": 0,
    "items": []
  },
  "concerns": [],
  "blind": null,
  "beats": [
    "2026-11-26T22:57:02+03:00",
    "2026-11-26T22:57:22+03:00",
    "2026-11-26T22:57:33+03:00",
    "2026-11-26T22:59:51+03:00",
    "2026-11-26T22:59:58+03:00",
    "2026-11-26T23:01:15+03:00",
    "2026-11-26T23:02:39+03:00",
    "2026-11-26T23:02:40+03:00"
  ],
  "rev": 12,
  "waiting": null,
  "waits": [],
  "log": [
    {
      "t": "2026-11-26T22:57:02+03:00",
      "k": "init"
    },
    {
      "t": "2026-11-26T22:57:22+03:00",
      "k": "stage",
      "id": "manifest",
      "act": "start"
    },
    {
      "t": "2026-11-26T22:57:33+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "start"
    },
    {
      "t": "2026-11-26T22:59:51+03:00",
      "k": "stage",
      "id": "briefing",
      "act": "skip",
      "note": "вопросов не потребовалось: цены, фото, контакты взяты с их карточки на Яндексе"
    },
    {
      "t": "2026-11-26T22:59:58+03:00",
      "k": "gate",
      "g": "G1",
      "ok": false,
      "open": 9,
      "total": 9
    },
    {
      "t": "2026-11-26T22:59:58+03:00",
      "k": "stage",
      "id": "spec",
      "act": "start"
    },
    {
      "t": "2026-11-26T23:01:15+03:00",
      "k": "gate",
      "g": "G2",
      "ok": true,
      "found": 3,
      "fixed": 3,
      "deferred": 0
    },
    {
      "t": "2026-11-26T23:01:15+03:00",
      "k": "gate",
      "g": "G1",
      "ok": true,
      "open": 0,
      "total": 9
    },
    {
      "t": "2026-11-26T23:01:15+03:00",
      "k": "stage",
      "id": "plan",
      "act": "start"
    },
    {
      "t": "2026-11-26T23:02:39+03:00",
      "k": "tier",
      "v": "T0"
    },
    {
      "t": "2026-11-26T23:02:39+03:00",
      "k": "tickets",
      "n": 1
    },
    {
      "t": "2026-11-26T23:02:40+03:00",
      "k": "gate",
      "g": "G3",
      "ok": true,
      "problems": 0
    }
  ],
  "reqList": [
    {
      "id": "R01",
      "text": "«сделай сайт для этого барбершопа» — сайт именно барбершопа «Культура»",
      "status": "in-ticket"
    },
    {
      "id": "R02",
      "text": "«с красивыми анимациями»",
      "status": "in-ticket"
    },
    {
      "id": "R03",
      "text": "«и актуальными ценами»",
      "status": "in-ticket"
    },
    {
      "id": "R04",
      "text": "«картинки можешь генеририовать сам»",
      "status": "in-ticket"
    },
    {
      "id": "R05",
      "text": "«картинки желательно брать с их источник»",
      "status": "in-ticket"
    },
    {
      "id": "R06",
      "text": "«вот референсы скинул» — визуальный стиль по двум референсам",
      "status": "in-ticket"
    },
    {
      "id": "R07i",
      "text": "(подразумевается) клиент может записаться / связаться с барбершопом",
      "status": "in-ticket"
    },
    {
      "id": "R08i",
      "text": "(подразумевается) адрес, часы работы и контакты барбершопа",
      "status": "in-ticket"
    },
    {
      "id": "R09i",
      "text": "(подразумевается) сайт нормально выглядит на телефоне",
      "status": "in-ticket"
    }
  ],
  "gates": {
    "G1": {
      "ok": true,
      "at": "2026-11-26T23:01:15+03:00",
      "open": 0,
      "total": 9
    },
    "G2": {
      "ok": true,
      "at": "2026-11-26T23:01:15+03:00",
      "found": 3,
      "fixed": 3,
      "deferred": 0
    },
    "G3": {
      "ok": true,
      "at": "2026-11-26T23:02:40+03:00",
      "problems": 0
    }
  },
  "result": null
}
