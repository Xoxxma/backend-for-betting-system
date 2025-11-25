# Backend – Esports Betting API (Lab 5)

Лабораторно-практична робота №5.  
Розширення бекенд-додатку власними сутностями та реалізація REST API для БД букмекерської контори.  

Проєкт реалізує дві пов’язані сутності з курсової роботи:

- **Tournament** – кіберспортивний турнір (The International, Major, Winter Cup тощо).
- **Match** – окремий матч / подія в рамках турніру.

Зв’язок: **один турнір має багато матчів** (one-to-many), а кожен матч належить одному турніру (many-to-one). При запиті матчів турнір підвантажується як вкладений об’єкт, а не лише `tournamentId` (join-вибірка).  

---

## 1. Використані технології

- **Node.js** + **Express**
- **TypeScript**
- **TypeORM**
- **PostgreSQL**
- **ts-node-dev** – для запуску сервера у режимі розробки

---

## 2. Структура проєкту

```text
BETTING-BACKEND/
├─ src/
│  ├─ data-source.ts                 # конфігурація TypeORM (Postgres + entities)
│  ├─ index.ts                       # точка входу, запуск Express-сервера
│  ├─ tournaments/
│  │  ├─ tournament.entity.ts        # сутність Tournament (OneToMany Match)
│  │  ├─ tournament.service.ts       # бізнес-логіка / робота з репозиторієм
│  │  ├─ tournament.controller.ts    # обробники HTTP-запитів
│  │  └─ tournament.router.ts        # маршрути /tournaments
│  └─ matches/
│     ├─ match.entity.ts             # сутність Match (ManyToOne Tournament)
│     ├─ match.service.ts            # бізнес-логіка / робота з репозиторієм
│     ├─ match.controller.ts         # обробники HTTP-запитів
│     └─ match.router.ts             # маршрути /matches
├─ package.json
├─ tsconfig.json
└─ README.md
