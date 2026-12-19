# FLOW

How data moves through the app. No server is involved at any point.

## 1. Boot

```
index.html
  → content modules (each sets a window global)
  → engine.js        (defines WZD_SRS, ENGINE; runs WZD_SRS.migrate())
  → gate.js          (hash in localStorage? → inject new.js : render password screen)
  → new.js           (reads the globals, renders the home screen into #view)
  → sw.js registered (precaches the shell on first load)
```

If any content module throws, `new.js` never runs and the page stays blank: there is no error boundary and no fallback screen.

## 2. A study day

```
home  → openDay(n)            plan state in plan.v1 / plan.v2
      → openLesson(n)         the seven STEPS for that lesson
      → step screens          rev → g → w → br → nicos → spk → wri
      → stepDone(n, key)      tick stored per lesson and per step
```

Every step screen renders into `#view` from globals: `WORDS`/`L3` (word records), `LESSON_INFO` (level and Arabic topic per lesson), `WORD_LESSON` (which lesson a word belongs to), `SERIES` (the in-app series), plus the section modules.

## 3. Practice and scheduling

```
user answers
  → engine.js grade(id, correct, meta)
  → SM-2 update in memory
  → localStorage['wzd.srs.v1'] written whole
  → dueList(now) decides what is due next
```

The store is written as one JSON blob on every answer. A quota error is swallowed (`try/catch` in `save()`), so a full browser storage quota fails silently — the learner sees progress that will not survive a reload.

## 4. Audio

```
word rendered → say(w) → audio/<w.f || 'w'+w.i>.mp3
                         ↘ on failure: speechSynthesis (device voice), if available
```

Files are not preloaded. The service worker caches each `.mp3` the first time it is requested, so the second play is offline. `audio/ui/*.mp3` are the feedback sounds; `audio/ls-*.mp3` and `audio/snd-*.mp3` come from the two text-only lists and the pronunciation table.

## 5. Offline

```
request → sw.js fetch handler
  index.html / new.js / new.css → network-first, cache fallback (504 when both fail)
  everything else              → cache-first, network fill, cache the 200
  .mp4/.webm/.m4v              → never cached on the fly
```

Old caches are deleted on activate, but cached `.mp3` and `.pdf` entries and the three revalidated shell files are copied into the new cache first, so a version bump does not throw away 3,000 audio files.

## 6. Update

```
git push to main
  → Actions: overlay unzip → cache-bump gate → assemble public/ → deploy Pages
  → learner's phone: next launch fetches index.html + new.js + new.css from network
  → new sw.js installs, precaches the new shell, activates, drops the old cache
```

If `new.js` changed and `CACHE` did not, the gate fails the build: the phone would otherwise keep the old script against the new HTML.

## 7. Access

```
first visit → gate.js renders password screen
            → sha256(input) compared to the constant in the file
            → match: localStorage['wzd.pw'] = hash, reload, boot
            → mismatch: «غلط»
```

The hash is in the source. This is a screen against casual browsing, not access control.

## 8. Publish flow (what actually changes the live site)

Repository root files are authoritative; zip overlays fill the rest. In order: `site.part-00..02` → listed module copies → all root `*.js`/`*.css`/`*.html` → audio batches → overlay zips. A file that lives only in an overlay is live but not visible in the tree.
