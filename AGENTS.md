# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't unpack or pin `dsh`'s native platform packages by hand in the `Dockerfile`.** Since 0.2 `npm install -g` brings them; the build only asserts each one loads.
- **In `agent/web-proxy.js`, never rewrite `Host` (or `Origin`).** Pointing it at loopback also "works", and silently disables `dsh`'s `Host` fence. Keep the token redirect, the `Sec-Fetch-Site` rewrite (home-page visits only), the cookie `SameSite=Lax` rewrite and the `ownsHost` injection: without them sign-in loops from the dashboard and the Models page can't save. The launch token must never reach the logs or `/data`.
- **Keep `proxy.auth` set in `interfaces.ts` even with no password (`credentials: []`).** `proxy: undefined` looks equivalent but leaves the binding ungated.
- **`startos-providers.mjs` writes only into the user's `cordis.patch.yml`: no `--patch` overlay, no second `dsh-llm-pi-ai` entry** (the overlay locks the Models page, the second entry fails to load). Seed `session-log-deepseek` only when its row has no `enabled` key, or a user's opt-in is undone.
