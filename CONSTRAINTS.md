# CONSTRAINTS

Hard limits for this repository. These are not preferences. If a change needs one of them broken, stop and record why in `DECISIONS.md` first.

## 1. No build step, no bundler, no package manager

`index.html` loads plain `<script>` files in a fixed order. There is no `package.json`, no npm, no TypeScript, no React, no Vite, no service worker generator. The site is what is in the repository, served as-is by GitHub Pages.

Why: the app must open from a phone in Egypt on a weak connection, and must keep working offline after the first load. A build step adds a failure point nobody can debug from the phone.

Never add: `package.json`, `node_modules`, `webpack`, `vite`, `rollup`, `babel`, a framework, a CSS preprocessor, a runtime CDN import.

## 2. Never change a stored progress key without a migration

Progress lives only in the learner's browser `localStorage`. There is no server, no account, no backup. Keys in use today:

| Key | Written by | Holds |
| --- | --- | --- |
| `wzd.srs.v1` | `engine.js` (`KEY`, `VER=1`) | every word/sentence record: interval, ease, due date, right/wrong counts |
| `wzd.srs.ses.v1` | `engine.js` | the open session |
| `plan.v1` / `plan.v2` | `new.js`, `engine.js` | which day the learner is on, which lesson steps are ticked |
| `artikel.v1` | `engine.js` | der/die/das drill state |
| `wzd.pw` | `gate.js` | the screen-password hash that unlocks the app |
| `wzd.snd` | `new.js` | sound on/off |

A rename, a shape change or a version bump without a migration in `WZD_SRS.migrate()` wipes weeks of study. Any change here needs: a migration path, a test with old data present, and a line in `DECISIONS.md`.

## 3. Never rename, move or delete an audio file

3,016 `.mp3` files are referenced by generated name from data modules:

- `audio/<id>.mp3` — words, numbered from the word records
- `audio/ls-<slug>.mp3` — the two text-only lists (`audSlug` in `new.js`)
- `audio/snd-<id>.mp3` — the pronunciation table
- `audio/ui/*.mp3` — correct / wrong / complete / tap
- `audio/ex/*` — exercise audio

A missing file is a silent failure: the button plays nothing. If audio must change, the data that names it changes in the same commit.

## 4. Do not bypass the cache-bump gate

`.github/workflows/deploy.yml` fails the build when `new.js` or `new.css` changed but `const CACHE='...'` in `sw.js` did not. That gate exists because a deploy once shipped new code that phones never loaded. Do not weaken it, do not add `[skip ci]`, do not force-push around it.

## 5. Do not add a server, a login, analytics or a network dependency

The app must work with the phone in airplane mode: lessons, words, audio, exercises, progress. No fetch to a third-party API at runtime, no tracking script, no remote font, no remote image. Fonts are local (`fonts/noto-kufi*.woff2`, `fonts/noto-naskh*.ttf`).

External links are allowed as references only (DW Nicos Weg pages, Goethe PDFs, Hueber shop pages) and must open in a new context, never block a lesson.

## 6. The screen password is a screen, not security

`gate.js` compares a SHA-256 hash held in the file itself. Anyone who reads the source can compute the password. It exists so the link is not casually browsable, nothing more. Never describe it to the learner as protection, and never put a secret, a key or personal data behind it.

## 7. Learner-facing Arabic is Fusha

The learner reads Modern Standard Arabic, not Egyptian colloquial. Ahmed's instruction, 18 Dec 2026: «عايز كله تفصيله فيه بالفصحي». German content stays German; the Arabic that explains it is Fusha. A dialect pass converted lessons, grammar and words; do not reintroduce colloquial lines.

## 8. Do not restructure the lesson engine without the owner

The order of a lesson is fixed by the owner: one section per screen, listening first, then words, grammar, reading, writing, speaking. `STEPS` in `new.js` and `stepsFor()` are the source of that order. A previous attempt to inject grammar cards into another section produced a ~60-screen block and the owner's «مفيش نظام». Change the order only with an explicit instruction, and change `STEPS` alone.

## 9. Do not touch the archived overlays blindly

The deploy assembles `public/` from `site.part-00..02` and a series of `.zip` overlays, then copies every root `.js`/`.css`/`.html` over the top. Root files win; zips fill in what the root does not have. Editing a file that only exists inside a zip, or reordering the unzip steps, changes what ships without changing what you see in the repository. Check `deploy.yml` before assuming a file is live.

## 10. No secrets in the repository

No tokens, no API keys, no passwords, no cookies. The workflow uses the automatic `GITHUB_TOKEN`; nothing else is needed. See `ENV.template.md`.
