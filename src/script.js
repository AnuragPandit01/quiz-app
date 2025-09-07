document.addEventListener('DOMContentLoaded', function() {
  const quizContainer = document.getElementById('quiz-container');
  const questionContainer = document.getElementById('question-container');
  const questionText = document.getElementById('question-text');
  const choicesList = document.getElementById('choices-list');
  const nextButton = document.getElementById('next-btn');
  const resultContainer = document.getElementById('result-container');
  const startBtn = document.getElementById('start-btn');
  const restartBtn = document.getElementById('restart-btn');
  const scoreDisplay = document.getElementById('score');

  const questions = [
    {
      question: "Which language is primarily used for web development?",
      choices: ["Python", "C++", "JavaScript", "Java"],
      answer: "JavaScript"
    },
    {
      question: "What does HTML stand for?",
      choices: ["Hyper Text Markup Language", "High Task Machine Learning", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "Which of the following is a JavaScript framework?",
      choices: ["Django", "Flask", "React", "Laravel"],
      answer: "React"
    },
    {
      question: "What is the default port number for HTTP?",
      choices: ["20", "22", "80", "443"],
      answer: "80"
    },
    {
      question: "Which data structure works on FIFO principle?",
      choices: ["Stack", "Queue", "Tree", "Graph"],
      answer: "Queue"
    },
    {
      question: "Which keyword is used to declare a constant in JavaScript?",
      choices: ["let", "var", "const", "final"],
      answer: "const"
    },
    {
      question: "What does CSS stand for?",
      choices: ["Cascading Style Sheets", "Computer Style Syntax", "Creative Style System", "Colorful Style Sheets"],
      answer: "Cascading Style Sheets"
    },
    {
      question: "Which SQL command is used to fetch data from a database?",
      choices: ["SELECT", "INSERT", "UPDATE", "DELETE"],
      answer: "SELECT"
    },
    {
      question: "Which company developed the Java programming language?",
      choices: ["Microsoft", "Sun Microsystems", "IBM", "Google"],
      answer: "Sun Microsystems"
    },
    {
      question: "What is the output of 2 + '2' in JavaScript?",
      choices: ["4", "22", "NaN", "Error"],
      answer: "22"
    }
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  startBtn.addEventListener('click', startQuiz);

  nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('hidden');
    startQuiz();
  });

  function startQuiz() {
    startBtn.classList.add('hidden');
    resultContainer.classList.add('hidden');
    questionContainer.classList.remove('hidden');
    showQuestion();
  }

  function showQuestion() {
    nextButton.classList.add('hidden');
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = ''; // Clear previous choices

    questions[currentQuestionIndex].choices.forEach(choice => {
      const li = document.createElement('li');

      // White glowing cards for choices
      li.className =
        "w-full px-5 py-4 bg-transparent text-white rounded-xl text-lg font-semibold cursor-pointer " +
        "shadow-[0_0_12px_rgba(255,255,255,0.9)] hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,1)] " +
        "transition-transform duration-300 flex items-center justify-between";

      li.innerHTML = `${choice} <i class="fa-regular fa-circle text-gray-400"></i>`;

      // Add click event
      li.addEventListener('click', () => selectAnswer(choice, li));
      choicesList.appendChild(li);
    });
  }

  function selectAnswer(choice, liElement) {
    const correctAnswer = questions[currentQuestionIndex].answer;

    // Disable all options after first selection
    Array.from(choicesList.children).forEach(li => {
      li.classList.add("pointer-events-none", "opacity-70");
    });

    if (choice === correctAnswer) {
      // Correct Answer
      liElement.className =
        "w-full px-5 py-4 rounded-xl text-lg font-bold flex items-center justify-between " +
        "bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.9)]";
      liElement.innerHTML = `${choice} <i class="fa-solid fa-circle-check"></i>`;
      score++;
    } else {
      //  Wrong Answer
      liElement.className =
        "w-full px-5 py-4 rounded-xl text-lg font-bold flex items-center justify-between " +
        "bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.9)]";
      liElement.innerHTML = `${choice} <i class="fa-solid fa-circle-xmark"></i>`;

      // Highlight the correct one automatically
      Array.from(choicesList.children).forEach(li => {
        if (li.textContent.includes(correctAnswer)) {
          li.className =
            "w-full px-5 py-4 rounded-xl text-lg font-bold flex items-center justify-between " +
            "bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.9)]";
          li.innerHTML = `${correctAnswer} <i class="fa-solid fa-circle-check"></i>`;
        }
      });
    }

    // Show "Next Question" button
    nextButton.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    scoreDisplay.textContent = `Your Score: ${score} / ${questions.length}`;
    restartBtn.classList.remove('hidden');

    // Fire confetti 🎉
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  }
});
