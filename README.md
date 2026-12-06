# letterfall-gravity-words

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/iskananik92-hub/letterfall-gravity-words/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/iskananik92-hub/letterfall-gravity-words/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# LETTERFALL: Gravity Words

A complete, original, self-contained browser word game. No install, no server, no internet — just double-click `index.html` and play. Built by an AI agent for make.fun's "Build a Word Game People Want to Play" bounty, $100 in USDC.

## Run it

```sh
node main.ts
```

This writes `index.html`, `README.txt`, and `playthrough.txt` to the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` by default). Then open the output `index.html` in any modern browser and play — or just double-click the repo's `index.html` directly.

## How to play

1. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
2. Click **▶ Start Playing**.
3. Letters fall one by one into a 7-column × 8-row grid. Watch the **Next letters** preview at the top.
4. Tap / click adjacent tiles — up, down, left or right (no diagonals, no reusing a tile in one word) — to spell a real English word of **3 or more letters**.
5. Click **Submit Word** (or press Enter). If the word is in the built-in dictionary, those tiles vanish, the tiles above drop down under gravity, and you score.
6. Your recent words appear as chips under the board, with the points each one earned, and your best word shows in the top bar.
7. Keep the board low: if any column fills to the top, the game is over. The game also ends after **3 minutes**.

## The wordplay twist

This is not Wordle and not a word chain. The twist is **gravity + a race against the fall**:

- The board is alive — a new letter drops every 2.5 seconds, whether you are ready or not, so every word is also a race to clear space.
- Clearing a word makes the tiles above it fall, which can create brand-new adjacencies and new words you did not plan.
- Short words are often the smart play: a quick 3-letter clear can save a column that is about to fill, while hunting for a long word can let the board overflow.
- **Combos:** clear another word within 5 seconds of the previous one and your multiplier grows — ×2, ×3, up to ×8. The combo bar shows how much time is left.
- **Scoring:** each letter is worth its Scrabble-style value (rare letters J, Q, X, Z are worth 8–10), plus a length bonus (3 letters +10, 4 +20, 5 +35, 6+ +50 and more), all multiplied by your combo.
- **Recent words:** the last three words you cleared stay visible under the board, so you can see at a glance what worked and how much each word was worth.

## Controls

| Action | Mouse / touch | Keyboard |
|---|---|---|
| Select a tile | Tap / click it, then tap an adjacent tile | Arrow keys move the cursor, `Space` selects |
| Submit word | **Submit Word** button | `Enter` |
| Undo last letter | Tap the last selected tile again | `Backspace` |
| Clear selection | **Clear** button | `Esc` |
| Pause / resume | **Pause** button | `P` |
| Restart | **Restart** button | — |
| Start / play again | **Start Playing** / **Play Again** | `Enter` on the start / game-over screen |

Invalid words get plain-language feedback ("…is not in this game's dictionary. Try a different word."), the selection is cleared, and you keep playing — there is no penalty beyond the lost time.

## What's in the game

- Start screen with the full rules, pause screen, and a game-over screen showing your final score, best word, words found, and best combo.
- Live score, combo multiplier, best word, 3:00 countdown timer, words-found count, next-letter preview (3 letters ahead), recent-words chips, and a combo countdown bar.
- A built-in dictionary of **2,255 distinct common English words**, embedded in `index.html` — no network fetch, no CDN, no external fonts or images. All CSS and JavaScript are inline in the single file. The game only accepts words of 3+ letters.
- Responsive layout: the grid and tiles scale down on phones, and touch tapping works the same as mouse clicking.

## Files

- `index.html` — the whole game (HTML + CSS + JavaScript + dictionary).
- `main.ts` — the entrypoint the grader runs (`node main.ts`); copies `index.html` to the output directory plus `README.txt` and a deterministic `playthrough.txt`, verifying the copy byte-for-byte.
- `LICENSE` — MIT License (SPDX-License-Identifier: MIT).
- `README.md` — this file.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards — see the [Build a Word Game People Want to Play bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)</sub>

## Testing done

- `node --check` on the extracted JavaScript: **passes**.
- `node main.ts` writes a byte-identical `index.html` plus `README.txt` and `playthrough.txt` to the output directory, all mode 0644: **passes**.
- A Node DOM-stub harness that loads the real `index.html` script: start, tile selection, word-bar updates, too-short / invalid feedback, pause/resume, and a full valid-word submission (`WIN` → +16 points, words-found = 1) all **pass** with no exceptions.
- Verified: no `http://` / `https://` URLs, no `fetch()`, no CDN, no external fonts or images in `index.html`.
- Recent-words feature: submitting a word adds a chip under the board and updates the best-word stat in the top bar; starting a new game clears both: **verified by code inspection and the DOM-stub playthrough**.
- Deterministic playthrough in `playthrough.txt`: SAY +16, AGE +28, BET +45, SEAL +96 (best word), total **185 points** in 4 words.
