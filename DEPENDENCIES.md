# DEPENDENCIES

The approved list. Anything not here needs a decision in `DECISIONS.md` before it is used.

## Runtime (what the app loads in the browser)

**None.** No npm package, no CDN, no third-party script, no remote font, no remote image. The app is `index.html`, `new.css`, ~74 local `.js` files, local fonts and local audio.

Browser APIs the code depends on:

| API | Used for | Where |
| --- | --- | --- |
| `localStorage` | all progress | `engine.js`, `new.js`, `gate.js` |
| Service Worker + Cache API | offline | `sw.js` |
| Web Crypto (`crypto.subtle.digest`) | the screen-password hash | `gate.js` |
| `Audio` / `HTMLAudioElement` | word and UI sound | `new.js`, `engine.js` |
| `speechSynthesis` | fallback when a file is missing | `new.js` |
| `navigator.vibrate` | haptic feedback | `new.js` |
| `matchMedia('(prefers-reduced-motion)')` | motion opt-out | `new.js` |

Anything that requires a newer browser than a 2022 mid-range Android Chrome breaks the owner's phone. Test there, not in a desktop browser.

## Local fonts

`fonts/noto-kufi-400.woff2`, `fonts/noto-kufi.woff2`, `fonts/noto-naskh-400.ttf`, `fonts/noto-naskh-700.ttf` — shipped in the repository and precached. Do not replace them with a Google Fonts link.

## Build and CI

| Dependency | Version | Why |
| --- | --- | --- |
| `actions/checkout` | v4 | check out the repository |
| `actions/configure-pages` | v5 | Pages setup |
| `actions/upload-pages-artifact` | v3 | upload `public/` |
| `actions/deploy-pages` | v5 | publish |
| `unzip` | runner default | expand the site and audio archives |
| `sha256sum` | runner default | integrity checks in the older workflow revisions |
| `node` | any LTS, local only | `node --check` on changed files before pushing |

No npm install step, no lockfile, no cache action.

## External references (links, not dependencies)

- DW `learngerman.dw.com` — Nicos Weg lesson pages, used as the series reference for A1.
- Goethe `goethe.de` — A1 Wortliste and Übungssatz PDFs.
- Hueber `shop.hueber.de` — Menschen / Grammatik aktiv book references.

If any of these disappear, the app still works; only the "open the source" links break.

## Asset production (outside the repository)

Audio and video were produced with text-to-speech and a video pipeline outside this repository; the outputs are committed as `.mp3`/`.mp4` and shipped through the deploy zips. Nothing in the repository can regenerate them, which is why `CONSTRAINTS.md` §3 forbids renaming or deleting audio.

## Adding a dependency

Not allowed at runtime. If a feature truly needs one, the answer is to write the small piece of code by hand — the app has no build step to bundle anything, and the offline promise fails the moment a third-party URL is required.
