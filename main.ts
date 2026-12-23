/**
 * Neon Kart Racer — TypeScript entry point (main.ts)
 *
 * make.fun bounty: "Make the best kart racer game"
 * Title to submit: Neon Kart Racer
 *
 * ── Why this file exists, and how the two entry requirements are both met ──
 * The bounty detail page says a submission must be playable from a root
 * `index.html` that opens and is immediately playable in a browser.
 * The submit form additionally requires a `main.ts` at the repository root.
 *
 * This repository satisfies both, without duplicating or forking the game:
 *   - `index.html` (root) is the playable game. It is a single self-contained
 *     file (HTML + CSS + inline JavaScript, zero dependencies, no CDN, no
 *     external images/fonts). Double-click it and it plays.
 *   - `main.ts` (this file, root) is the TypeScript entry point. It holds the
 *     typed race configuration that mirrors the constants in `index.html`,
 *     the shared types, and a `boot()` function. When its compiled output is
 *     loaded in a browser, `boot()` hands control to the playable entry:
 *     if the current document already IS the game page (it has
 *     <canvas id="game">) it does nothing — the game in `index.html` is
 *     already running; otherwise it navigates to `./index.html`.
 *
 * The game logic itself was NOT moved out of `index.html` into this file.
 * Splitting ~650 lines of inline game code into a second copy would create
 * two sources of truth and risk breaking the game that was already verified
 * by headless simulation. This file is the entry / bootstrapper, `index.html`
 * is the game. See README.md ("Entry points") for the full explanation.
 *
 * Build / type-check (no dependencies, TypeScript only):
 *   npx tsc            # uses tsconfig.json, emits dist/main.js
 *   node main.ts       # Node >= 22: type-stripping runs this file directly;
 *                      # in Node there is no window/document, so boot() is
 *                      # a no-op and the module just exports the config.
 */

export const GAME_TITLE: string = "Neon Kart Racer";
export const GAME_TITLE_ZH: string = "霓虹卡丁";
export const BOUNTY: string = "Make the best kart racer game";
export const PLAY_ENTRY: string = "./index.html";

/** Race rules — these values mirror the constants in index.html. */
export const TOTAL_LAPS: number = 3;
export const RACER_COUNT: number = 8; // player + 7 AI racers
export const TRACK_SEGMENTS: number = 1170;
export const DRAW_DISTANCE_SEGMENTS: number = 140;
export const SEGMENT_LENGTH: number = 200;
export const MAX_SPEED: number = SEGMENT_LENGTH * 62;

export interface Racer {
  name: string;
  color: string;
  isPlayer: boolean;
}

export interface RaceConfig {
  title: string;
  totalLaps: number;
  racerCount: number;
  trackSegments: number;
  segmentLength: number;
  maxSpeed: number;
  playEntry: string;
}

export const RACE_CONFIG: RaceConfig = {
  title: GAME_TITLE,
  totalLaps: TOTAL_LAPS,
  racerCount: RACER_COUNT,
  trackSegments: TRACK_SEGMENTS,
  segmentLength: SEGMENT_LENGTH,
  maxSpeed: MAX_SPEED,
  playEntry: PLAY_ENTRY,
};

/** The 8 racers on the grid (player + 7 AI), as in index.html. */
export const RACERS: Racer[] = [
  { name: "You", color: "#ff2e88", isPlayer: true },
  { name: "Nova", color: "#7df9ff", isPlayer: false },
  { name: "Blaze", color: "#ffb300", isPlayer: false },
  { name: "Violet", color: "#b388ff", isPlayer: false },
  { name: "Jade", color: "#69f0ae", isPlayer: false },
  { name: "Ember", color: "#ff7043", isPlayer: false },
  { name: "Sky", color: "#40c4ff", isPlayer: false },
  { name: "Luna", color: "#f48fb1", isPlayer: false },
];

export type BootResult = "already-running" | "redirecting-to-index" | "no-browser";

/**
 * True when the current document is already the playable game page.
 * `index.html` contains <canvas id="game"> and boots itself on load.
 */
export function isGamePage(doc: Document): boolean {
  return doc.getElementById("game") !== null;
}

/**
 * Hand control to the playable entry point.
 * - In a browser on the game page itself: no-op, the game is already running.
 * - In a browser anywhere else: navigate to ./index.html.
 * - Outside a browser (Node, tests): no-op, returns "no-browser".
 */
export function boot(): BootResult {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return "no-browser";
  }
  if (isGamePage(document)) {
    return "already-running";
  }
  window.location.assign(PLAY_ENTRY);
  return "redirecting-to-index";
}

// Auto-boot when loaded as the entry point in a browser.
// In Node / non-browser runtimes this is a harmless no-op (see boot()).
if (typeof window !== "undefined" && typeof document !== "undefined") {
  boot();
}
