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

## Share on social media (flyer + QR code)

All ready-to-post files are in `marketing/`:

- `flyer.png` — branded flyer, 2160×2700 (4:5 portrait post / print).
- `flyer-square.png` — branded square post, 2160×2160 (1:1).
- `og-image.png` — link preview image, 2400×1260 (used by the `og:image` tag).
- `qr-code.png` — QR code, teal on white, 784×784.
- `qr-code-print.png` — QR code, pure black on white (best for printing).
- `qr-code.svg` — vector QR code for any size.
- `flyer.html` / `og-image.html` — source designs (edit text here, then re-render).

The QR code opens **https://olag-shs.github.io/digital-enforcers/**.

Re-render after editing (needs Node + Playwright + Chromium):

```bash
node marketing/render.js          # flyer, square flyer, link-preview image
node marketing/render-social.js   # 7-day launch pack: 7 feed posts + 7 stories
node marketing/render-event.js    # "Beyond the Screen" event flyer (portrait + square)
```

### "Beyond the Screen" event pack

Content for the in-person cybersecurity awareness event at a church:

- `beyond-the-screen.png` / `beyond-the-screen-square.png` — event flyer (portrait 2160×2700, square 2160×2160).
- `event-flyer.html` / `render-event.js` — source and renderer.
- `beyond-the-screen-captions.md` — 7-day countdown scripts, captions for all platforms, talking points, and filming tips.

### 7-day social launch pack

Ready-to-post content for the week after launch, in `marketing/social/`:

- `post-1.png` ... `post-7.png` — 1080×1080 square feed posts (Instagram, Facebook, LinkedIn, X, WhatsApp).
- `story-1.png` ... `story-7.png` — 1080×1920 (Instagram/Facebook Stories, TikTok, YouTube Shorts covers).
- `social.html` / `render-social.js` — source design and renderer.
- `social-captions.md` — captions for every platform, TikTok/Reels scripts, alt text, hashtags, and a posting schedule.

Topics: launch, phishing, passwords and 2FA, Colonial Pipeline case study, deepfakes, games, exam and certificate.

### Videos (MP4)

- `marketing/videos/launch-trailer.mp4` — 21 s, 9:16 (1080×1920). Slideshow of all 7 launch posts. Use for Reels, TikTok, Shorts.
- `marketing/videos/event-promo.mp4` — 12 s, 4:5 (1080×1350). Slow zoom over the "Beyond the Screen" flyer. Use for feed posts and Stories.
- `marketing/videos/story-scam.mp4` — 20 s, 9:16 (1080×1920). Short story: phishing link, account drained, impact, then the event invitation. (Archive version, graphic scene style.)
- `marketing/videos/story-scam-v2.mp4` — 61 s, 9:16 (1080×1920). Cinematic version: people, voiceover narration, and captions showing a phishing scam from one fake text to an empty bank account, ending with the event invitation.

### Black Sherif "Jolie" music

You must provide your own copy of the track. Mux the music into the cinematic story video with:

```bash
ffmpeg -y -i marketing/videos/story-scam-v2.mp4 -i marketing/music/jolie.mp3 -shortest -c:v copy -c:a aac -b:a 192k -filter:a "volume=0.7" -map 0:v:0 -map 1:a:0 marketing/videos/story-scam-final.mp4
```

This keeps the video as-is and adds the music on top. The voiceover on the video will still be heard.

### Apple-style flyer

- `marketing/apple-flyer.png` / `marketing/apple-flyer-square.png` — clean, minimal Apple-style design (white, large type, soft shadows).
- `marketing/apple-flyer.html` / `marketing/render-apple.js` — source and renderer.

### View everything

Open `marketing/gallery.html` in any browser to browse all images and videos.

Regenerate the QR code (needs `qrencode`):

```bash
cd marketing
qrencode -o qr-code.png -s 16 -m 4 -l H --foreground=1F4D4D --background=FFFFFF "https://olag-shs.github.io/digital-enforcers/"
```

## Stack

FastAPI + SQLite backend, vanilla HTML/CSS/JS frontend.

## Live demo (free, automatic from GitHub)

GitHub Pages is enabled for this repo and deploys on every push to `master`:

**https://olag-shs.github.io/digital-enforcers/**

On this static host the site runs in guest mode: lessons, games, quiz, exam, certificates and progress all work, saved in the browser. Login, leaderboard and cross-device sync need the backend (see below).

## Host the full app with backend (free)

The repo includes `Dockerfile` and `render.yaml`.

1. Create a free account at https://render.com and click **New + → Blueprint**.
2. Pick the `digital-enforcers` repo. Render reads `render.yaml` and creates the service.
3. Render generates `DIGITALENFORCERS_SECRET` automatically.
4. Open the URL Render gives you.

Note: Render's free tier uses an ephemeral disk. SQLite data (`digitalenforcers.db`) resets on restart. For permanent progress, move the database to a managed Postgres service later.

### Vercel

Vercel Hobby (free) can run FastAPI as a Python function, but its disk is read-only except a temporary `/tmp`. SQLite cannot persist there, so progress, accounts and certificates would reset. Deploying also needs your own Vercel account login or token.
