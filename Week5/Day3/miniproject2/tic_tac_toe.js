const winCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [6, 4, 2],
];
const game = {
  board: Array(9).fill(""),
  playerSymbol: "",
  aiSymbol: "",
  currentTurn: "player",
  level: "easy",
  over: false,
};
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const cells = [...document.querySelectorAll(".cell")];
const symbolButtons = {
  X: document.getElementById("choose-x"),
  O: document.getElementById("choose-o"),
};
const levelButtons = {
  easy: document.getElementById("level-easy"),
  hard: document.getElementById("level-hard"),
};
const setStatus = (text) => {
  statusEl.textContent = text;
};
const updateBoardUI = () => {
  cells.forEach((cell, index) => {
    cell.textContent = game.board[index];
    cell.disabled = game.over || !!game.board[index] || !game.playerSymbol;
  });
};
const getPlayedIndexes = (symbol, board = game.board) =>
  board.reduce((acc, value, index) => {
    if (value === symbol) acc.push(index);
    return acc;
  }, []);
const hasWon = (symbol, board = game.board) => {
  const played = getPlayedIndexes(symbol, board);
  return winCombos.some((combo) => combo.every((idx) => played.includes(idx)));
};
const isTie = (board = game.board) => board.every((cell) => cell !== "");
const finishGame = (message) => {
  game.over = true;
  setStatus(message);
  restartBtn.classList.remove("hidden");
  updateBoardUI();
};
const checkOutcome = () => {
  if (hasWon(game.playerSymbol)) {
    finishGame("You won!");
    return true;
  }
  if (hasWon(game.aiSymbol)) {
    finishGame("Computer won!");
    return true;
  }
  if (isTie()) {
    finishGame("Tie game");
    return true;
  }
  return false;
};
const emptyIndexes = (board = game.board) =>
  board
    .map((value, index) => ({ value, index }))
    .filter(({ value }) => value === "")
    .map(({ index }) => index);
const randomMove = () => {
  const empties = emptyIndexes();
  return empties[Math.floor(Math.random() * empties.length)];
};
const minimax = (board, isMaximizing) => {
  if (hasWon(game.aiSymbol, board)) return { score: 10 };
  if (hasWon(game.playerSymbol, board)) return { score: -10 };
  if (isTie(board)) return { score: 0 };
  const available = emptyIndexes(board);
  if (isMaximizing) {
    let best = { score: -Infinity, move: available[0] };
    for (const index of available) {
      const nextBoard = [...board];
      nextBoard[index] = game.aiSymbol;
      const { score } = minimax(nextBoard, false);
      if (score > best.score) best = { score, move: index };
    }
    return best;
  }
  let best = { score: Infinity, move: available[0] };
  for (const index of available) {
    const nextBoard = [...board];
    nextBoard[index] = game.playerSymbol;
    const { score } = minimax(nextBoard, true);
    if (score < best.score) best = { score, move: index };
  }
  return best;
};
const bestMove = () => minimax([...game.board], true).move;
const aiTurn = () => {
  if (game.over || game.currentTurn !== "ai") return;
  const move = game.level === "easy" ? randomMove() : bestMove();
  game.board[move] = game.aiSymbol;
  game.currentTurn = "player";
  updateBoardUI();
  if (!checkOutcome()) {
    setStatus("Your turn");
  }
};
const playerTurn = (index) => {
  if (game.over || !game.playerSymbol || game.currentTurn !== "player") return;
  if (game.board[index] !== "") return;
  game.board[index] = game.playerSymbol;
  game.currentTurn = "ai";
  updateBoardUI();
  if (checkOutcome()) return;
  setStatus("Computer is thinking...");
  setTimeout(aiTurn, 300);
};
const selectSymbol = (symbol) => {
  game.playerSymbol = symbol;
  game.aiSymbol = symbol === "X" ? "O" : "X";
  game.currentTurn = symbol === "X" ? "player" : "ai";
  Object.entries(symbolButtons).forEach(([value, btn]) => {
    btn.classList.toggle("active", value === symbol);
  });
  restartBtn.classList.add("hidden");
  game.over = false;
  game.board = Array(9).fill("");
  updateBoardUI();
  if (game.currentTurn === "player") {
    setStatus("Your turn");
  } else {
    setStatus("Computer starts...");
    setTimeout(aiTurn, 300);
  }
};
const setLevel = (level) => {
  game.level = level;
  Object.entries(levelButtons).forEach(([value, btn]) => {
    btn.classList.toggle("active", value === level);
  });
};
const restartGame = () => {
  game.board = Array(9).fill("");
  game.over = false;
  game.currentTurn = game.playerSymbol === "O" ? "ai" : "player";
  restartBtn.classList.add("hidden");
  updateBoardUI();
  if (!game.playerSymbol) {
    setStatus("Choose your symbol to start.");
    return;
  }
  if (game.currentTurn === "player") {
    setStatus("Your turn");
  } else {
    setStatus("Computer starts...");
    setTimeout(aiTurn, 300);
  }
};
cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = Number(cell.dataset.index);
    playerTurn(index);
  });
});
symbolButtons.X.addEventListener("click", () => selectSymbol("X"));
symbolButtons.O.addEventListener("click", () => selectSymbol("O"));
levelButtons.easy.addEventListener("click", () => setLevel("easy"));
levelButtons.hard.addEventListener("click", () => setLevel("hard"));
restartBtn.addEventListener("click", restartGame);
updateBoardUI();
