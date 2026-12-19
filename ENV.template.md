# ENV.template

There are **no environment variables at runtime**. The app is static; nothing is injected at build time; nothing reads `process.env`.

This file exists so nobody adds one by accident.

## Runtime (the browser)

Nothing. No API key, no endpoint, no analytics ID. If a feature seems to need one, it cannot ship here: see `CONSTRAINTS.md` §5.

The screen password is **not** an environment variable. It is a SHA-256 constant in `gate.js`:

```
const HASH='d71275ab…c888bb';   // sha256 of the password the owner set
```

Anyone with the repository can compute the password. That is known and accepted (`DECISIONS.md`, 18 Dec). Do not move it into a secret and call the site protected.

## CI (GitHub Actions)

| Name | Provided by | Used for |
| --- | --- | --- |
| `GITHUB_TOKEN` | Actions, automatic | checkout, Pages artifact upload |
| Pages OIDC (`id-token`) | Actions, automatic | deploy permission |
| `github.repository`, `github.sha`, `github.event.before` | Actions, automatic | the cache-bump gate compares `before` and `GITHUB_SHA` |

No repository secret is configured for this workflow, and none should be needed.

## Local development

```bash
# no install step
python3 -m http.server 8080        # serve the repository root
# then open http://localhost:8080/index.html
```

Notes:
- `audio/` files are not all in the root: some live inside `site.part-*.zip` and the audio zips. Locally you will see missing audio unless you unzip those into the root.
- The screen password is required; ask the owner for it rather than editing `gate.js`.
- Service workers do not run from `file://`; use the local server.

## If you are tempted to add a secret

1. Do not put it in the repository, a data module, or `gate.js`.
2. This app has no server to hold it, so a secret here is a public secret. Say so instead of shipping it.
