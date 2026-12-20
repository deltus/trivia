(() => {
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const N = C.boardSize;

  // ---------- persistent player data ----------
  const player = {
    coins: Store.get("coins", C.startingCoins),
    best: Store.get("best", 0),
    streak: Store.get("streak", 0),
    lastPlayed: Store.get("lastPlayed", null),
  };
  const savePlayer = () => { for (const k in player) Store.set(k, player[k]); };

  // ---------- game state ----------
  let bank, state, timerId;

  const rand = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const targetFor = (lvl) => C.firstLevelTarget + (lvl - 1) * C.levelTargetStep;
  const cumulativeTarget = (lvl) => { let t = 0; for (let i = 1; i <= lvl; i++) t += targetFor(i); return t; };

  function toast(msg) {
    const t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
  }
  function show(screen) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $("screen-" + screen).classList.add("active");
  }

  // ---------- start screen ----------
  function renderStart() {
    bank = Store.getQuestionBank().filter((c) => c.questions && c.questions.length);
    document.title = C.gameTitle; $("title").textContent = C.gameTitle;
    $("start-coins").textContent = player.coins;
    $("start-best").textContent = player.best;
    $("start-streak").textContent = player.streak;
    const list = $("category-list"); list.innerHTML = "";
    const total = bank.reduce((n, c) => n + c.questions.length, 0);
    const mk = (name, color, count, cats) => {
      const b = document.createElement("button");
      b.className = "category-btn"; b.style.background = color;
      b.innerHTML = `${name}<small>${count} questions</small>`;
      b.onclick = () => startGame(cats);
      list.appendChild(b);
    };
    mk("🎲 Mixed", "linear-gradient(135deg,#f59e0b,#ef4444,#a855f7)", total, bank);
    bank.forEach((c) => mk(c.category, c.color || "#64748b", c.questions.length, [c]));
    show("start");
  }

  function dailyBonus() {
    const today = new Date().toDateString();
    if (player.lastPlayed === today) return;
    const yesterday = new Date(Date.now() - 864e5).toDateString();
    player.streak = player.lastPlayed === yesterday ? player.streak + 1 : 1;
    player.lastPlayed = today;
    const bonus = C.dailyBonusCoins + (player.streak - 1) * 5;
    player.coins += bonus;
    savePlayer();
    setTimeout(() => toast(`Daily bonus +${bonus}🪙 (🔥${player.streak})`), 300);
  }

  // ---------- game ----------
  function startGame(categories) {
    dailyBonus();
    const pool = [];
    categories.forEach((c) => c.questions.forEach((q) => pool.push({ ...q, category: c.category, color: c.color || "#64748b" })));
    state = {
      categories, pool: shuffle(pool), poolIdx: 0,
      grid: Array.from({ length: N }, () => Array(N).fill(null)),
      tray: [], selected: null, placing: null,
      score: 0, level: 1, lives: C.lives, correct: 0,
    };
    refillTray();
    renderBoard(); renderHud();
    show("game");
  }

  function nextQuestion() {
    if (state.poolIdx >= state.pool.length) { state.pool = shuffle(state.pool); state.poolIdx = 0; }
    return state.pool[state.poolIdx++];
  }

  function randomPiece() {
    const cats = state.categories;
    const color = cats[rand(cats.length)].color || "#64748b";
    return { shape: window.PIECES[rand(window.PIECES.length)], color };
  }
  function refillTray() { state.tray = [randomPiece(), randomPiece(), randomPiece()]; }

  function fits(shape, r, c) {
    for (let i = 0; i < shape.length; i++)
      for (let j = 0; j < shape[i].length; j++)
        if (shape[i][j]) {
          const rr = r + i, cc = c + j;
          if (rr < 0 || cc < 0 || rr >= N || cc >= N || state.grid[rr][cc]) return false;
        }
    return true;
  }
  function canPlaceAnywhere(shape) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (fits(shape, r, c)) return true;
    return false;
  }

  // ---------- rendering ----------
  function renderBoard() {
    const b = $("board"); b.style.setProperty("--size", N); b.innerHTML = "";
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const d = document.createElement("div");
      d.className = "cell"; d.dataset.r = r; d.dataset.c = c;
      const col = state.grid[r][c];
      if (col) { d.classList.add("filled"); d.style.background = col; }
      d.onmouseenter = () => preview(r, c);
      d.onclick = () => tryPlace(r, c);
      b.appendChild(d);
    }
    b.onmouseleave = clearPreview;
    b.classList.toggle("placing", !!state.placing);
    renderTray();
  }

  function renderTray() {
    const t = $("tray"); t.innerHTML = "";
    state.tray.forEach((p, idx) => {
      if (!p) return;
      const el = document.createElement("div");
      el.className = "piece";
      if (state.placing === p) el.classList.add("selected");
      if (!canPlaceAnywhere(p.shape)) el.classList.add("unplaceable");
      el.style.gridTemplateColumns = `repeat(${p.shape[0].length}, 18px)`;
      p.shape.forEach((row) => row.forEach((v) => {
        const pc = document.createElement("div");
        pc.className = "pc" + (v ? " on" : "");
        if (v) pc.style.background = p.color;
        el.appendChild(pc);
      }));
      el.onclick = () => choosePiece(idx);
      t.appendChild(el);
    });
    $("hint-text").textContent = state.placing
      ? "Correct! Tap the board to place your block (top-left corner)."
      : "Tap a block below to answer a question.";
  }

  function renderHud() {
    const prev = cumulativeTarget(state.level - 1), goal = cumulativeTarget(state.level);
    $("hud-level").textContent = state.level;
    $("hud-score").textContent = state.score;
    $("hud-target").textContent = goal;
    $("hud-progress").style.width = Math.min(100, ((state.score - prev) / (goal - prev)) * 100) + "%";
    $("hud-lives").textContent = "❤️".repeat(Math.max(0, state.lives)) || "—";
    $("hud-coins").textContent = player.coins;
    $("cost-life").textContent = C.buyLifeCost;
    $("btn-buy-life").disabled = player.coins < C.buyLifeCost;
  }

  function clearPreview() {
    document.querySelectorAll(".preview-ok,.preview-bad").forEach((e) => e.classList.remove("preview-ok", "preview-bad"));
  }
  function preview(r, c) {
    clearPreview();
    if (!state.placing) return;
    const s = state.placing.shape, ok = fits(s, r, c);
    for (let i = 0; i < s.length; i++) for (let j = 0; j < s[i].length; j++) if (s[i][j]) {
      const cell = document.querySelector(`.cell[data-r="${r + i}"][data-c="${c + j}"]`);
      if (cell) cell.classList.add(ok ? "preview-ok" : "preview-bad");
    }
  }

  // ---------- core flow ----------
  function choosePiece(idx) {
    if (state.placing) {
      if (state.tray[idx] === state.placing) return;
      toast("Place your current block first"); return;
    }
    const p = state.tray[idx];
    if (!canPlaceAnywhere(p.shape)) { toast("That block doesn't fit anywhere"); return; }
    state.selected = idx;
    askQuestion();
  }

  function askQuestion() {
    const q = nextQuestion();
    const order = C.shuffleAnswers ? shuffle(q.answers.map((_, i) => i)) : q.answers.map((_, i) => i);
    state.q = { ...q, order, answered: false };
    $("q-category").textContent = q.category; $("q-category").style.background = q.color;
    $("q-text").textContent = q.q;
    const box = $("q-answers"); box.innerHTML = "";
    order.forEach((ai) => {
      const b = document.createElement("button");
      b.className = "answer"; b.textContent = q.answers[ai]; b.dataset.ai = ai;
      b.onclick = () => answer(ai);
      box.appendChild(b);
    });
    $("cost-5050").textContent = C.hintFiftyFiftyCost;
    $("cost-skip").textContent = C.hintSkipCost;
    $("btn-5050").disabled = player.coins < C.hintFiftyFiftyCost || q.answers.length < 3;
    $("btn-skip").disabled = player.coins < C.hintSkipCost;
    $("modal").classList.remove("hidden");
    startTimer();
  }

  function startTimer() {
    clearInterval(timerId);
    if (!C.secondsPerQuestion) { $("q-timer").textContent = ""; $("q-timer-bar").style.width = "100%"; return; }
    let left = C.secondsPerQuestion * 10;
    const tick = () => {
      $("q-timer").textContent = "⏱ " + Math.ceil(left / 10);
      $("q-timer-bar").style.width = (left / (C.secondsPerQuestion * 10)) * 100 + "%";
      if (left-- <= 0) { clearInterval(timerId); answer(-1); }
    };
    tick(); timerId = setInterval(tick, 100);
  }

  function answer(ai) {
    if (state.q.answered) return;
    state.q.answered = true; clearInterval(timerId);
    const right = ai === state.q.correct;
    document.querySelectorAll(".answer").forEach((b) => {
      b.disabled = true;
      const i = +b.dataset.ai;
      if (i === state.q.correct) b.classList.add("correct");
      else if (i === ai) b.classList.add("wrong");
    });
    $("btn-5050").disabled = $("btn-skip").disabled = true;

    setTimeout(() => {
      $("modal").classList.add("hidden");
      if (right) {
        state.correct++; player.coins += C.coinsPerCorrect; savePlayer();
        state.placing = state.tray[state.selected];
      } else {
        state.lives--;
        toast(ai === -1 ? "Time's up! −1 ❤️" : "Wrong! −1 ❤️");
        state.tray[state.selected] = randomPiece(); // lose the block, get a new one
        if (state.lives <= 0) return gameOver("You ran out of lives.");
      }
      renderBoard(); renderHud(); checkStuck();
    }, right ? 600 : 1300);
  }

  function useFiftyFifty() {
    if (player.coins < C.hintFiftyFiftyCost) return;
    player.coins -= C.hintFiftyFiftyCost; savePlayer();
    const wrong = shuffle(state.q.answers.map((_, i) => i).filter((i) => i !== state.q.correct));
    wrong.slice(0, Math.max(0, state.q.answers.length - 2)).forEach((i) =>
      document.querySelector(`.answer[data-ai="${i}"]`).classList.add("removed"));
    $("btn-5050").disabled = true; renderHud();
  }
  function useSkip() {
    if (player.coins < C.hintSkipCost) return;
    player.coins -= C.hintSkipCost; savePlayer();
    answer(state.q.correct);
  }

  function tryPlace(r, c) {
    const p = state.placing;
    if (!p || !fits(p.shape, r, c)) return;
    let cells = 0;
    p.shape.forEach((row, i) => row.forEach((v, j) => { if (v) { state.grid[r + i][c + j] = p.color; cells++; } }));
    state.tray[state.selected] = null;
    state.placing = null; state.selected = null;
    state.score += cells * C.pointsPerCell;

    // find full rows/cols
    const rows = [], cols = [];
    for (let i = 0; i < N; i++) {
      if (state.grid[i].every(Boolean)) rows.push(i);
      if (state.grid.every((row) => row[i])) cols.push(i);
    }
    const lines = rows.length + cols.length;
    if (lines) {
      const pts = lines * C.pointsPerLine + (lines > 1 ? lines * C.comboBonus : 0);
      state.score += pts;
      player.coins += lines * C.coinsPerLine; savePlayer();
      toast(lines > 1 ? `Combo x${lines}! +${pts}` : `Line clear! +${pts}`);
      renderBoard();
      rows.forEach((i) => { for (let j = 0; j < N; j++) cellEl(i, j).classList.add("clearing"); });
      cols.forEach((j) => { for (let i = 0; i < N; i++) cellEl(i, j).classList.add("clearing"); });
      rows.forEach((i) => state.grid[i].fill(null));
      cols.forEach((j) => state.grid.forEach((row) => (row[j] = null)));
      setTimeout(afterPlace, 250);
    } else afterPlace();
  }
  const cellEl = (r, c) => document.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);

  function afterPlace() {
    while (state.score >= cumulativeTarget(state.level)) {
      state.level++;
      player.coins += C.levelCompleteCoins; savePlayer();
      toast(`Level up! Level ${state.level} +${C.levelCompleteCoins}🪙`);
    }
    if (state.tray.every((p) => !p)) refillTray();
    renderBoard(); renderHud(); checkStuck();
  }

  function checkStuck() {
    if (state.placing) return;
    const left = state.tray.filter(Boolean);
    if (left.length && !left.some((p) => canPlaceAnywhere(p.shape))) gameOver("No room left for your blocks.");
  }

  function gameOver(reason) {
    clearInterval(timerId); $("modal").classList.add("hidden");
    const isBest = state.score > player.best;
    if (isBest) player.best = state.score;
    savePlayer();
    $("over-reason").textContent = reason;
    $("over-score").textContent = state.score;
    $("over-level").textContent = state.level;
    $("over-correct").textContent = state.correct;
    $("over-best").textContent = isBest ? "🎉 New best score!" : `Best: ${player.best}`;
    show("over");
  }

  // ---------- buttons ----------
  $("btn-5050").onclick = useFiftyFifty;
  $("btn-skip").onclick = useSkip;
  $("btn-buy-life").onclick = () => {
    if (player.coins < C.buyLifeCost) return;
    player.coins -= C.buyLifeCost; state.lives++; savePlayer(); renderHud(); toast("+1 ❤️");
  };
  $("btn-quit").onclick = () => gameOver("You quit the game.");
  $("btn-again").onclick = () => startGame(state.categories);
  $("btn-home").onclick = renderStart;

  renderStart();
})();
