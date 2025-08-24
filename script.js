// ✅ Shuffle helper
function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

let questions = [
  {
    question: "What is the capital of India?",
    answers: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    correct: "Delhi"
  },
  {
    question: "Who is the current Prime Minister of India?",
    answers: ["Narendra Modi", "Rahul Gandhi", "Manmohan Singh", "Amit Shah"],
    correct: "Narendra Modi"
  },
  {
    question: "Which is the national animal of India?",
    answers: ["Lion", "Tiger", "Elephant", "Peacock"],
    correct: "Tiger"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Venus", "Jupiter"],
    correct: "Mars"
  },
  {
    question: "Who invented the light bulb?",
    answers: ["Albert Einstein", "Thomas Edison", "Isaac Newton", "Nikola Tesla"],
    correct: "Thomas Edison"
  },
  {
    question: "What is the national bird of India?",
    answers: ["Crow", "Peacock", "Sparrow", "Parrot"],
    correct: "Peacock"
  },
  {
    question: "Which is the largest ocean in the world?",
    answers: ["Indian Ocean", "Pacific Ocean", "Atlantic Ocean", "Arctic Ocean"],
    correct: "Pacific Ocean"
  },
  {
    question: "Who is called the Father of Computer?",
    answers: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"],
    correct: "Charles Babbage"
  },
  {
    question: "Which gas do humans need to survive?",
    answers: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    correct: "Oxygen"
  },
  {
    question: "Which festival is known as the Festival of Lights?",
    answers: ["Holi", "Diwali", "Pongal", "Eid"],
    correct: "Diwali"
  },
  {
    question: "How many continents are there in the world?",
    answers: ["5", "6", "7", "8"],
    correct: "7"
  },
  {
    question: "What is the currency of Japan?",
    answers: ["Yen", "Dollar", "Euro", "Won"],
    correct: "Yen"
  },
  {
    question: "Which is the smallest planet in our Solar System?",
    answers: ["Mercury", "Mars", "Pluto", "Venus"],
    correct: "Mercury"
  },
  {
    question: "Who is known as the Missile Man of India?",
    answers: ["Dr. APJ Abdul Kalam", "Vikram Sarabhai", "Homi Bhabha", "Ratan Tata"],
    correct: "Dr. APJ Abdul Kalam"
  },
  {
    question: "Which is the national game of India?",
    answers: ["Cricket", "Football", "Hockey", "Kabaddi"],
    correct: "Hockey"
  },
  {
    question: "Which is the largest country in the world by area?",
    answers: ["China", "Russia", "USA", "Canada"],
    correct: "Russia"
  },
  {
    question: "How many players are there in a cricket team?",
    answers: ["9", "10", "11", "12"],
    correct: "11"
  },
  {
    question: "Which planet is closest to the Sun?",
    answers: ["Venus", "Mercury", "Earth", "Mars"],
    correct: "Mercury"
  },
  {
    question: "Which is the national flower of India?",
    answers: ["Rose", "Lotus", "Sunflower", "Jasmine"],
    correct: "Lotus"
  },
  {
    question: "Who wrote the Indian National Anthem?",
    answers: ["Rabindranath Tagore", "Bankim Chandra", "Subhash Chandra Bose", "Mahatma Gandhi"],
    correct: "Rabindranath Tagore"
  }
];

// ✅ Shuffle questions at the start
questions = shuffleArray(questions);

let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 10;

const qEl = document.getElementById("question");
const ansEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.textContent = `⏳ Time Left: ${timeLeft}s`;
  timer = setInterval(updateTimer, 1000);

  let q = questions[currentQ];
  qEl.textContent = q.question;
  ansEl.innerHTML = "";

  // ✅ Shuffle answers
  let answersShuffled = shuffleArray([...q.answers]);

  answersShuffled.forEach(ans => {
    let btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = () => checkAnswer(ans);
    ansEl.appendChild(btn);
  });

  updateProgress();
}

function updateTimer() {
  timeLeft--;
  timerEl.textContent = `⏳ Time Left: ${timeLeft}s`;
  if (timeLeft <= 0) {
    clearInterval(timer);
    lockAnswers();
  }
}

function checkAnswer(selected) {
  clearInterval(timer);
  let correct = questions[currentQ].correct;
  let buttons = ansEl.querySelectorAll("button");
  buttons.forEach(btn => {
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    } else if (btn.textContent === selected) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });
  if (selected === correct) score++;
}

function lockAnswers() {
  let correct = questions[currentQ].correct;
  let buttons = ansEl.querySelectorAll("button");
  buttons.forEach(btn => {
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });
}

nextBtn.onclick = () => {
  clearInterval(timer);
  currentQ++;
  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  clearInterval(timer);
  let percentage = Math.round((score / questions.length) * 100);
  let feedback = "";

  if (percentage >= 90) {
    feedback = "🔥 Super! Excellent Work!";
  } else if (percentage >= 70) {
    feedback = "😃 Great Job!";
  } else if (percentage >= 50) {
    feedback = "🙂 Good Try!";
  } else {
    feedback = "😅 Need Practice!";
  }

  qEl.textContent = `🎉 Quiz Over!`;
  ansEl.innerHTML = `Your Score: <b>${score}/${questions.length}</b><br>Percentage: <b>${percentage}%</b><br>${feedback}`;
  timerEl.textContent = "";
  nextBtn.style.display = "none";
  restartBtn.style.display = "block";
  progressBar.style.width = "100%";
}

restartBtn.onclick = () => {
  questions = shuffleArray(questions); // shuffle again
  currentQ = 0;
  score = 0;
  nextBtn.style.display = "block";
  restartBtn.style.display = "none";
  loadQuestion();
};

function updateProgress() {
  let progress = ((currentQ) / questions.length) * 100;
  progressBar.style.width = progress + "%";
}

loadQuestion();
