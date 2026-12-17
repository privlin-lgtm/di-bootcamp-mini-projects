const quotes = [
  {
    id: 0,
    author: "Albert Einstein",
    quote:
      "Life is like riding a bicycle. To keep your balance, you must keep moving.",
    likes: 0,
  },
  {
    id: 1,
    author: "Maya Angelou",
    quote:
      "You will face many defeats in life, but never let yourself be defeated.",
    likes: 0,
  },
  {
    id: 2,
    author: "Oscar Wilde",
    quote: "Be yourself; everyone else is already taken.",
    likes: 0,
  },
  {
    id: 3,
    author: "Nelson Mandela",
    quote: "It always seems impossible until it is done.",
    likes: 0,
  },
];
let nextId = quotes.length;
let currentQuoteId = null;
let filteredQuotes = [];
let filteredIndex = 0;
const quoteSection = document.getElementById("quoteSection");
const quoteStats = document.getElementById("quoteStats");
const filterInfo = document.getElementById("filterInfo");
const generateQuoteBtn = document.getElementById("generateQuoteBtn");
const charWithSpacesBtn = document.getElementById("charWithSpacesBtn");
const charWithoutSpacesBtn = document.getElementById("charWithoutSpacesBtn");
const wordCountBtn = document.getElementById("wordCountBtn");
const likeBtn = document.getElementById("likeBtn");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const addQuoteForm = document.getElementById("addQuoteForm");
const newQuoteInput = document.getElementById("newQuoteInput");
const newAuthorInput = document.getElementById("newAuthorInput");
const filterAuthorForm = document.getElementById("filterAuthorForm");
const filterAuthorInput = document.getElementById("filterAuthorInput");
function getQuoteById(id) {
  return quotes.find((item) => item.id === id) || null;
}
function renderQuote(quoteObj) {
  if (!quoteObj) {
    quoteSection.textContent = "No quote to display.";
    return;
  }
  currentQuoteId = quoteObj.id;
  quoteSection.innerHTML = `
    <blockquote>"${quoteObj.quote}"</blockquote>
    <p><strong>${quoteObj.author}</strong></p>
    <p class="muted">Likes: ${quoteObj.likes}</p>
  `;
}
function clearFilterMode() {
  filteredQuotes = [];
  filteredIndex = 0;
  filterInfo.textContent = "";
}
function generateRandomQuote() {
  if (quotes.length === 0) {
    renderQuote(null);
    return;
  }
  let randomIndex = Math.floor(Math.random() * quotes.length);
  if (quotes.length > 1 && quotes[randomIndex].id === currentQuoteId) {
    while (quotes[randomIndex].id === currentQuoteId) {
      randomIndex = Math.floor(Math.random() * quotes.length);
    }
  }
  clearFilterMode();
  quoteStats.textContent = "";
  renderQuote(quotes[randomIndex]);
}
function getCurrentQuote() {
  return getQuoteById(currentQuoteId);
}
function requireCurrentQuote() {
  const currentQuote = getCurrentQuote();
  if (!currentQuote) {
    quoteStats.textContent = "Generate or select a quote first.";
    return null;
  }
  return currentQuote;
}
function updateFilterInfo() {
  if (filteredQuotes.length === 0) {
    filterInfo.textContent = "";
    return;
  }
  filterInfo.textContent = `Showing ${filteredIndex + 1} of ${filteredQuotes.length} quote(s) for ${filteredQuotes[0].author}.`;
}
generateQuoteBtn.addEventListener("click", generateRandomQuote);
charWithSpacesBtn.addEventListener("click", () => {
  const currentQuote = requireCurrentQuote();
  if (!currentQuote) {
    return;
  }
  quoteStats.textContent = `Characters (with spaces): ${currentQuote.quote.length}`;
});
charWithoutSpacesBtn.addEventListener("click", () => {
  const currentQuote = requireCurrentQuote();
  if (!currentQuote) {
    return;
  }
  const countWithoutSpaces = currentQuote.quote.replace(/\s/g, "").length;
  quoteStats.textContent = `Characters (without spaces): ${countWithoutSpaces}`;
});
wordCountBtn.addEventListener("click", () => {
  const currentQuote = requireCurrentQuote();
  if (!currentQuote) {
    return;
  }
  const words = currentQuote.quote.trim().split(/\s+/).filter(Boolean);
  quoteStats.textContent = `Word count: ${words.length}`;
});
likeBtn.addEventListener("click", () => {
  const currentQuote = requireCurrentQuote();
  if (!currentQuote) {
    return;
  }
  currentQuote.likes += 1;
  renderQuote(currentQuote);
  quoteStats.textContent = "You liked this quote.";
});
addQuoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const quoteText = newQuoteInput.value.trim();
  const authorText = newAuthorInput.value.trim();
  if (!quoteText || !authorText) {
    quoteStats.textContent = "Please fill both Quote and Author.";
    return;
  }
  const newQuote = {
    id: nextId,
    author: authorText,
    quote: quoteText,
    likes: 0,
  };
  quotes.push(newQuote);
  nextId += 1;
  addQuoteForm.reset();
  renderQuote(newQuote);
  clearFilterMode();
  quoteStats.textContent = "New quote added.";
});
filterAuthorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const authorToFind = filterAuthorInput.value.trim().toLowerCase();
  if (!authorToFind) {
    filterInfo.textContent = "Enter an author name.";
    return;
  }
  filteredQuotes = quotes.filter(
    (item) => item.author.toLowerCase() === authorToFind,
  );
  if (filteredQuotes.length === 0) {
    filterInfo.textContent = "No quotes found for this author.";
    return;
  }
  filteredIndex = 0;
  renderQuote(filteredQuotes[filteredIndex]);
  quoteStats.textContent = "";
  updateFilterInfo();
});
previousBtn.addEventListener("click", () => {
  if (filteredQuotes.length === 0) {
    filterInfo.textContent = "Use the filter form first to navigate by author.";
    return;
  }
  filteredIndex =
    (filteredIndex - 1 + filteredQuotes.length) % filteredQuotes.length;
  renderQuote(filteredQuotes[filteredIndex]);
  quoteStats.textContent = "";
  updateFilterInfo();
});
nextBtn.addEventListener("click", () => {
  if (filteredQuotes.length === 0) {
    filterInfo.textContent = "Use the filter form first to navigate by author.";
    return;
  }
  filteredIndex = (filteredIndex + 1) % filteredQuotes.length;
  renderQuote(filteredQuotes[filteredIndex]);
  quoteStats.textContent = "";
  updateFilterInfo();
});
