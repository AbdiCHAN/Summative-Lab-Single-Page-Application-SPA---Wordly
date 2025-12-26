const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const results = document.getElementById("results");
const errorEl = document.getElementById("error");

const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const definitionEl = document.getElementById("definition");
const synonymsEl = document.getElementById("synonyms");
const audioEl = document.getElementById("audio");

const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

/* Event Listener */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = input.value.trim().toLowerCase();

  if (!query) {
    showError("Please enter a word to search.");
    return;
  }

  fetchWord(query);
});

/* Fetch API */
async function fetchWord(word) {
  clearUI();
  try {
    const response = await fetch(API_URL + word);

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayData(data[0]);
  } catch (error) {
    showError("❌ No definition found. Try another word.");
  }
}

/* DOM Manipulation */
function displayData(data) {
  results.style.display = "block";
  wordEl.textContent = data.word;
  phoneticEl.textContent = data.phonetic || "";

  const audioSource = data.phonetics.find(p => p.audio);
  if (audioSource) {
    audioEl.src = audioSource.audio;
    audioEl.hidden = false;
  }

  const meaning = data.meanings[0];
  definitionEl.innerHTML = `
    <strong>${meaning.partOfSpeech}</strong><br>
    ${meaning.definitions[0].definition}
  `;

  synonymsEl.innerHTML = "";
  if (meaning.synonyms.length > 0) {
    meaning.synonyms.slice(0, 6).forEach(syn => {
      const span = document.createElement("span");
      span.textContent = syn;
      synonymsEl.appendChild(span);
    });
  }
}

/* Helpers */
function showError(message) {
  errorEl.textContent = message;
  results.style.display = "none";
}

function clearUI() {
  errorEl.textContent = "";
  results.style.display = "none";
  audioEl.hidden = true;
  audioEl.src = "";
}
