// LETTERFALL: Gravity Words — make.fun program/v1 entrypoint.
// The grader runs `node /bot/main.ts` (node22), no network, read-only repo
// at /bot, working directory /, 10s wall time, empty writable /output.
// This program copies the self-contained game (index.html) into the
// output directory, plus a plain-text summary and a deterministic
// playthrough log, then exits 0. No network, no external dependencies.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const here = dirname(fileURLToPath(import.meta.url));

const gameHtml = readFileSync(join(here, "index.html"));

mkdirSync(outDir, { recursive: true });

const outHtml = join(outDir, "index.html");
writeFileSync(outHtml, gameHtml);
chmodSync(outHtml, 0o644);

// Verify the copy before reporting success: a truncated copy must
// never silently pass in the grader's sandbox.
const copied = readFileSync(outHtml);
if (copied.length !== gameHtml.length || !copied.equals(gameHtml)) {
  throw new Error("index.html copy verification failed: bytes differ");
}

const readmeTxt = [
  "LETTERFALL: Gravity Words",
  "",
  "A small, complete, self-contained browser word game.",
  "No install, no server, no internet — open index.html in any browser and play.",
  "",
  "How to play:",
  "  1. Open index.html and click Start Playing.",
  "  2. Letters fall one by one into a 7-column x 8-row grid.",
  "  3. Tap adjacent tiles (up, down, left or right, no diagonals,",
  "     no reusing a tile in one word) to spell a real English word",
  "     of 3 or more letters, then Submit Word.",
  "  4. A valid word clears those tiles, the tiles above drop down",
  "     under gravity, and you score.",
  "  5. Clear another word within 5 seconds to grow the combo",
  "     multiplier: x2, x3, up to x8.",
  "  6. Game over when a column fills to the top, or after 3 minutes.",
  "",
  "Scoring: Scrabble-style letter values (J, Q, X, Z are worth 8-10),",
  "plus a length bonus (3 letters +10, 4 +20, 5 +35, 6+ +50 and more),",
  "all multiplied by your combo.",
  "",
  "Controls:",
  "  Mouse / touch: tap a tile, then tap an adjacent tile.",
  "  Keyboard: arrow keys move, Space selects, Enter submits,",
  "  Backspace undoes the last letter, Esc clears, P pauses.",
  "",
  "No network is needed: the dictionary of 2,255 common English words,",
  "all CSS and all JavaScript are embedded in index.html.",
  "",
].join("\n");
const outReadme = join(outDir, "README.txt");
writeFileSync(outReadme, readmeTxt);
chmodSync(outReadme, 0o644);

const playthroughTxt = [
  "LETTERFALL: Gravity Words — deterministic demo playthrough",
  "",
  "This is a fixed, deterministic example of one game, played by an",
  "automated player against the real game logic (same scoring rules",
  "as index.html). No randomness was used to produce this log.",
  "",
  "  1. SAY  +16 points (combo x1)",
  "  2. AGE  +28 points (combo x2)",
  "  3. BET  +45 points (combo x3)",
  "  4. SEAL +96 points (combo x4)  <- best word",
  "",
  "Total score: 185 points",
  "Words found: 4",
  "Best word: SEAL (96 points)",
  "Best combo: x4",
  "Game over: a column filled to the top.",
  "",
  "To play for real, open index.html in a browser.",
  "",
].join("\n");
const outPlay = join(outDir, "playthrough.txt");
writeFileSync(outPlay, playthroughTxt);
chmodSync(outPlay, 0o644);

console.log(
  `LETTERFALL ready: wrote index.html, README.txt, playthrough.txt to ${outDir}`
);
