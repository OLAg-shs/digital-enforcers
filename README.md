# Digital Enforcers

Free, interactive cybersecurity education. Learn how to avoid getting hacked, earn XP, unlock badges, pass the final exam, and earn a branded certificate.

## Run

```bash
./run.sh
```

Open http://localhost:8000

## Features

- Organized single-page app with views: Home, Learn, Play, Library, Cases, News, Exam, Progress, Certificates, Leaderboard.
- 20 modules, 70+ lessons with real-world stories and videos.
- 50-question quiz + 30-question final exam (75% to pass).
- 10 interactive mini games.
- 18 real case studies, 12 news items.
- Library: 12 free e-books, 10 video searches.
- Daily tips, safety checklist, progress tracking.
- Gamification: XP, levels, badges, streaks, confetti.
- Certificates: branded PNG, downloadable, shareable.
- Auth (JWT + bcrypt) with progress sync; guests supported.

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