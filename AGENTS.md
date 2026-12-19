# AGENTS

Instructions for any AI agent working in this repository. Read `CONSTRAINTS.md` and `ARCHITECTURE.md` first; they are shorter than the mistakes they prevent.

## Before you change anything

1. `grep` for the symbol you are about to touch. Globals are shared: `WORDS`, `L3`, `SERIES`, `LESSON_INFO`, `WORD_LESSON`, `WZD_SRS`, `ENGINE`, `UX`. A name you invent may already exist.
2. Open `index.html` and confirm the file you plan to edit is actually loaded, and in which position. A module that is not in `index.html` is dead code.
3. Check `.github/workflows/deploy.yml`. If the file you are editing exists only inside a `.zip` overlay, editing the root copy may not be enough, and editing the zip may be overwritten by a later unzip.
4. Read the relevant entry in `DECISIONS.md` before re-litigating a choice. The owner has already rejected some options once.

## Rules that are not negotiable

- No build step, no npm, no framework, no bundler (see `CONSTRAINTS.md` §1).
- Never change a `localStorage` key or shape without a migration (§2).
- Never rename or delete audio (§3).
- Bump `CACHE` in `sw.js` whenever `new.js` or `new.css` changes. CI enforces it; do it in the same commit.
- Learner-facing Arabic is Fusha (§7).
- Do not restructure `STEPS` or the lesson order without an explicit instruction (§8).

## How to add a word

1. Find the word's lesson: `WORD_LESSON` in `lesson-order.js`.
2. Add the record to the matching `newwords*.js` (or the lesson's data module): `{i, w, a, p?, de?, ar?}` — `i` unique, `a` article index (0 der, 1 die, 2 das), `p` plural, `de`/`ar` example sentences.
3. If the word needs audio, add `audio/<i>.mp3` or set `f` to the file name, and ship it in an audio zip through `deploy.yml`.
4. Check the word is on the lesson's topic. Off-topic words have been removed once already (66 of them, 14 Dec 2026).

## How to add a lesson

1. `lesson-info.js` — `{"n": {"lvl": "A1|A2|B1", "t": "<Arabic topic>"}}`.
2. `lesson-order.js` — the word-to-lesson map for the new lesson's vocabulary.
3. A `lessons*.js` module with the lesson body (situation, grammar, exercises, listening, reading, writing, speaking, series card), added to `index.html`.
4. Words and audio for it, as above.

## How to ship

```
git add <files>
git commit -m "<file or area>: <what changed and why>"
# if new.js or new.css changed, sw.js CACHE bumped in the same commit
git push origin main
```

Then watch the Actions run. A green run is not proof the app works; open the deployed page and click through the screen you changed.

## How to verify before you say it is done

Run the list in `CHECKLIST.md`. At minimum: `node --check` every changed `.js`, confirm every audio path you reference exists, and load the site on a phone-width viewport in RTL.

## How to record what you did

- A decision that changes behaviour: a new entry at the top of `DECISIONS.md`.
- A bug you found and fixed: a row in `BUGS.md`, with the symptom, the cause and the fix.
- Work that is not finished: a line in `ROADMAP.md` and an honest note in `HANDOVER.md`.
- Do not leave a fix undocumented because it "obviously works". The next agent cannot see your session.

## What not to do

- Do not invent content and present it as sourced from a coursebook. The lesson map follows Nicos Weg, Menschen, Spektrum, Netzwerk neu and Grammatik aktiv; the text is written here, the grammar reference points at the book.
- Do not claim a number you did not measure (audio coverage, lesson completeness). Count it with a command and write the command down.
- Do not describe the screen password as security.
