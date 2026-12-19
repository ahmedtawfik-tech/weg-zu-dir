# ARCHITECTURE

Weg zu dir is a static, offline-first web app for learning German (A1 to B1) with an Arabic interface. One HTML page, plain JavaScript files loaded in order, no build step, no server, no database.

- Live: https://ahmedtawfik-tech.github.io/weg-zu-dir/
- Source: this repository, branch `main`
- Hosting: GitHub Pages, published by `.github/workflows/deploy.yml` on every push to `main`

## The stack

| Layer | What it is |
| --- | --- |
| Markup | `index.html`, one page, `lang=ar dir=rtl`, one `<div id=view>` that every screen renders into |
| Styles | `new.css`, one file, CSS variables per article colour (`--der`, `--die`, `--das`) |
| Code | ~74 plain `.js` files at the repository root, no modules, no bundler, globals on `window` |
| Data | `.js` files that assign a global (`window.WORDS`, `window.L3`, `window.SERIES`, `window.LESSON_INFO`, `window.WORD_LESSON`, …) |
| Audio | 3,016 `.mp3` files under `audio/`, plus `audio/ui/` and `audio/ex/` |
| Video | `grammar-01.mp4` (lesson 1 grammar video); lesson 2 sources are in the repository but not yet published |
| State | `localStorage` in the learner's browser only |
| Offline | `sw.js`, a hand-written service worker with a versioned cache |
| Access | `gate.js`, a client-side screen password (a SHA-256 hash compared in the browser) |

## Load order (this is the architecture)

`index.html` loads scripts in a fixed order, and that order is load-bearing:

1. **Content modules** — `data.js`, `vokab.js`, `a2.js`, `b1.js`, `lesson-order.js`, `lesson-info.js`, `lessons3.js` … `lessons14.js`, `newwords*.js`, `daily-*.js`, `alltag-data.js`, `nicos-data.js`, `series.js`, `series2.js`, `writing-data.js`, `write-a1.js`, `write-a2.js`, `lesen-data.js`, `plan-data.js`, `horen-data*.js`, `sprech-*.js`, `bank-data.js`, `grammar-deep*.js`, `netzwerk-*.js`, `grammatik-aktiv-*.js`, `ga35-*.js`. Each one assigns a global; nothing imports anything.
2. **Engine** — `engine.js`, which defines two globals: `WZD_SRS` (the versioned store) and `ENGINE` (the practice screen, sessions, exercises, plan-day checks).
3. **Gate** — `gate.js`, which either injects `new.js` (if the stored hash matches) or renders the password screen.
4. **UI** — `new.js`, which reads the globals above and renders every screen into `#view`: home, plan, lessons, daily sentences, Mündlich, listening, writing, sounds, grammar.

Consequence for anyone editing: a new content module must be added to `index.html` in the right place, and a new global must exist before the module that reads it. There is no tree-shaking, no dead-code elimination, and no error boundary: a syntax error in any file stops the app before `new.js` runs.

## Screens

Bottom bar: الرئيسية (home), الخطة (plan), الدروس (lessons), الجمل (daily sentences), الموندليش (Mündlich), الاستماع (listening), الكتابة (writing), الأصوات (sounds), القواعد (grammar).

A lesson day is a sequence of screens defined once in `new.js`:

```
STEPS = [rev (20 min), g (45), w (40), br (30), nicos (55), spk (30), wri (20)]
```

`stepsFor()`, `stepDone()` and `bar()` render that sequence; `openLesson(n)` and `openDay(n)` are the entry points. One section per screen, listening before words — that order came from the owner after the previous layout was rejected as a jumble.

## Data model (there is no database)

All persistent state is `localStorage`, written by `engine.js` and `new.js`:

| Key | Shape |
| --- | --- |
| `wzd.srs.v1` | `{v:1, items:{id:{de,ar,day,src,seen,ok,bad,last,iv,ef,reps,lapses,due}}, days:{}, mig:{}}` |
| `wzd.srs.ses.v1` | the open practice session |
| `plan.v1` / `plan.v2` | current day, per-step ticks |
| `artikel.v1` | der/die/das drill state |
| `wzd.pw` | screen-password hash |
| `wzd.snd` | sound on/off |

Scheduling is SM-2 (`grade()` in `engine.js`): correct on first try is quality 5, a miss is quality 2, ease floor 1.3, first interval 1 day, then 3 days, then `iv * ef`, a lapse returns in 10 minutes. Anything that changes this must keep old records readable (see `CONSTRAINTS.md`).

## Audio resolution

Audio is looked up by name, never by index into a list:

- `audio/<id>.mp3` — a word record's own file (`w.f` when set, otherwise `w<index>.mp3`)
- `audio/ls-<slug>.mp3` — the two text-only lists, slug from `audSlug()` in `new.js`
- `audio/snd-<id>.mp3` — the pronunciation table
- `audio/ui/{correct,wrong,complete,tap}.mp3` — feedback sounds

When a file is missing the button is silent; there is no error state. `playWord()` and `sayFile()` fall back to speech synthesis in some paths, which is why a missing file can go unnoticed on a device that has German voices installed.

## Build and publish

`.github/workflows/deploy.yml` runs on push to `main`:

1. Check out, then unzip the content overlays (`content-fusha*.zip`) over the working tree.
2. **Cache-bump gate**: if `new.js` or `new.css` changed in this push, `const CACHE='…'` in `sw.js` must also change, or the job fails.
3. Assemble `public/`: unzip `site.part-00..02` (the archived site, including `audio/`), copy the explicitly listed modules, then copy **every** root `*.js`, `*.css`, `*.html` over the top — root files are authoritative over the archived copy.
4. Unzip the audio batches (`audio-part*.zip`, `wzd-audio-*.zip`) into `public/audio`, then the overlay zips (`exam-v1.zip`, `wzd-new-overlay-*.zip`, `wzd-root-fusha-all-*.zip`, `wzd-fix1-sweep-*.zip`, `wzd-batch3-*.zip`, `daily-fusha-fix-*.zip`).
5. `test -f` guards on key files, then upload and deploy the Pages artifact.

Two consequences: a file that exists only inside a zip is live but invisible in the repository listing, and a root file silently overrides an overlay. Check `deploy.yml` before concluding that a change will not ship.

## Service worker

`sw.js` precaches the app shell (all JS, CSS, fonts, icons, `index.html`) under a versioned cache name. `index.html`, `new.js` and `new.css` are network-first; everything else is cache-first with a network fallback. Media (`.mp3`, `.pdf`, `.mp4`) is cached on use, not precached. Old caches are dropped on activate, and cached audio is carried forward so a cache bump does not re-download 3,000 files.

The learner updates by closing the app from recent apps and reopening it. That behaviour is the reason the cache-bump gate exists.

## What is not here

No server, no API, no accounts, no telemetry, no database, no tests, no linter, no CI beyond publish. Verification is manual: `node --check` on changed files, then open the site.
