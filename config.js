// ============================================================
//  GAME SETTINGS — change these numbers to tune the game.
//  No build step: edit, save, refresh the page.
// ============================================================
window.CONFIG = {
  gameTitle: "Quiz Stack",
  boardSize: 8,              // board is boardSize x boardSize cells
  lives: 3,                  // wrong answers allowed before game over
  secondsPerQuestion: 20,    // timer per question (0 = no timer)
  shuffleAnswers: true,      // randomise answer order

  // Scoring
  pointsPerCell: 10,         // points for each cell of a placed block
  pointsPerLine: 100,        // points for each cleared row/column
  comboBonus: 50,            // extra per line when clearing 2+ lines at once
  coinsPerLine: 5,           // coins earned per cleared line
  coinsPerCorrect: 1,        // coins earned per correct answer

  // Levels: reach the target score to finish the level.
  // Each new level adds `levelTargetStep` to the target.
  firstLevelTarget: 500,
  levelTargetStep: 250,
  levelCompleteCoins: 20,

  // Hints (cost in coins)
  hintFiftyFiftyCost: 10,    // remove two wrong answers
  hintSkipCost: 20,          // skip question, still place the block
  buyLifeCost: 50,           // buy an extra life

  startingCoins: 30,
  dailyBonusCoins: 15,       // coins for the first game of each day (+ streak)
};
