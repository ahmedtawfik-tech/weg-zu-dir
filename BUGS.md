# BUGS

Running ledger. Newest first. Each row: what the learner saw, what actually caused it, what fixed it, and whether it can come back.

| Date | Symptom | Cause | Fix | Regression risk |
| --- | --- | --- | --- | --- |
| 19 Dec 2026 | Word audio silent on some words on the live site | Roughly 15% of word-audio files referenced by name were not in the published audio set | Audio batches added to the deploy; coverage still being measured | High — every new word needs its file, and nothing fails loudly when it is missing |
| 18 Dec 2026 | Comprehension questions did not match the dialogue on screen | Questions written against a different dialogue variant than the one rendered | Questions rewritten to the rendered dialogue | Medium — content edited in two places drifts |
| 18 Dec 2026 | A lesson opened as one enormous block (~60 screens) with grammar cards in the wrong section | Grammar cards injected into the shared lesson renderer instead of their own section | Lesson engine rebuilt: one section per screen, order in `STEPS` | Medium — any code that appends cards to a section can repeat it |
| 18 Dec 2026 | Phone kept showing the old app after a successful deploy | `new.js` changed but the service-worker `CACHE` name did not, so the old script stayed cached against the new HTML | Cache-bump gate added to `deploy.yml`: the build fails when the two disagree | Low while the gate is in place; do not bypass it |
| 18 Dec 2026 | Deploy failed repeatedly during the day | Zip names and unzip order changed between commits; a stale file and an over-strict check were both in the path | Unzip steps corrected, checks tightened to `test -f` on real files | Medium — the assembly step is order-sensitive |
| 14 Dec 2026 | Practice quizzed words the learner had never been taught, drawn from all 2,417 words | Session pool was the whole word list, with no teach step and no lesson gate | Sessions draw only from unlocked lessons; a teach card precedes any new word | Low |
| 14 Dec 2026 | "You are now at lesson 40" (then 49) when the learner was at lesson 2 | Placement banner computed from progress records that did not match the new lesson order | Manual lesson picker added («مش مكاني، خليني أختار») | Low |
| 13 Dec 2026 | Grammar exercise explanations never appeared | Explanation field rendered into a node that was never inserted | Explanation rendered with the solution («حل و شرح») | Low |
| 13 Dec 2026 | 66 words sat in lessons whose topic they did not belong to | Words imported by level, not by lesson topic | Words removed or moved across 32 lessons | Medium — bulk word imports can repeat it |

## Standing traps (not bugs, but they cause bugs)

- **Silent audio failure.** A missing `.mp3` is a silent button. Nothing logs, nothing shows an error.
- **Silent storage failure.** `save()` swallows quota errors. Progress can look saved and be gone.
- **Overlay precedence.** A root file overrides a zip; a zip can overwrite an earlier zip. Two people editing "the same" file in different places is the usual cause of "my fix did not ship".
- **History noise.** Commit `Update fmt.Println message from 'Hello' to 'Goodbye'` (two occurrences, 18 Dec) is a stray change with no effect on this site. Do not use commit count as a measure of work.
