const questions = [
  {
    question: "Что из перечисленного не является конфетой РотФронт?",
    answers: [
      { text: "Москвичка;", correct: false },
      { text: "Барбарис;", correct: false },
      { text: "Лимончики;", correct: false },
      { text: "Мишка на Севере;", correct: true }
    ],
    type: "choice"
  },
  {
    question: "В каком году основали фабрику РотФронт?",
    answers: [
      { text: "1865", correct: false },
      { text: "1826", correct: true },
      { text: "1901", correct: false },
      { text: "1877", correct: false }
    ],
    type: "choice"
  },
  {
    question: "Какой логотип у РотФронт?",
    answers: [
      { text: "Красно-оранжевый с белыми буквами", correct: true },
      { text: "Бело-оранжевый с чёрными буквами", correct: false },
      { text: "Красно-синий с белыми буквами", correct: false },
      { text: "Красно-серый с чёрными буквами", correct: false }
    ],
    type: "choice"
  },
  {
    question: "Из чего сделан фантик для знаменитой конфеты из арахисовой пасты?",
    answers: [
      { text: "Пергамент", correct: true },
      { text: "Фольга", correct: false },
      { text: "Пластик", correct: false },
      { text: "Картон", correct: false }
    ],
    type: "choice"
  },
  {
    question: "Запишите, кто основал фабрику",
    correctAnswer: "Купцы Леновы",
    type: "input"
  }
];

const startBtn = document.getElementById('start-btn');
const startContainer = document.getElementById('start-container');
const questionContainer = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const inputContainer = document.getElementById('input-container');
const inputAnswer = document.getElementById('input-answer');
const submitAnswerBtn = document.getElementById('submit-answer');
const feedbackElement = document.getElementById('feedback');
const resultContainer = document.getElementById('result-container');
const scoreElement = document.getElementById('score');
const resultMessageElement = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');
const timerElement = document.getElementById('timer');

let currentQuestionIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 10;
let questionLocked = false; 

restartBtn.style.display = 'none';
resultContainer.style.display = 'none';


function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  timerElement.textContent = `Время: ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `Время: ${timeLeft}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      if (questionLocked) return;
      questionLocked = true;

      const question = questions[currentQuestionIndex];

      if (question.type === 'choice') {
        feedbackElement.textContent = 'Время вышло!';
        const allButtons = answersElement.querySelectorAll('button');
        allButtons.forEach(btn => btn.classList.add('disabled-button'));
        const correctButton = Array.from(allButtons).find(btn =>
          question.answers[Array.from(allButtons).indexOf(btn)].correct
        );
        if (correctButton) correctButton.classList.add('correct-button');
        setTimeout(nextQuestion, 1200);
      } else {
        feedbackElement.textContent = `Время вышло! Правильный ответ: ${question.correctAnswer}`;
        setTimeout(nextQuestion, 1200);
      }
    }
  }, 1000);
}


startBtn.onclick = startQuiz;
restartBtn.onclick = restartQuiz;

function startQuiz() {
  startContainer.style.display = 'none';
  restartBtn.style.display = 'none';
  resultContainer.style.display = 'none';
  questionContainer.style.display = 'block';
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function restartQuiz() {
  clearInterval(timer);
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.style.display = 'none';
  startContainer.style.display = 'block';
  inputAnswer.value = '';
  feedbackElement.textContent = '';
  timerElement.textContent = '';
}


function showQuestion() {
  questionLocked = false;
  feedbackElement.textContent = '';

  const question = questions[currentQuestionIndex];
  questionElement.textContent = question.question;

  if (question.type === 'choice') {
    answersElement.innerHTML = '';
    answersElement.style.display = 'block';
    inputContainer.style.display = 'none';

    question.answers.forEach(answer => {
      const button = document.createElement('button');
      button.textContent = answer.text;
      button.addEventListener('click', () => {
        if (questionLocked) return;
        questionLocked = true;
        clearInterval(timer);

        const allButtons = answersElement.querySelectorAll('button');
        allButtons.forEach(btn => btn.classList.add('disabled-button'));

        selectAnswer(!!answer.correct, button, question);
      });
      answersElement.appendChild(button);
    });

  } else { 
    answersElement.innerHTML = '';
    answersElement.style.display = 'none';
    inputContainer.style.display = 'block';
    inputAnswer.value = '';

   
    submitAnswerBtn.onclick = () => {
      if (questionLocked) return;
      questionLocked = true;
      clearInterval(timer);
      handleSubmitAnswer();
    };
  }


  startTimer();
}


function selectAnswer(isCorrect, button, question) {
  const allButtons = answersElement.querySelectorAll('button');

  if (isCorrect) {
    feedbackElement.textContent = 'Гуд';
    score++;
    if (button) button.classList.add('correct-button');
  } else {
    if (button) button.classList.add('incorrect-button');
    feedbackElement.textContent = 'Отнюдь!';
    const correctButton = Array.from(allButtons).find(btn =>
      question.answers[Array.from(allButtons).indexOf(btn)].correct
    );
    if (correctButton) correctButton.classList.add('correct-button');
  }

  allButtons.forEach(btn => btn.classList.add('disabled-button'));
  setTimeout(nextQuestion, 1000);
}

function handleSubmitAnswer() {
  const question = questions[currentQuestionIndex];
  const value = inputAnswer.value.trim().toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')
    .replace(/\s+/g, ' ');

  if (!value) {
    inputAnswer.style.borderColor = 'red';
    feedbackElement.textContent = 'Хотели одурачить нас?!';
 
    questionLocked = false; 
    startTimer(); 
    return;
  } else {
    inputAnswer.style.borderColor = '';
    checkInputAnswer(question.correctAnswer, value);
  }
}

function checkInputAnswer(correctAnswer, userValue) {
  const cleanCorrect = correctAnswer.trim().toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')
    .replace(/\s+/g, ' ');

  if (userValue === cleanCorrect) {
    feedbackElement.textContent = 'Гуд!';
    score++;
  } else {
    feedbackElement.textContent = `Отнюдь! Правильный ответ: ${correctAnswer}`;
  }

  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  clearInterval(timer);
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionContainer.style.display = 'none';
  resultContainer.style.display = 'block';
  restartBtn.style.display = 'block';
  timerElement.textContent = '';

  const percentage = Math.round((score / questions.length) * 100);
  scoreElement.textContent = `Вы ответили правильно на ${score} из ${questions.length} вопросов. (${percentage}%)`;

  if (percentage >= 80) {
    resultMessageElement.textContent = 'Отличный результат! Вы эксперт по РотФронт.';
  } else if (percentage >= 50) {
    resultMessageElement.textContent = 'Нехило, но не тру фан!';
  } else {
    resultMessageElement.textContent = 'Вы на карандаше...';
  }
}