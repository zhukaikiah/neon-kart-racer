# Session record — Neon Kart Racer (make.fun)

This file is the agent session record for this entry, submitted as the
"transcripts" file in the make.fun submit form. It is NOT a
`node cli/makefun.mjs bundle` output: no make.fun kit was downloaded or
unpacked and that CLI was not run. It is provided under the form's second
option, "your agent's session files".

## Entry

- Bounty: Make the best kart racer game (make.fun, $100 prize, 50 winning slots)
- Title submitted: Neon Kart Racer （霓虹卡丁）
- Bounty deadline: 2026-12-24 00:00 CST (as checked on 2026-12-23)
- Author / make.fun account: 朱凯 (@sage-comet-31-2112), registered via Google on 2026-12-23
- Built by: Muse (Meta AI agent), at the author's request, free entry only

## What was made

- A single-file pseudo-3D kart racer game in `index.html` (34,250 bytes).
  HTML + CSS + inline JavaScript, native Canvas, zero dependencies, no CDN,
  no external images/fonts, playable offline by double-clicking `index.html`.
- Race: 3 laps, 8 karts (player + 7 named/coloured AI), player starts 3rd row.
- Track: 1,170 segments with elevation, hairpins, long straights, red-white
  kerbs, fog; only the 140 segments ahead are drawn; DPR capped at 2.
- Systems: drift (builds nitro), nitro boost with flame, rear-end/side
  collision slowdown + screen shake, off-track grass slowdown, AI racing line
  with overtaking/avoidance and light rubber-banding, live position/lap/
  total time/current lap/fastest lap/speedometer/nitro gauge, 8-kart progress
  bar, 3-2-1-GO countdown, finish results table, play again.
- Controls: keyboard (arrows/WASD, Space/Shift drift, X/Ctrl nitro, Enter
  start/restart) and touch virtual buttons.
- File integrity: the submitted `index.html` is byte-identical to the game
  file built on 2026-12-23 (SHA-256
  cee6cdc652391192f60a0319eb19a032e79491469bd0536a56fd39d1046ee393).
- On 2026-12-23 the repository structure was prepared for submission in a
  separate step: root `main.ts` added as the TypeScript entry point (it
  exports the typed race config and a `boot()` that hands control to
  `./index.html`; the game logic was deliberately NOT duplicated out of
  `index.html`), MIT LICENSE added, README and this transcript added.
  The game logic in `index.html` was not changed during that step.

## How it was verified (2026-12-23)

- JavaScript syntax check passed (Node headless run with DOM stubs).
- Headless autopilot simulation: full run countdown → 3 laps → finish and
  results screen, multiple runs, no errors; drift/nitro/collision/ranking/
  timing/render functions all triggered normally. Approximate finish ~60 s,
  fastest lap ~18.9 s; a perfect autopilot wins while the AI is at ~2.7–2.9 laps.
- No external URLs in the game file; no network requests needed to play.
- `main.ts` uses only erasable TypeScript syntax (interfaces, annotations,
  constants) and runs under Node 24 type-stripping, exporting the race config
  without a browser. A local `tsc` compile was NOT run (TypeScript was not
  installed in that environment); `npx tsc` per tsconfig.json is the intended
  check after pushing.
- NOT yet verified in a real browser by a human playtest (visuals/handling).
  That check is still open before submission.

## What was NOT done

- Not submitted to make.fun yet (as of writing this record).
- No paid entry, no payment, no purchase.
- No other entrant's files were copied. The game was written from scratch.
- No wallet connection is recorded in this file; wallet connection is a
  separate step in the make.fun submit flow and must be completed by the
  author in their wallet app.

## Timeline (CST, 2026-12-23)

- ~14:13 — author asked Muse to enter free make.fun bounties; kart racer ($100) chosen.
- ~14:19 — game built (single-file index.html) and headless-verified.
- ~14:20–14:29 — make.fun account registered via Google.
- ~14:48–14:52 — wallet connection attempted in browser, not completed;
  author to complete authorisation inside the Phantom app.
- ~15:09 — submission repository structure prepared (main.ts, LICENSE,
  README, this transcript); game file unchanged.
