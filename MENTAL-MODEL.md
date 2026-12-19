# MENTAL-MODEL

The app in plain English, so anyone can hold the whole thing in their head.

## What it is

One web page that teaches German from zero to B1 to one person, in Arabic, on a phone, with no internet after the first load. Everything it knows is in the page's own files; everything it remembers is in the browser.

## What a day looks like

The learner opens the app, enters the password once, and lands on a home screen with one decision: today's lesson. A day is seven short screens in a fixed order:

1. **Review** the previous lesson's words (20 min)
2. **Grammar** — the rule, a table, examples, exercises with the answer and the reason (45)
3. **New words** — article, plural, example, audio on every one (40)
4. **Break** (30)
5. **Nicos Weg** — the DW episode for the lesson, with its own audio (55)
6. **Speaking** out loud (30)
7. **Writing** (20)

Each screen has an "I finished this" tick. The ticks and the words are the only state.

## Where state lives

In the phone's browser storage, under six keys. Not on a server, not in an account, not in this repository. Consequences:

- Clearing site data on the phone erases months of study.
- A second device starts from zero.
- A bug in a migration is unrecoverable.

That is why `CONSTRAINTS.md` treats the storage shape as untouchable without a migration.

## How the app remembers words

Every word has a record: how many times seen, right, wrong, when it is next due, and an ease factor. A right answer on the first try pushes the next review out (1 day, 3 days, then growing); a wrong answer brings it back in 10 minutes. That is SM-2, implemented in `engine.js` in about 40 lines.

## What happens offline

The first load installs a service worker that copies the app's shell — every script, style, font, icon — into a cache on the phone. After that, opening the app reads from the cache, not the network. Audio is cached the first time each file is played, so the words played yesterday work on the train and the ones never played do not.

## What happens on an update

The agent pushes to `main`; GitHub Actions rebuilds the site and publishes it. The phone only notices on the next launch: `index.html`, `new.js` and `new.css` are fetched fresh, and the new service worker replaces the old cache. Everything else stays cached. If the agent forgets to change the cache name, the phone keeps the old script — which is the one failure the CI now refuses to let through.

## What the password is

A screen, not a lock. The app hashes what you type and compares it to a hash written in `gate.js`. It stops a link being casually browsed. It does not stop anyone who reads the source.

## What breaks quietly

Four things fail without an error, and they are the four things to check first:

1. **Missing audio** — the button is silent, no message.
2. **Full storage** — progress looks saved, then is gone after a reload.
3. **A file that only exists inside a zip** — it is live, but you cannot see it in the repository, so a "fix" to the wrong copy ships nothing.
4. **A stale cache on the phone** — the site is new, the phone is old.

## What this app is not

Not a backend, not a multi-user product, not a replacement for a teacher. It is one learner's course, built to run on a mid-range Android phone in Egypt, offline, for free, from a public GitHub Pages link.
