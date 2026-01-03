const words = ["javascript", "browser", "netlify", "frontend", "coding"];
let selectedWord = words[Math.floor(Math.random() * words.length)];
let guessedWord = Array(selectedWord.length).fill("_");
let wrongLetters = [];

const wordDisplay = document.getElementById("word");
const letterInput = document.getElementById("letterInput");
const message = document.getElementById("message");
const wrongDisplay = document.getElementById("wrongLetters");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

function updateDisplay() {
  wordDisplay.textContent = guessedWord.join(" ");
  wrongDisplay.textContent = wrongLetters.join(" ");
}

guessBtn.addEventListener("click", () => {
  const letter = letterInput.value.toLowerCase();
  letterInput.value = "";
  message.textContent = "";

  if (!letter || !/[a-z]/.test(letter)) {
    message.textContent = "Please enter a valid letter.";
    return;
  }
  
  if (guessedWord.includes(letter) || wrongLetters.includes(letter)) {
    message.textContent = "You already tried that letter.";
    return;
  }

  if (selectedWord.includes(letter)) {
    selectedWord.split("").forEach((char, i) => {
      if (char === letter) guessedWord[i] = letter;
    });
  } else {
    wrongLetters.push(letter);
  }

  updateDisplay();

  if (!guessedWord.includes("_")) {
    message.textContent = "🎉 You won! The word was: " + selectedWord;
  }

  if (wrongLetters.length >= 6) {
    message.textContent = "💀 Game over! The word was: " + selectedWord;
  }
});

restartBtn.addEventListener("click", () => {
  selectedWord = words[Math.floor(Math.random() * words.length)];
  guessedWord = Array(selectedWord.length).fill("_");
  wrongLetters = [];
  message.textContent = "";
  updateDisplay();
});

updateDisplay();