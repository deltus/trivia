# Quiz Stack

A trivia + block-puzzle game. Tap a block, answer a trivia question correctly,
then place the block on the board. Fill a full row or column to clear it.
Reach the target score to level up. Earn coins to buy hints (50/50, skip) and extra lives.

**No build step, no server, no dependencies.** Just open `index.html` in a browser.

## Files — what to edit

| File | What it's for |
|---|---|
| `data/questions.js` | **All the questions & categories.** The main file you'll edit. |
| `config.js` | Game settings: lives, timer, points, coin costs, level targets, title. |
| `data/pieces.js` | Block shapes (grids of 1s and 0s). |
| `style.css` | Colors and look (change the variables at the top). |
| `admin.html` | Visual question editor (no coding needed). |
| `js/game.js`, `js/storage.js` | Game logic. You normally don't need to touch these. |

## Adding questions

**Option A: edit the file.** Open `data/questions.js` and add a line:

```js
{ q: "What is 2 + 2?", answers: ["3", "4", "5", "6"], correct: 1 },
```

`correct` is the position of the right answer, counting from **0** (so `1` = the 2nd answer).
To add a category, copy a whole `{ category: ..., color: ..., questions: [...] }` block.

**Option B: use the editor.** Open `admin.html`. Add, edit, or delete categories and questions.
Changes save in your browser immediately, so you can test by clicking **Play**.
To make them permanent, click **Download questions.js** and replace `data/questions.js` with it.

**Option C: bulk import from a spreadsheet.** In `admin.html` → *Bulk import*, paste CSV rows:

```
category,question,answer1,answer2,answer3,answer4,correct
Movies,Who directed Jaws?,Spielberg,Lucas,Scorsese,Cameron,1
```

(`correct` here is 1–4, matching spreadsheet-friendly numbering.) JSON is accepted too.

## Hosting

It's static files, so it runs anywhere: GitHub Pages (Settings → Pages → deploy from branch),
Netlify, Vercel, or any web server. Player progress (coins, best score, daily streak)
is stored in the player's browser.
