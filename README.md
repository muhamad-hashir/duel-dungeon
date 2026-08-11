# Dungeon Dice Duel

A solo Express.js project built during Scrimba's Learn Express course. Players sign up, log in, choose a hero, and battle a randomly-selected computer opponent in a dice-roll combat system.

## Features

- **Authentication** — Register, login, logout, and session persistence using `express-session` and hashed passwords (`bcrypt`)
- **Hero roster** — 12 heroes, each with unique Attack Power, Defense Power, and Max HP stats
- **Dice-based combat** — Every round rolls independent attack/defense dice for both sides; damage is calculated and applied simultaneously
- **Session-isolated battles** — Each user's battle state is tracked separately server-side, so multiple people can play at once without interfering with each other
- **Static frontend** — Vanilla JS frontend with animated battle UI, HP bars, and hero selection grid

## Tech Stack

- **Backend:** Node.js, Express
- **Auth:** express-session, bcrypt
- **Frontend:** Vanilla JavaScript (ES modules), HTML, CSS
- **Storage:** In-memory (no database — user accounts and battle state reset on server restart)

## Project Structure

```
duel-dungeon/
├── server.js
├── data/
│   └── heroes.js
├── domain/
│   └── diceGameEngine.js
├── routes/
│   ├── authRoutes.js
│   └── diceGameRoutes.js
└── public/
    ├── index.html
    ├── index.css
    ├── index.js
    ├── authUI.js
    ├── logout.js
    ├── signin.html
    ├── signin.js
    ├── signup.html
    └── signup.js
```

## API Routes

| Method | Route                | Description                          |
|--------|-----------------------|---------------------------------------|
| POST   | `/api/auth/register`  | Create a new account                  |
| POST   | `/api/auth/login`     | Log in and start a session            |
| POST   | `/api/auth/logout`    | End the current session               |
| GET    | `/api/auth/me`        | Check current login status            |
| GET    | `/api/heroes`         | Get all available heroes              |
| POST   | `/api/battle/start`   | Start a battle with a chosen hero     |
| POST   | `/api/battle/round`   | Roll dice and resolve a combat round  |
| POST   | `/api/battle/reset`   | Reset the current battle              |

## Setup

```bash
npm install
npm start
```

Then visit `http://localhost:3000`

## Notes

- Users and battle state are stored in memory only — restarting the server clears all accounts and active battles.
- This project was built as a single-player vs-computer prototype. A real-time 2-player version (with a friend, not the computer) is planned as a separate rebuild using Firebase Realtime Database and Auth, themed around House of the Dragon.

## Status

✅ Complete — all core Express challenge requirements (auth, sessions, routing, game logic) implemented and working.
```