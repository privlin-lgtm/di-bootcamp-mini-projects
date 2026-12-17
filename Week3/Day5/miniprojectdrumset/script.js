// Drum configuration
const drums = [
  { key: "A", name: "Kick", emoji: "🥁" },
  { key: "S", name: "Snare", emoji: "🥁" },
  { key: "D", name: "Tom Hi", emoji: "🥁" },
  { key: "F", name: "Tom Mid", emoji: "🥁" },
  { key: "G", name: "Tom Low", emoji: "🥁" },
  { key: "H", name: "Hi-Hat", emoji: "🥔" },
  { key: "J", name: "Cymbal", emoji: "🥔" },
  { key: "K", name: "Percussion", emoji: "🔔" },
  { key: "L", name: "Beep", emoji: "🔔" },
];

// Get the drum kit container
const drumKit = document.getElementById("drumKit");

// ===== CREATE DRUM ELEMENTS =====
function createDrums() {
  drums.forEach((drum) => {
    const drumElement = document.createElement("div");
    drumElement.classList.add("drum");
    drumElement.setAttribute("data-key", drum.key);

    drumElement.innerHTML = `
      <div>${drum.emoji}</div>
      <div class="drum-key">${drum.key}</div>
      <div class="drum-name">${drum.name}</div>
    `;

    // Add click event listener
    drumElement.addEventListener("click", playDrum);

    drumKit.appendChild(drumElement);
  });

  console.log("Drum kit created!");
}

// ===== PLAY DRUM FUNCTION =====
function playDrum(event) {
  // Get the drum element (either clicked directly or parent)
  let drumElement = event.target.closest(".drum");

  if (!drumElement) return;

  // Get the key from the data attribute
  const key = drumElement.getAttribute("data-key");

  // Get the audio element
  const audio = document.getElementById(`drum-${key}`);

  if (audio) {
    // Reset the audio to the beginning
    audio.currentTime = 0;

    // Play the audio
    audio.play().catch((error) => {
      console.log("Audio play error:", error);
    });

    // Add active class for visual feedback
    drumElement.classList.add("active");

    // Remove active class after animation
    setTimeout(() => {
      drumElement.classList.remove("active");
    }, 100);

    console.log("Played drum:", key);
  }
}

// ===== KEYBOARD EVENT LISTENER =====
document.addEventListener("keydown", function (event) {
  // Get the key pressed (uppercase)
  const key = event.key.toUpperCase();

  // Find the drum element with this key
  const drumElement = document.querySelector(`[data-key="${key}"]`);

  if (drumElement) {
    // Get the audio element
    const audio = document.getElementById(`drum-${key}`);

    if (audio) {
      // Reset the audio to the beginning
      audio.currentTime = 0;

      // Play the audio
      audio.play().catch((error) => {
        console.log("Audio play error:", error);
      });

      // Add active class for visual feedback
      drumElement.classList.add("active");

      // Remove active class after animation
      setTimeout(() => {
        drumElement.classList.remove("active");
      }, 100);

      console.log("Played drum via keyboard:", key);
    }
  }
});

// ===== INITIALIZE =====
createDrums();
