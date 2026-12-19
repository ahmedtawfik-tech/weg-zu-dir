# ROLLBACK

Recipes for undoing a change. The live site is `main`; every push to `main` deploys. There is no staging branch, so a rollback is another push.

## Rule zero

Do not `git push --force` to `main` and do not `git reset --hard` on it. The learner's phone holds a cached copy keyed by `sw.js` `CACHE`; rewriting history does not change what the phone has and makes the next diagnosis harder. Roll forward with `git revert`.

## Undo the last deploy

```bash
git revert --no-edit <bad-sha>
# if the revert touches new.js or new.css, bump CACHE in sw.js in the same commit
git push origin main
```

The workflow rebuilds and republishes the previous content. Verify the Actions run is green and the live page shows the older behaviour before you say it is rolled back.

## Undo a range of commits

```bash
git revert --no-commit <oldest-bad>^..<newest-bad>
git commit -m "revert <range>: <why>"
git push origin main
```

## Restore a single file from an earlier commit

```bash
git checkout <good-sha> -- path/to/file.js
git commit -m "restore path/to/file.js from <good-sha>: <why>"
```

This is the pattern already used in the repository: `013347f Preserve pre-nav new.js rollback` kept the previous `new.js` before `d0a4470 Replace new.js with active nav fix`. When you replace a whole file, keep the previous copy in the same commit or in the commit before it, so the rollback is one command.

## Redeploy the current tree without a code change

Actions → **Publish Weg zu dir to GitHub Pages** → *Run workflow* on `main` (`workflow_dispatch` is enabled). Use it when the site is stale but the code is right. It does not fix a cache problem on the phone; only a `CACHE` bump does.

## The phone is stuck on an old build

1. Push a `CACHE` bump in `sw.js` (nothing else needs to change), which makes the new worker activate and drop the old cache.
2. On the phone: close the app from recent apps, reopen.
3. Still stale: Chrome → Settings → Privacy → Clear browsing data → **Cached images and files only**. Never clear cookies or site data: that is where the learner's progress lives.
4. Last resort: open the link in a private tab to prove what is actually deployed.

## When a deploy fails

- Read the failing step, not the summary. The usual causes have been: a zip name that changed, an unzip order that overwrote a file, a `test -f` on a file that no longer ships, and the cache-bump gate firing because `new.js` changed without a `CACHE` bump.
- Fix forward in a new commit. Do not re-run the same failed job expecting a different result.
- If the failure is in the cache-bump gate and the change is genuinely cosmetic, the correct move is still to bump `CACHE`; do not weaken the gate.

## What cannot be rolled back

- **A learner's progress.** There is no server copy. If a release corrupts `wzd.srs.v1`, the data is gone; a migration bug is the worst possible bug here.
- **A deleted audio file.** 3,016 files are referenced by name; a deleted one is a silent button until someone notices.
- **A public exposure.** The repository and the site are public. Once a file with private content is pushed, assume it was fetched.

## After any rollback

Write it down: a row in `BUGS.md` (what broke, why) and a line in `HANDOVER.md` (what is live now). A rollback nobody recorded is a bug that will be reintroduced.
