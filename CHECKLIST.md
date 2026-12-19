# CHECKLIST

Hard checks before any change is called done. Each line is a command or an observation, not a feeling.

## Code

- [ ] `node --check` passes on every changed `.js` file:
      `for f in $(git diff --name-only HEAD~1 -- '*.js'); do node --check "$f" || echo "FAIL $f"; done`
- [ ] Every new global is defined before the module that reads it (position in `index.html`).
- [ ] No duplicate global name: `grep -n "window.<Name>" *.js` returns one definition.
- [ ] No `console.log` left in a screen the learner sees.
- [ ] No new external URL is fetched at runtime (`grep -n "fetch(" *.js` shows only same-origin).

## Service worker and deploy

- [ ] If `new.js` or `new.css` changed, `const CACHE='…'` in `sw.js` changed in the same commit.
- [ ] `deploy.yml` still `test -f` passes for the files it names.
- [ ] Any new `.js`/`.css`/`.html` at the root is picked up by the "copy every root file" loop (no extension outside `*.js *.css *.html`).
- [ ] Any file that exists only inside a zip is either unchanged or changed in the zip too, in the right unzip order.
- [ ] The Actions run for the push is green, and the deploy step actually published (not skipped).

## Content

- [ ] Every audio path you reference exists in the audio zips:
      `unzip -l *.zip | grep -c 'audio/<name>.mp3'` is at least 1.
- [ ] Word audio coverage measured, not assumed: count records with audio vs total, write both numbers down.
- [ ] New words belong to the lesson's topic (`WORD_LESSON` agrees with the lesson you put them in).
- [ ] Arabic is Fusha, and `dir=rtl` layout still reads right-to-left with mixed German text (test one card with a long German sentence).
- [ ] Nouns show article and plural; verbs show the full present, past and Perfekt tables (owner's spec).

## On the phone (the only test that counts)

- [ ] Open the live link, enter the password, close the app from recent apps, reopen: the new build is what loads.
- [ ] One full lesson day: every step opens, the ticks stick, the audio plays.
- [ ] Airplane mode: the same lesson still opens and audio still plays for a word played before.
- [ ] Progress survives a reload (and a cache clear of "cached images and files" only — never site data).
- [ ] Screenshot or screen recording of the changed screen, attached to the report.

## Before you report

- [ ] `HANDOVER.md` updated with what changed and what is open.
- [ ] `BUGS.md` has a row for anything you fixed.
- [ ] `ROADMAP.md` has a line for anything you did not finish.
- [ ] The report says what you verified and what you did not.
