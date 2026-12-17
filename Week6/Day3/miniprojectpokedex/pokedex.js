const API_BASE_URL = "https://pokeapi.co/api/v2/pokemon/";
const MAX_POKEMON_ID = 1025;
let currentPokemonId = null;

const pokemonImage = document.getElementById("pokemon-image");
const pokemonName = document.getElementById("pokemon-name");
const pokemonId = document.getElementById("pokemon-id");
const pokemonHeight = document.getElementById("pokemon-height");
const pokemonWeight = document.getElementById("pokemon-weight");
const pokemonType = document.getElementById("pokemon-type");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const randomButton = document.getElementById("random-btn");
const previousButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");

function setLoadingState(isLoading) {
  loading.classList.toggle("hidden", !isLoading);
  pokemonImage.classList.toggle("hidden", isLoading);
}

function clearError() {
  errorMessage.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function renderPokemon(pokemon) {
  const artwork =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default ||
    "";

  pokemonImage.src = artwork;
  pokemonImage.alt = pokemon.name;
  pokemonName.textContent = capitalize(pokemon.name);
  pokemonId.textContent = `#${pokemon.id}`;
  pokemonHeight.textContent = `${(pokemon.height / 10).toFixed(1)} m`;
  pokemonWeight.textContent = `${(pokemon.weight / 10).toFixed(1)} kg`;
  pokemonType.textContent = pokemon.types
    .map((entry) => capitalize(entry.type.name))
    .join(", ");
}

async function fetchAndDisplayPokemon(pokemonIdentifier) {
  setLoadingState(true);
  clearError();

  try {
    const response = await fetch(`${API_BASE_URL}${pokemonIdentifier}`);
    if (!response.ok) {
      throw new Error(`Pokemon not found: ${response.status}`);
    }

    const pokemon = await response.json();

    renderPokemon(pokemon);
    currentPokemonId = pokemon.id;
  } catch (error) {
    showError("Oh no! That Pokemon isn’t available…");
  } finally {
    setLoadingState(false);
  }
}

async function fetchRandomPokemon() {
  const randomPokemonId = Math.floor(Math.random() * MAX_POKEMON_ID) + 1;
  await fetchAndDisplayPokemon(randomPokemonId);
}

async function fetchPreviousPokemon() {
  if (currentPokemonId === null) {
    await fetchRandomPokemon();
    return;
  }

  const previousPokemonId =
    currentPokemonId === 1 ? MAX_POKEMON_ID : currentPokemonId - 1;
  await fetchAndDisplayPokemon(previousPokemonId);
}

async function fetchNextPokemon() {
  if (currentPokemonId === null) {
    await fetchRandomPokemon();
    return;
  }

  const nextPokemonId =
    currentPokemonId === MAX_POKEMON_ID ? 1 : currentPokemonId + 1;
  await fetchAndDisplayPokemon(nextPokemonId);
}

randomButton.addEventListener("click", fetchRandomPokemon);
previousButton.addEventListener("click", fetchPreviousPokemon);
nextButton.addEventListener("click", fetchNextPokemon);

fetchRandomPokemon();