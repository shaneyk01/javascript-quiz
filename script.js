const introPage = document.getElementById("introPage");
const beginButton = document.getElementById("beginButton");

beginButton.onclick = () => {
  introPage.style.display = "none";
  startScreen.style.display = "block";
};





const quiz = [
    {
    question: "What is the correct syntax to declare a variable in javascript?",
    choices: ["let myVariable", "let = myVariable", "let my Variable", "myVariable let"],
    correct: "let myVariable"
  },
  {
    question: "Which array method adds an item to the end of an array?",
    choices: ["unshift()", "pop()", "push()", "shift()", "slice()"],
    correct: "push()"
  },
  
  {
    question: "how do you write a conditional statement in javascript?",
    choices: ["if (condition) {}", "if condition {}", "if {condition}", "if (condition) then {}", "if (condition) else {}"],
    correct: "if (condition) {}"
  },
  
  {
    question: "Which loop will execute at least once, even if the condition is false?",
    choices: ["for loop", "while loop", "do...while loop", "foreach loop", "loop()"],
    correct: "do...while loop"
  },
  {
    question: "How do you create an array in JavaScript?",
    choices: ["var arr = []", "var.arr = ()", "var arr = {}", "var arr =<>"],
    correct: "var arr = []"
  },
];


let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");
const quizContainer = document.getElementById("quizContainer");
const questionBox = document.getElementById("questionBox");
const choicesBox = document.getElementById("choicesBox");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");

startButton.onclick = () => {
  startScreen.style.display = "none";
  quizContainer.style.display = "block";
  loadQuestion();
};

function loadQuestion() {
  const current = quiz[currentQuestionIndex];
  questionBox.textContent = current.question;
  choicesBox.innerHTML = "";
  feedback.textContent = "";
  nextButton.disabled = true;
  answerSelected = false;
  nextButton.textContent = currentQuestionIndex === quiz.length - 1 ? "Show Results" : "Next Question";

  current.choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.className = "choiceBtn";
    button.onclick = () => selectAnswer(choice, button);
    choicesBox.appendChild(button);
  });
}
function selectAnswer(selectedChoice, buttonElement) {
  if (answerSelected) return;
  answerSelected = true;

  const correct = quiz[currentQuestionIndex].correct;
  const allButtons = document.querySelectorAll(".choiceBtn");

  allButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    } else if (btn === buttonElement && selectedChoice !== correct) {
      btn.classList.add("incorrect");
    }
  });

  if (selectedChoice === correct) {
    score++;
    feedback.textContent = "Correct!";
    feedback.style.color = "lime";
  } else {
    feedback.textContent = ` Incorrect. Correct answer: ${correct}`;
    feedback.style.color = "red";
  }

  nextButton.disabled = false;
}


nextButton.onclick = () => handleNext();

function handleNext() {
  if (currentQuestionIndex < quiz.length - 1) {
    currentQuestionIndex++;
    loadQuestion();
  } else {
    showResults();
  }
}


function showResults() {
  questionBox.textContent = "Quiz Complete!";
  choicesBox.innerHTML = "";
  feedback.textContent = `Your score: ${score} / ${quiz.length}`;
  feedback.style.color = "#00ffff";
  nextButton.style.display = "none";

  const restartBtn = document.createElement("button");
  restartBtn.textContent = "Restart Quiz";
  restartBtn.onclick = restartQuiz;
  choicesBox.appendChild(restartBtn);
}


function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answerSelected = false;
    nextButton.style.display = "inline-block";
    nextButton.textContent = "Next Question";
    nextButton.disabled = true;
    feedback.textContent = "";
    loadQuestion();
}



