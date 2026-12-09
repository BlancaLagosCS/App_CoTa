# CoTa — project context

CoTa is a gamified to-do app with a wellness focus: it motivates users to complete their daily tasks and includes mood tracking and grounding exercises. The theme is a **cozy comfort drink**: the user's pet is a cup.

## How we work

- For every instruction: **explain the plan first**, ask clarifying questions when something is ambiguous, and **wait for approval** before changing files.
- The owner is practicing technical English: keep **code, comments and docs in English**.
- **App UI text is in Spanish** (Latin American Spanish, Chile and nearby).

## Platforms and stack

- Android first; web and iOS later.
- Frontend: React Native + Expo (TypeScript), Axios for HTTP.
- Backend: Python + FastAPI.
- Database: MySQL (data lives on the server, not only on the phone).
- Ngrok (development only): lets the Android phone reach the FastAPI server running on the PC.

## Repository layout

```
App_CoTa/
├── CLAUDE.md          this file
├── CoTa_app/          Expo app (run `npx expo start` from INSIDE this folder)
├── CoTa_backend/      FastAPI backend (see "Running the backend")
└── docs/
    ├── DB_CoTa.drawio.xml   original data model (includes the business side, later phase)
    └── DB_CoTa_v2.drawio    CURRENT data model for the app (rules in its notes box)
```

## Running the backend

From inside `CoTa_backend/` (PowerShell):

```powershell
.venv\Scripts\Activate.ps1          # activate the virtual environment (once per terminal)
pip install -r requirements.txt     # only the first time, or when requirements change
uvicorn app.main:app --reload       # start the API at http://127.0.0.1:8000
```

- Settings come from `CoTa_backend/.env` (copy `.env.example`; `.env` is git-ignored).
- `GET /health/db` checks the database connection. Interactive API docs: `http://127.0.0.1:8000/docs`.
- Structure: `app/main.py` (routes), `app/core/config.py` (settings), `app/db/session.py` (engine + `get_db()`), `app/db/base.py` (`Base` + constraint naming convention), `app/models/` (one file per area; every model must be imported in `app/models/__init__.py`).

### Migrations (Alembic)

The database schema is managed **only through Alembic migrations** (never create or change tables by hand in phpMyAdmin). From `CoTa_backend/` with the venv active:

```powershell
alembic revision --autogenerate -m "add x to y"   # after changing models: generates a migration (REVIEW it before applying)
alembic upgrade head                              # apply pending migrations   (php artisan migrate)
alembic downgrade -1                              # undo the last migration    (php artisan migrate:rollback)
alembic current                                   # show the applied version
alembic check                                     # confirm models and database match
```

Migration files live in `alembic/versions/` and are named by date. The database URL comes from `.env` (see `alembic/env.py`), not from `alembic.ini`.
- Stack: SQLAlchemy 2 (ORM), PyMySQL (driver), Alembic (migrations), pydantic-settings.
- Local database: `cota_app`, user `root`, no password, served by **MariaDB 11.6** (`C:\Program Files\MariaDB 11.6`), a Windows service on port 3306 that starts automatically.
- XAMPP is used only for **Apache + phpMyAdmin**. Do **not** start XAMPP's MySQL module: it would fight MariaDB for port 3306.

## Frontend (CoTa_app)

Expo SDK 58 + Expo Router (routes in `src/app/`). Read `CoTa_app/AGENTS.md` before touching Expo APIs (check the versioned docs; install packages with `npx expo install`).

- `src/app/_layout.tsx`: root Stack, font loading (Fredoka + Nunito), `AppStateProvider`, global `<Toast />`.
- `src/app/index.tsx`: placeholder home with a "Hacer check-in" button.
- `src/app/mood-check-in.tsx`: mood check-in flow (faces → words → thank-you). Full-screen page sliding up (not a native modal, so the toast stays visible); leaving is blocked with `usePreventRemove` until finished.
- `src/features/mood/`: check-in pieces (`faces-step`, `words-step`, `reflection-sheet`, `done-step`, `mood-summary`), sample `data.ts`, `time-blocks.ts`.
- `src/components/`: shared UI (`app-text`, `buttons`, `icons`, `pet-cup`, `mood-face`, `pet-with-bubble`, `app-header`, `toast`, `background-beans`).
- `src/constants/theme.ts`: colors (light / dark), illustration colors, fonts, spacing. `useTheme()` returns the current colors.
- `src/state/app-state.tsx`: TEMPORARY in-memory points, custom words and toast (until the backend is connected).
- Pet and faces are SVG placeholders drawn in code (`react-native-svg`); the owner's final art replaces them later.
- Approved design mockup: https://claude.ai/artifact/6ot2x8KRM8NTpBCLSWbKSK
- Check before finishing: `npx tsc --noEmit` (route types refresh when `npx expo start` runs).

