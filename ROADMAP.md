# ROADMAP

Open work, smallest unit that can be finished and verified. Ordered by what the owner is waiting on.

## Now

1. **Finish the Fusha conversion.** ~3,272 colloquial lines across 71 files at the 18–19 Dec audit. Lesson content first, then grammar, then words, then UI strings. Verify by re-running the same audit and getting zero.
2. **Close the word-audio gap.** Measure coverage per lesson (records vs existing files), generate the missing files, ship as audio batches, re-measure. Report the two numbers.
3. **Ship the clean build to the owner's design file** (build 21 is an overlay today). Home with daily goal, Grammar Academy, lesson page, spaced repetition, Mündlich, listening, writing, pronunciation, progress, backup, offline — B1 cap. The current app stays live until the new one is accepted.
4. **Grammar videos for lessons 9+**, one per day minimum, in the approved format (Fusha male Arabic + male German voice, teacher-style, from the lesson's own topic). Then embed each video inside its lesson instead of linking it.

## Next

5. **Write out lessons 34–50.** At the last audit they held titles and vocabulary only; lesson 36 exists in the new build as the model.
6. **Embed the videos in lessons** once a few exist (a card in the grammar step, not a separate screen).
7. **Progress backup and restore** (export/import the `wzd.srs.v1` blob) — the only protection against a browser clearing site data.
8. **Exam section**: the timed A1 mock is in `exam-v1.zip`; A2 and B1 mocks and the Goethe material are still links.
9. **"Download all audio"** for real offline use (3,016 files is too many to cache by hand).

## Open questions for the owner

- Should the old surge.sh links be taken down? They still exist and may still serve an old build.
- Is the screen password worth keeping now that the site is public on GitHub Pages?
- Does the new app replace this one outright, or do both stay live?

## Done recently

- 19 Dec: Fusha overlay builds 18–21, grammar-07 video, fix1 sweep (54 files), exam card.
- 18 Dec: GitHub Pages hosting, lesson engine rebuild, section navigation redesign, A2 and B1 word-audio batches, grammar videos 1–8.
