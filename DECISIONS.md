# DECISIONS

Why the app is built the way it is. Newest first. Each entry says what was decided, what was rejected, and who decided. When a decision is reversed, add a new entry and say which one it replaces — do not edit history.

---

## 19 Dec 2026 — Fusha, not Egyptian colloquial, in learner-facing Arabic

**Decided by Ahmed.** «عايز كله تفصيله فيه بالفصحي». Lessons, grammar, words and drills are explained in Modern Standard Arabic. A dialect pass converted the content; an audit on the night of 18–19 Dec found ~3,272 colloquial lines still in 71 files, and the sweep continues. Consequence: content is slower to write and reads more formal, which the owner prefers.

## 18 Dec 2026 — One section per screen, listening first

**Decided by Ahmed after rejecting the previous layout** («كل حاجه متلغبطه مفيش نظام»). A lesson is a sequence of single-purpose screens in a fixed order (review, grammar, words, break, Nicos Weg, speaking, writing), each with its own "I finished this" tick. Rejected: the earlier long scroll that mixed grammar cards into other sections and produced a ~60-screen block.

## 18 Dec 2026 — GitHub Pages on the owner's account instead of surge.sh

**Decided by Ahmed** («اعمل النقلة دي»). surge.sh deploys stalled on a login the agent did not hold, and the phone kept showing an older build. GitHub Pages deploys from this repository through Actions, with no third-party login in the loop. Cost: progress lives per origin, so the learner restarted on the new link. `artikel-ahmed.surge.sh` and `weg-zu-dir-7f2c.surge.sh` are superseded.

## 18 Dec 2026 — Plain JavaScript, no framework

**Decided by Instinct, accepted by the owner.** The owner sent lists of suggested stacks (Flutter/Expo with a server). Rejected: a build step, a server and an app-store install for an app that must work offline on a mid-range Android phone. Kept: one HTML file, plain scripts, a hand-written service worker.

## 18 Dec 2026 — The cache-bump gate in CI

**Decided by Instinct after a real incident.** A push changed `new.js` without changing the service-worker cache name; phones kept serving the old app and the owner saw no change. The workflow now fails when `new.js`/`new.css` change without a `CACHE` bump.

## 17–18 Dec 2026 — A second, clean app built to the owner's design file

**Decided by Ahmed.** «اعمل واحد تاني علي نضافة بالشكل دا و ضيف المحتوي اللي علي القديم و سيب القديم دلوقتي». The current app keeps receiving fixes; the clean build takes the same content into a layout the owner specified (home with daily goal, Grammar Academy, lesson page, spaced repetition, Mündlich, listening, writing, pronunciation, progress, backup, offline). Scope capped at B1 («لا خليه آخره b1»), so the B2 tab was dropped.

## 18 Dec 2026 — Fusha male Arabic + male German voice for grammar videos

**Decided by Ahmed** after rejecting a colloquial AI voice and after the agent tested 16 Arabic voices. Lesson 1 was rebuilt to the lesson's actual topic, teacher-style, from zero; later lessons follow the approved format without per-lesson approval («عايزك تخلص بقي بسرعه»).

## 16–18 Dec 2026 — Article colours as the visual grammar

**Decided by Ahmed, from a design file he sent** (`deutsch-app.html`): `der` blue, `die` pink, `das` green, applied to every noun everywhere in the app, not only in the vocabulary screen. Also from that file: one decision per home screen, an Egyptian-pronunciation table for ä ö ü ß ch sch, three buttons after each card.

## 14 Dec 2026 — Include the DW Nicos Weg A1 audio

**Decided by Ahmed** («لا حطه عادي») after the agent warned that DW owns the audio and a public link lets anyone download it. The app is behind a screen password, which is a screen, not protection. The exposure is recorded here rather than argued again.

## 14 Dec 2026 — Spaced repetition is SM-2

**Decided by Instinct.** A hand-written scheduler was replaced by a single versioned store implementing SM-2. Rejected at the time: pulling a scheduler library from npm, because the app has no package manager.

## 13–14 Dec 2026 — Curriculum merged from the coursebooks

**Decided by Ahmed, map approved by him.** Lesson order and topics merge Nicos Weg, Menschen, Spektrum, and later Netzwerk neu and Grammatik aktiv (A1 to B1). The 50-lesson map (A1 1–20, A2 21–36, B1 37–50) is `lesson-order.js` + `lesson-info.js`. Grammar rules carry a reference line to the book they follow; the content itself is written by the agent, not copied from the books.

## 12–13 Dec 2026 — The agent owns the product

**Decided by Ahmed.** «لديك كامل الحرية انك تعمل كل حاجه في التطبيق», «عايز التطبيق كأنه تطبيقك انت و تشوف النواقص و تحطها». The agent adds what is missing without asking per item and brings the owner only decisions. Scoped to this app.
