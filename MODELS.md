# MODELS

Which model built which part.

## What is actually recorded

**Nothing per commit.** This repository stores no model attribution: every commit is authored as `ahmedtawfik-tech <ahmed.tawfik190721@gmail.com>`, the owner's GitHub identity, whichever agent wrote the change. There is no `Generated-by` trailer, no session log, no branch per model.

So the honest answer to "which model built which subsystem" is: **not recorded, and not recoverable from this repository**. Do not guess it from commit messages.

## What is known from the history

| Subsystem | How it came to exist | Attribution |
| --- | --- | --- |
| Lesson engine, screens, navigation (`new.js`, `new.css`, `engine.js`) | Written and rewritten across 12–19 Dec by an Instinct agent, with the owner reviewing the result and rejecting two layouts | Agent-built, owner-directed; model not recorded |
| Curriculum map (`lesson-order.js`, `lesson-info.js`, lesson modules) | Merged from Nicos Weg, Menschen, Spektrum, Netzwerk neu, Grammatik aktiv at the owner's instruction; the text is written, not copied | Agent-written content, owner-approved map |
| Vocabulary (`data.js`, `vokab.js`, `newwords*.js`, `a2.js`, `b1.js`) | Generated and audited by agents; 66 off-topic words removed on 14 Dec | Agent-generated, audited |
| Grammar course (`grammar-deep*.js`, `ga35*.js`, `netzwerk-grammar.js`, `grammatik-aktiv-grammar.js`) | Built from the owner's grammar files, in «حل و شرح» style | Agent-built |
| Audio (3,016 `.mp3`) | Text-to-speech pipeline outside this repository | Machine-generated; the voice is a single chosen German voice, the exact engine is not recorded here |
| Grammar videos (`grammar-01.mp4`, lesson 2 sources) | Narrated slides produced outside this repository in the format the owner approved (Fusha male Arabic + male German voice) | Machine-generated; pipeline not recorded here |
| Deploy workflow, cache-bump gate | Written after a real stale-build incident | Agent-built |
| Design decisions (article colours, one section per screen, Fusha, B1 cap) | The owner's, from his own instructions and a design file he sent | Human decisions |

## Why this matters

When a change misbehaves, knowing which model wrote it would tell you whether to expect a systematic habit (over-long files, invented APIs) or a one-off mistake. That information is gone for anything before 19 Dec 2026.

## Going forward

Add one line to each commit that creates or rewrites a subsystem:

```
Generated-by: <agent or model identifier>
Reviewed-by: ahmedtawfik-tech
```

and append a row to the table above when a subsystem is created or substantially rewritten. If a future agent cannot fill the row honestly, write "not recorded" — that is a true answer and a useful one.
