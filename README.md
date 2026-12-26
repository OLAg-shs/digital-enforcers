# Digital Enforcers

Free, interactive cybersecurity education. Learn how to avoid getting hacked, earn XP, unlock badges, pass the final exam, and earn a branded certificate.

## Run locally

```bash
./run.sh
```

Open http://localhost:8000

## Features

- Organized single-page app with views: Home, Learn, Play, Library, Cases, News, Exam, Certificates, Progress, Leaderboard.
- 20 modules, 82 lessons. Every module has at least 4 lessons.
- Each lesson, quiz question, game and case ends with a real-world story and a matching video.
- 50-question quiz + 39-question final exam (75% to pass).
- 10 interactive mini games.
- 18 real case studies, 12 news items.
- Library: 12 e-books and 18 verified YouTube videos.
- Daily tips, safety checklist, progress tracking.
- Gamification: XP, levels, badges, streaks, confetti.
- Certificates: branded PNG, downloadable, printable as PDF, shareable.
- Dark / light theme toggle.
- PWA: installable, works offline after first load.
- Auth (JWT + bcrypt) with progress sync; guests supported with local storage.

## API

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET/PUT /api/progress
- POST /api/exam/submit
- GET /api/certificates
- GET /api/leaderboard

## Stack

FastAPI + SQLite backend, vanilla HTML/CSS/JS frontend.

## Host on a free platform

The repo includes `Dockerfile` and `render.yaml`.

1. Push this repo to GitHub (already done at `OLAg-shs/digital-enforcers`).
2. Create a free account at https://render.com and click **New + → Blueprint**.
3. Pick the `digital-enforcers` repo. Render reads `render.yaml` and creates the service.
4. Render generates `DIGITALENFORCERS_SECRET` automatically. No extra env vars are needed.
5. Open the URL Render gives you.

Note: Render's free tier uses an ephemeral disk. SQLite data (`digitalenforcers.db`) resets on restart. For permanent progress, move the database to a managed Postgres service later.