## Visual style

Simple 2D drawn style, pastel colors, subtle coffee-shop (cafetería) feel.

## Authentication

- Email + password for now (`users.password_hash`, `users.email` UNIQUE).
- Google login planned later: the app gets a Google ID token, FastAPI verifies it, finds or creates the user (`users.google_id`) and returns our own JWT. `password_hash` is nullable for that reason. Needs a Google Cloud project and an Expo development build (not Expo Go).

## Game rules

### Pet and currency
- Starter pet: a plain ceramic cup (`drink_type = 'cup'`). Points are called **gotitas**.
- After level 1 the user chooses **coffee** or **tea** and can switch at any time. Points are then shown as **coffee beans** or **tea leaves**.
- There is **one points balance**; the name and icon only depend on `pets.drink_type`.
- The level belongs to the **user** (not the pet) and is based on `users.total_points_earned`, so it never goes down when points are spent.

### Earning points
| Action | Base points |
|---|---|
| Task: fácil / normal / difícil | 1 / 2 / 3 |
| Grounding exercise completed | 2 |
| Mood check-in (once per time block) | 1 |
| Streak milestones | see Streaks |

Tasks and grounding exercises are multiplied by the user's **latest mood** at completion time:
- score 1 (lowest face): ×2
- score 2 (low face): ×1.5, **rounded up**
- scores 3–5: ×1

### Mood check-in time blocks
- morning 5:00–12:59, afternoon 13:00–18:59, night 19:00–4:59.
- 0:00–4:59 counts toward the **previous day's** night block.

### Rewards
- Each reward becomes **available** at `unlock_level` and **costs** points (`cost`). Buying creates a `user_rewards` row and a negative `point_transactions` entry. A user cannot buy the same reward twice.

### Streaks
- A day counts when the user **completes a task or a grounding exercise** (mood check-ins do not count).
- The streak day runs **5:00 to 2:30**. **2:30–4:59 is a rest window**: actions then do not count for any streak day.
- A missed day breaks the streak, unless a streak protector is used.
- Day 3: **+5 points**, only **once ever**, or again after the user comes back from **two months of inactivity** (no streak days).
- Every 21 days in a row: the user chooses **+15 points or a streak protector**. Streak protector details will be defined when we build that feature.

## Mood check-in (feature design)

- Shown when the app opens **and** when it returns from the background, if at least **1 hour** has passed since the last answer.
- Step 1: pick one of **5 faces**. Required: the screen cannot be dismissed without a face.
- No label under each face: only a tiny "Mal" (left) and "Bien" (right) under the row.
- Step 2: emotion words related to that face, plus **skip** ("Saltar") and a **"+ Otra"** to add a custom word. Custom words are saved for that user and offered again. Words use "/a" (angustiado/a) when the gender is unknown, the matching form when known.
- "¿Reflexionar?" with a feather button opens a sheet with "¿Quieres contar algo más?" (the optional note).
- Low moods (scores 1-2): "¿Un ejercicio de autorregulación?" with a balance-icon button, below "¿Reflexionar?".
- Icon-only buttons always have a hidden accessibility label.
- Step 3 (thank-you, +1 gotita): lasts 5 seconds, a double tap anywhere skips it. The reward message ("Ganaste tu gotita de la mañana. La próxima se puede ganar desde las 13:00.") is a 3-second toast at the bottom.
- Users can see their **mood history**.

## Grounding exercises

- Suggested when the user picks a low mood, and always available from the menu.
- Every session is saved (`grounding_sessions`) for the user's history.

## Data model summary (see docs/DB_CoTa_v2.drawio)

`users`, `genders`, `pets`, `pet_dialogues`, `moods`, `emotions`, `mood_entries`, `tasks`, `point_transactions`, `rewards`, `user_rewards`, `grounding_exercises`, `grounding_sessions`, `streak_days`, `streak_rewards`.

Names are English `snake_case`. `point_transactions` is a ledger (one row per points change, storing `base_points`, `multiplier` and `amount`); the current balance is kept on `users.points_balance`.

## Later phase (not in the first version)

The business side of the original model: organizations, plans, purchases, activation codes, analysts and usage reports.
