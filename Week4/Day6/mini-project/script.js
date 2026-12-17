const paletteColors = [
  "#000000",
  "#4a4a4a",
  "#ff0000",
  "#ff6f00",
  "#ffd400",
  "#00a651",
  "#00bfff",
  "#0057ff",
  "#6a00ff",
  "#ff00d4",
  "#8b5a2b",
  "#ffffff",
];
const BOARD_ROWS = 20;
const BOARD_COLS = 24;
const paletteEl = document.getElementById("palette");
const boardEl = document.getElementById("board");
const clearBtnEl = document.getElementById("clear-btn");
const selectedColorNameEl = document.getElementById("selected-color-name");
const selectedColorPreviewEl = document.getElementById(
  "selected-color-preview",
);
let selectedColor = paletteColors[0];
let isMouseDown = false;
function setSelectedColor(color, swatch) {
  selectedColor = color;
  selectedColorNameEl.textContent = color;
  selectedColorPreviewEl.style.backgroundColor = color;
  document.querySelectorAll(".color-swatch").forEach((item) => {
    item.classList.remove("active");
  });
  swatch.classList.add("active");
}
function paintCell(cell) {
  cell.style.backgroundColor = selectedColor;
}
function buildPalette() {
  paletteColors.forEach((color, index) => {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "color-swatch";
    swatch.style.backgroundColor = color;
    swatch.setAttribute("aria-label", `Select ${color}`);
    swatch.addEventListener("click", () => setSelectedColor(color, swatch));
    if (index === 0) {
      swatch.classList.add("active");
      selectedColorNameEl.textContent = color;
      selectedColorPreviewEl.style.backgroundColor = color;
    }
    paletteEl.appendChild(swatch);
  });
}
function buildBoard() {
  for (let i = 0; i < BOARD_ROWS * BOARD_COLS; i += 1) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.addEventListener("mousedown", () => {
      isMouseDown = true;
      paintCell(cell);
    });
    cell.addEventListener("mouseover", () => {
      if (isMouseDown) {
        paintCell(cell);
      }
    });
    boardEl.appendChild(cell);
  }
}
clearBtnEl.addEventListener("click", () => {
  document.querySelectorAll(".cell").forEach((cell) => {
    cell.style.backgroundColor = "#ffffff";
  });
});
document.addEventListener("mouseup", () => {
  isMouseDown = false;
});
buildPalette();
buildBoard();
