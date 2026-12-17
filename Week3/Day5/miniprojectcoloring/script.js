// Color palette
const colors = [
  "#000000", // Black
  "#FFFFFF", // White
  "#FF0000", // Red
  "#FF7F00", // Orange
  "#FFFF00", // Yellow
  "#00FF00", // Green
  "#0000FF", // Blue
  "#4B0082", // Indigo
  "#9400D3", // Violet
  "#FFC0CB", // Pink
  "#A52A2A", // Brown
  "#808080", // Gray
];

// Current selected color
let currentColor = "#000000";

// Track if mouse is down
let isDrawing = false;

// Get DOM elements
const paletteGrid = document.getElementById("paletteGrid");
const drawingGrid = document.getElementById("drawingGrid");
const clearBtn = document.getElementById("clearBtn");
const currentColorDisplay = document.getElementById("currentColorDisplay");

// ===== CREATE COLOR PALETTE =====
function createPalette() {
  colors.forEach((color) => {
    const colorBox = document.createElement("div");
    colorBox.classList.add("palette-color");
    colorBox.style.backgroundColor = color;

    // Add active class to first color (black)
    if (color === currentColor) {
      colorBox.classList.add("active");
    }

    // Click to select color
    colorBox.addEventListener("click", function () {
      // Remove active class from all colors
      document.querySelectorAll(".palette-color").forEach((box) => {
        box.classList.remove("active");
      });

      // Add active class to clicked color
      colorBox.classList.add("active");

      // Update current color
      currentColor = color;
      currentColorDisplay.style.backgroundColor = color;

      console.log("Color selected:", color);
    });

    paletteGrid.appendChild(colorBox);
  });
}

// ===== CREATE DRAWING GRID =====
function createDrawingGrid() {
  // Create 15x15 grid = 225 squares
  const gridSize = 15 * 15;

  for (let i = 0; i < gridSize; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    // Mouse events for drawing
    square.addEventListener("mousedown", startDrawing);
    square.addEventListener("mouseover", draw);
    square.addEventListener("mouseup", stopDrawing);
    square.addEventListener("mouseout", stopDrawing);

    drawingGrid.appendChild(square);
  }
}

// ===== DRAWING FUNCTIONS =====
function startDrawing(event) {
  isDrawing = true;
  draw(event);
  console.log("Started drawing with color:", currentColor);
}

function draw(event) {
  if (isDrawing && event.target.classList.contains("square")) {
    event.target.style.backgroundColor = currentColor;
  }
}

function stopDrawing() {
  isDrawing = false;
}

// ===== CLEAR CANVAS =====
clearBtn.addEventListener("click", function () {
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.style.backgroundColor = "white";
  });
  console.log("Canvas cleared");
});

// ===== INITIALIZE =====
createPalette();
createDrawingGrid();

console.log("Coloring Squares initialized!");
console.log("Available colors:", colors);
