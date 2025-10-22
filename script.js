const quizData = [
  { question: "How often do you have trouble falling asleep?", options: ["Never", "Sometimes", "Often", "Always"], score: [0, 2, 4, 5] },
  { question: "Do you use your phone before bed?", options: ["No", "Yes, less than 30 min", "Yes, more than 30 min"], score: [0, 2, 4] },
  { question: "How do you feel when you wake up?", options: ["Rested", "Tired", "Very tired"], score: [0, 3, 5] },
  { question: "Do you consume caffeine after 6PM?", options: ["No", "Sometimes", "Yes"], score: [0, 2, 4] },
  { question: "Do you feel anxious at night?", options: ["Never", "Sometimes", "Often"], score: [0, 3, 5] },
];

let currentQuestion = 0;
let totalScore = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

document.getElementById("startQuiz").addEventListener("click", () => {
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
  showQuestion();
});

function showQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "option";
    btn.addEventListener("click", () => {
      totalScore += q.score[index];
      nextQuestion();
    });
    optionsEl.appendChild(btn);
  });
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  let message = "";
  if (totalScore <= 5) message = "You’re doing great! Your sleep is healthy.";
  else if (totalScore <= 12) message = "You may have mild insomnia. Try relaxing before bed.";
  else message = "You likely have severe insomnia. Consider seeking help.";

  resultEl.innerHTML = `<h3>Your Sleep Score: ${totalScore}</h3><p>${message}</p>`;
  document.getElementById("quizContainer").style.display = "none";
}
