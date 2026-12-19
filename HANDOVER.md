# HANDOVER

Living context. Replace the sections each time you stop working; do not append a diary.

**Updated:** 19 December 2026, ~19:00 Cairo. **Last commit on `main`:** `0871666` (Update zip files in deploy workflow). **Live:** https://ahmedtawfik-tech.github.io/weg-zu-dir/

## Where the app stands

- A static A1–B1 German course for one learner, in Arabic, offline-first, installable from Chrome. 50 lessons (A1 1–20, A2 21–36, B1 37–50), 3,016 audio files across the audio zips, one grammar video published (lesson 1) and lesson 2 sources in the repository.
- The lesson engine renders one section per screen in the owner's order: review, grammar, words, break, Nicos Weg, speaking, writing.
- Content is mid-conversion to Fusha Arabic. A dialect pass is running; the audit on the night of 18–19 Dec counted ~3,272 colloquial lines in 71 files still to convert.
- A second, clean build to the owner's design file is in progress (build 21 shipped as an overlay). The current app keeps receiving fixes while it is built. Scope capped at B1.

## What the owner is waiting on

- Everything Fusha and the new app ready by the morning of 19 Dec; his words: «مش عايز حاجه تتأخر».
- Word audio coverage: the agent's own check found roughly 15% of word-audio files missing on the live site, being filled.
- Grammar videos for lessons 9 and up, one per day at minimum, and the videos embedded inside the lessons rather than only linked.

## Known gaps (do not present these as done)

- Lessons 34–50 were titles plus vocabulary at the last audit; only lesson 36 was written out in the new build.
- The exam section exists as `exam-v1.zip` (timed A1 mock exam plus a readiness panel); the B1 mock exams and the official Goethe material are linked, not hosted.
- No backup or export of progress yet; progress is one `localStorage` blob on one phone.
- The screen password is a client-side hash, and the site is public with DW audio and Goethe PDFs in it. That trade-off is recorded in `DECISIONS.md`, not solved.

## Where to look first

| Question | File |
| --- | --- |
| What must not break | `CONSTRAINTS.md` |
| How the pieces fit | `ARCHITECTURE.md` |
| Why it is like this | `DECISIONS.md` |
| What went wrong before | `BUGS.md` |
| What is next | `ROADMAP.md` |
| How to ship and verify | `AGENTS.md`, `CHECKLIST.md` |

## Handoff rules

- Update this file before you stop, with what changed and what is still open.
- If you are blocked, say on what and on whom, in one line, here and in `ROADMAP.md`.
- A deploy that is not verified on the live page is not finished; say so instead of implying it shipped.
