const API_BASE = "https://www.swapi.tech/api/people";
const MAX_CHARACTERS = 83;

const randomBtn = document.getElementById("random-btn");
const statusEl = document.getElementById("status");
const contentEl = document.getElementById("content");

const nameEl = document.getElementById("name");
const heightEl = document.getElementById("height");
const genderEl = document.getElementById("gender");
const birthYearEl = document.getElementById("birth-year");
const homeWorldEl = document.getElementById("home-world");

function setLoading() {
  statusEl.className = "status loading";
  statusEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Loading...`;
  contentEl.classList.add("hidden");
}

function setError(message = "Oh no! That person isn't available.") {
  statusEl.className = "status error";
  statusEl.textContent = message;
  contentEl.classList.add("hidden");
}

function clearStatus() {
  statusEl.className = "status";
  statusEl.textContent = "";
  contentEl.classList.remove("hidden");
}

function randomId() {
  return Math.floor(Math.random() * MAX_CHARACTERS) + 1;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return response.json();
}

async function getRandomCharacter(retries = 10) {
  for (let i = 0; i < retries; i++) {
    const id = randomId();
    try {
      return await fetchJson(`${API_BASE}/${id}`);
    } catch {
      // try another random ID
    }
  }
  throw new Error("Could not load a character after multiple tries.");
}

async function getHomeWorldName(homeWorldUrl) {
  if (!homeWorldUrl) return "Unknown";
  const data = await fetchJson(homeWorldUrl);
  return data?.result?.properties?.name || "Unknown";
}

function renderCharacter(character, homeWorldName) {
  nameEl.textContent = character.name;
  heightEl.textContent = character.height;
  genderEl.textContent = character.gender;
  birthYearEl.textContent = character.birth_year;
  homeWorldEl.textContent = homeWorldName;
}

async function loadCharacter() {
  setLoading();
  randomBtn.disabled = true; // optional: prevents overlapping clicks

  try {
    const characterData = await getRandomCharacter();
    const character = characterData?.result?.properties;
    if (!character) throw new Error("Invalid character format");

    const homeWorldName = await getHomeWorldName(character.homeworld);

    clearStatus();
    renderCharacter(character, homeWorldName);
  } catch (error) {
    console.error("loadCharacter failed:", error); // debug log
    setError("Oh no! That person isn't available.");
  } finally {
    randomBtn.disabled = false;
  }
}

randomBtn.addEventListener("click", loadCharacter);
loadCharacter();
