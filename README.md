# LETTERFALL: Gravity Words

A complete, original, self-contained browser word game. No install, no server, no internet — just double-click `index.html` and play.

## How to play

1. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
2. Click **▶ Start Playing**.
3. Letters fall one by one into a 7-column × 8-row grid. Watch the **Next letters** preview at the top.
4. Tap / click adjacent tiles — up, down, left or right (no diagonals, no reusing a tile in one word) — to spell a real English word of **3 or more letters**.
5. Click **Submit Word** (or press Enter). If the word is in the built-in dictionary, those tiles vanish, the tiles above drop down under gravity, and you score.
6. Keep the board low: if any column fills to the top, the game is over. The game also ends after **3 minutes**.

## The wordplay twist

This is not Wordle and not a word chain. The twist is **gravity + a race against the fall**:

- The board is alive — a new letter drops every 2.5 seconds, whether you are ready or not, so every word is also a race to clear space.
- Clearing a word makes the tiles above it fall, which can create brand-new adjacencies and new words you did not plan.
- Short words are often the smart play: a quick 3-letter clear can save a column that is about to fill, while hunting for a long word can let the board overflow.
- **Combos:** clear another word within 5 seconds of the previous one and your multiplier grows — ×2, ×3, up to ×8. The combo bar shows how much time is left.
- **Scoring:** each letter is worth its Scrabble-style value (rare letters J, Q, X, Z are worth 8–10), plus a length bonus (3 letters +10, 4 +20, 5 +35, 6+ +50 and more), all multiplied by your combo.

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
- Live score, combo multiplier, 3:00 countdown timer, words-found count, next-letter preview (3 letters ahead), and a combo countdown bar.
- A built-in dictionary of **2,255 distinct common English words**, embedded in `index.html` — no network fetch, no CDN, no external fonts or images. All CSS and JavaScript are inline in the single file. The game only accepts words of 3+ letters.
- Responsive layout: the grid and tiles scale down on phones, and touch tapping works the same as mouse clicking.

## Files

- `index.html` — the whole game (HTML + CSS + JavaScript + dictionary).
- `README.md` — this file.

## Testing done

- `node --check` on the extracted JavaScript: **passes**.
- A Node DOM-stub harness that loads the real `index.html` script: start, tile selection, word-bar updates, too-short / invalid feedback, pause/resume, and a full valid-word submission (`WIN` → +16 points, words-found = 1) all **pass** with no exceptions.
- Verified: no `http://` / `https://` URLs, no `fetch()`, no CDN, no external fonts or images in `index.html`.
