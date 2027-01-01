import { roundsData } from "./data.js";

// Global scores
let team1Score = 0;
let team2Score = 0;

const cards = document.querySelectorAll('.card');
const dataset = roundsData;

let currentRound = 0;
let currentRoundScore = 0;
let wrongCount = 0;

let dingSFX = new Audio('./assets/sound/ding.mp3');

function initialize() {
  loadQuestion(dataset[currentRound]);

  // Click event for each card
  cards.forEach(card => {
    card.addEventListener('click', () => toggleCard(card))
  })
}

function toggleCard(card) {
  {
    let correctSFX = new Audio('./assets/sound/correct.wav');

    card.classList.toggle('flipped');
    const points = parseInt(card.dataset.points);

    if (card.classList.contains('flipped')) {
      currentRoundScore += points;
      correctSFX.play();
    } else {
      currentRoundScore -= points;
    }

    updateScoreDisplay();
  }
}

function loadQuestion(data) {
  let questionElement = document.getElementById('question');
  questionElement.textContent = data.question;

  data.answers.forEach((answer, index) => {
    if (cards[index]) {
      const card = cards[index];
      const backSpans = card.querySelectorAll('.card-back span');
      const rank = card.querySelector('.rank');

      // Check if the answer has data
      const hasAnswer = answer.text != null && answer.text.trim() !== '';

      if (hasAnswer) {
        backSpans[0].textContent = answer.text;
        backSpans[1].textContent = answer.points;
        rank.textContent = index + 1;

        card.dataset.points = answer.points;
        card.style.visibility = 'visible';
      } else {
        // Clear card if there is no answer
        backSpans[0].textContent = '';
        backSpans[1].textContent = '';
        rank.textContent = '';

        delete card.dataset.points;
        card.style.visibility = 'hidden';
      }
    }
  });
}

function updateScoreDisplay() {
  document.querySelector('.team1-score').textContent = team1Score;
  document.querySelector('.team2-score').textContent = team2Score;
  document.querySelector('.round-score').textContent = currentRoundScore;
}

function doublePoints() {
  currentRoundScore *= 2;
  updateScoreDisplay();
}

function triplePoints() {
  currentRoundScore *= 3;
  updateScoreDisplay();
}

// Add event listeners to buttons
document.getElementById('team1-add').addEventListener('click', addScoreToTeam1);
document.getElementById('team2-add').addEventListener('click', addScoreToTeam2);
document.getElementById('wrong-answer').addEventListener('click', wrongAnswer);
document.getElementById('reset-x').addEventListener('click', resetX);
document.getElementById('next-round').addEventListener('click', nextRound);
document.getElementById('reset-round').addEventListener('click', resetRound);
document.getElementById('reset-game').addEventListener('click', resetGame);
document.getElementById('get-points').addEventListener('click', winSFX);
document.getElementById('double-points').addEventListener('click', doublePoints);
document.getElementById('triple-points').addEventListener('click', triplePoints);
document.getElementById('theme-sound').addEventListener('click', themeSFX);

function resetX() {
  wrongCount = 0;
}

function winSFX() {
  let getPointsSFX = new Audio("./assets/sound/get-points.wav");
  getPointsSFX.play();
}

function themeSFX() {
  let themeSound = new Audio("./assets/sound/theme.wav");
  themeSound.play();
}

function addScoreToTeam1() {
  dingSFX.play();
  team1Score += currentRoundScore;
  currentRoundScore = 0;
  updateScoreDisplay();
}

function addScoreToTeam2() {
  dingSFX.play();
  team2Score += currentRoundScore;
  currentRoundScore = 0;
  updateScoreDisplay();
}

function nextRound() {
  currentRound++;

  if (currentRound >= dataset.length) {
    currentRound = 0; // or stop the game / show a message
    alert("End of Game")
  }

  resetRound();

  // Load next question
  loadQuestion(dataset[currentRound]);
}

function resetRound() {
  // Reset flipped cards
  cards.forEach(card => card.classList.remove('flipped'));

  //Reset currentRoundScore
  currentRoundScore = 0;
  updateScoreDisplay();
}

function resetGame() {
  resetRound();

  team1Score = 0;
  team2Score = 0;

  updateScoreDisplay();

  // Load first question
  currentRound = 0;
  loadQuestion(dataset[currentRound]);
}

function wrongAnswer() {
  let wrongSFX = new Audio('./assets/sound/wrong.wav');
  wrongSFX.play();

  wrongCount++;

  let wrongElement = document.getElementById('wrong-x');
  let wrongElement2 = document.getElementById('wrong-x2');
  let wrongElement3 = document.getElementById('wrong-x3');

  if (wrongCount == 1) {
    wrongElement.style.display = "block";
  }
  else if (wrongCount == 2) {
    wrongElement.style.display = "block";
    wrongElement2.style.display = "block";
  }
  else if (wrongCount == 3) {
    wrongCount = 0; // Reset
    wrongElement.style.display = "block";
    wrongElement2.style.display = "block";
    wrongElement3.style.display = "block";
  }

  // whats the else block ?

  setTimeout(() => {
    wrongElement.style.display = "none";
    wrongElement2.style.display = "none";
    wrongElement3.style.display = "none";
  }, 1300); // flashes for 1 second

}

document.addEventListener('DOMContentLoaded', initialize);