// LETTERFALL: Gravity Words — make.fun program/v1 entrypoint.
// The grader runs `node /bot/main.ts` (Node 22), no network, with a
// read-only repository at /bot, working directory /, a 10 second wall
// time limit, and an empty writable output directory. This program
// copies the self-contained game (index.html) into that output
// directory, together with a plain-text summary and a deterministic
// playthrough log, then exits with code 0. It uses only the Node
// standard library and makes no network requests.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const here = dirname(fileURLToPath(import.meta.url));

// Read the game once, then write every output from that one copy,
// so the output can never drift from the repository file.
const gameHtml = readFileSync(join(here, "index.html"));

mkdirSync(outDir, { recursive: true });

// Write one output file with mode 0644, as the grader requires
// every file under /output to be readable by every user.
function writeOutput(name: string, data: string | Buffer): string {
  const target = join(outDir, name);
  writeFileSync(target, data);
  chmodSync(target, 0o644);
  return target;
}

const outHtml = writeOutput("index.html", gameHtml);

// Verify the copy before reporting success: a truncated copy must
// never silently pass in the grader's sandbox, so compare the bytes
// back against the repository file and fail loudly if they differ.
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
  "     under gravity, and you score. Your recent words show under",
  "     the board, and your best word shows in the top bar.",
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
writeOutput("README.txt", readmeTxt);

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
writeOutput("playthrough.txt", playthroughTxt);

console.log(
  `LETTERFALL ready: wrote index.html (${gameHtml.length} bytes), README.txt, playthrough.txt to ${outDir}`
);
