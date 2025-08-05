const winAudio = document.getElementById("winAudio");
const loseAudio = document.getElementById("loseAudio");
const drawAudio = document.getElementById("drawAudio");
winAudio.volume = 0.5;
loseAudio.volume = 0.5;
drawAudio.volume = 0.5;
const playerChoiseWindow = document.getElementById("playerChoiseWindow");
const botChoiseWindow = document.getElementById("botChoiseWindow");
const resultElement = document.getElementById("result");
const botChoiceDiv = document.getElementById("botChoice");
const playerChoiceDiv = document.querySelector(".playerChoise");
const body = document.body;
const buttonContainer = document.getElementById("buttonContainer");
const choices = {
  "🪨": "камень",
  "✂️": "ножницы",
  "📄": "бумага",
};
const emojiMap = {
  камень: "🪨",
  ножницы: "✂️",
  бумага: "📄",
};
function playSound(audioElement) {
  audioElement.currentTime = 0;
  audioElement.play();
}
function getRandomChoice() {
  const choices = ["камень", "ножницы", "бумага"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}
function determineWinner(playerChoice, botChoice) {
  if (playerChoice === botChoice) return "ничья";
  if (
    (playerChoice === "камень" && botChoice === "ножницы") ||
    (playerChoice === "ножницы" && botChoice === "бумага") ||
    (playerChoice === "бумага" && botChoice === "камень")
  ) {
    return "выиграл игрок";
  } else {
    return "выиграл компьютер";
  }
}
function resetGame() {
  botChoiceDiv.classList.remove("win-border", "lose-border", "draw-border");
  playerChoiceDiv.classList.remove("win-border", "lose-border", "draw-border");
  playerChoiseWindow.textContent = "";
  botChoiseWindow.textContent = "";
  document.getElementById("resultModal").classList.remove("show");
  document.querySelector(".mainConteiner").classList.remove("blurred");
  buttonContainer.classList.remove("disabled");
}
function play(playerEmoji) {
  buttonContainer.classList.add("disabled");
  const playerChoice = choices[playerEmoji];
  const botChoice = getRandomChoice();
  playerChoiseWindow.textContent = playerEmoji;
  botChoiseWindow.textContent = emojiMap[botChoice];
  const result = determineWinner(playerChoice, botChoice);
  const resultModal = document.getElementById("resultModal");
  resultModal.textContent = result;
  botChoiceDiv.classList.remove("win-border", "lose-border", "draw-border");
  playerChoiceDiv.classList.remove("win-border", "lose-border", "draw-border");
  document.querySelector(".mainConteiner").classList.remove("blurred");
  if (result === "выиграл игрок") {
    resultModal.style.color = "green";
    playerChoiceDiv.classList.add("win-border");
    botChoiceDiv.classList.add("lose-border");
    playSound(winAudio);
  } else if (result === "выиграл компьютер") {
    resultModal.style.color = "red";
    playerChoiceDiv.classList.add("lose-border");
    botChoiceDiv.classList.add("win-border");
    playSound(loseAudio);
  } else {
    resultModal.style.color = "blue";
    playerChoiceDiv.classList.add("draw-border");
    botChoiceDiv.classList.add("draw-border");
    playSound(drawAudio);
  }
  setTimeout(() => {
    resultModal.classList.add("show");
    document.querySelector(".mainConteiner").classList.add("blurred");
  }, 1500);
  setTimeout(resetGame, 4500);
}
