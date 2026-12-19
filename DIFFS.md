# DIFFS

Audit trail of changes that reached the live site. `git log` is the full record; this file indexes the ones that changed behaviour, so a future agent can find the precedent without reading 174 commits.

## How changes land

- Direct commits to `main` (most of them, by the agent working under the owner's GitHub identity).
- Pull requests for larger or riskier changes: #12–#37, merged by the owner or by the agent.
- Every push to `main` publishes through `.github/workflows/deploy.yml`. There is no staging environment.

## Convention going forward

One commit per change, message says the file or area and the reason. If `new.js` or `new.css` changes, the `sw.js` `CACHE` bump goes in the same commit. If a whole file is replaced, the previous copy is preserved first (see `ROLLBACK.md`).

## Index of changes that changed behaviour

| Date | Commit | What it did |
| --- | --- | --- |
| 19 Dec 2026 | `0ed4f72` | Added the lesson 7 grammar video |
| 19 Dec 2026 | `d85bafa` | Added `exam-v1.zip`: timed A1 mock exam plus readiness panel |
| 19 Dec 2026 | `95fdc51` | Fixed audio unpack order in the Pages workflow |
| 19 Dec 2026 | `e799ddd` | Applied the Fusha content overlay in the workflow |
| 19 Dec 2026 | `0d4cd24` | Reworked the Pages workflow for automatic asset publishing (#37) |
| 18 Dec 2026 | `ad641db` | `engine.js` + cache fix for lesson 1 (#28) |
| 18 Dec 2026 | `ef46090` | Guarded cache bumps; deployed engine and ga35 renderer |
| 18 Dec 2026 | `d0a4470` | Replaced `new.js` with the active-nav fix (previous copy preserved in `013347f`) |
| 18 Dec 2026 | `013347f` | Preserved the pre-nav `new.js` as a rollback point |
| 18 Dec 2026 | `786431a` | Final A2 word-audio batch (#15) |
| 18 Dec 2026 | `e6eb888` | B1 word-audio batch 7 plus deployment validation (#22) |
| 18 Dec 2026 | `8f87f5b` | Section navigation bar styles |
| 18 Dec 2026 | `2fc6646` | Published the Fusha section bar and chrome |
| 18 Dec 2026 | `2ac0ea5` | Added the lesson 7 grammar video |

## Noise in the history

- `055f8e3` and `3026a5f` (19 Dec): "Update fmt.Println message from 'Hello' to 'Goodbye'" / "Update print statement…". Stray edits with no effect on this site. Ignore them when reading history; they are not a feature.
- A series of "Bump service worker cache after content batch N" commits exist because the cache bump and the content change were committed separately. They are legitimate but they inflate the count.

## How to read the history

```bash
git log --oneline -30                 # recent changes
git log --format='%h %ad %s' --date=short -- path/to/file.js   # history of one file
git show <sha> --stat                 # what a commit touched
```
