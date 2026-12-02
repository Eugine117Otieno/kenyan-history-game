
const questions = [
    {
        question: "In which year did Kenya gain independence?",
        answers: ["1952", "1960", "1963", "1965"],
        correct: 2
    },
    {
        question: "Who became Kenya's first Prime Minister at independence?",
        answers: ["Daniel arap Moi", "Jomo Kenyatta", "Tom Mboya", "Oginga Odinga"],
        correct: 1
    },
    {
        question: "What was the Mau Mau movement fighting against?",
        answers: ["Portuguese rule", "German rule", "British colonial rule", "Italian rule"],
        correct: 2
    },
    {
        question: "In which year did the Mau Mau uprising begin?",
        answers: ["1945", "1952", "1963", "1970"],
        correct: 1
    },
    {
        question: "Which railway played an important role in colonial Kenya?",
        answers: ["Kenya-Somalia Railway", "Lamu Railway", "Kenya-Uganda Railway", "Nairobi-Mombasa Express"],
        correct: 2
    },
    {
        question: "Who was Kenya's first President?",
        answers: ["Jomo Kenyatta", "Mwai Kibaki", "Daniel arap Moi", "Uhuru Kenyatta"],
        correct: 0
    },
    {
        question: "On which date did Kenya become a republic?",
        answers: ["1 June 1963", "12 December 1963", "12 December 1964", "20 October 1964"],
        correct: 2
    },
    {
        question: "Who was the famous Mau Mau freedom fighter known as Field Marshal?",
        answers: ["Tom Mboya", "Dedan Kimathi", "Harry Thuku", "Jaramogi Oginga Odinga"],
        correct: 1
    },
    {
        question: "Which group of Kenyan leaders was arrested in 1952 and tried at Kapenguria?",
        answers: ["The Kapenguria Six", "The Nairobi Seven", "The Freedom Eight", "The Kenya Five"],
        correct: 0
    },
    {
        question: "Which Kenyan national holiday is celebrated on 20 October?",
        answers: ["Jamhuri Day", "Madaraka Day", "Labour Day", "Mashujaa Day"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let streak = 0;
let bestStreak = 0;
let timeLeft = 20;
let timer;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const questionNumberElement = document.getElementById("question-number");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");

function startGame() {
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    streak = 0;
    bestStreak = 0;

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    answered = false;
    timeLeft = 20;

    nextButton.disabled = true;
    feedbackElement.textContent = "";
    timerElement.textContent = timeLeft;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    questionNumberElement.textContent =
        `${currentQuestion + 1}/${questions.length}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answersElement.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeOut();
        }
    }, 1000);
}

function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === q.correct) {
        selectedButton.classList.add("correct");

        score += 10;
        correctAnswers++;
        streak++;

        if (streak > bestStreak) {
            bestStreak = streak;
        }

        feedbackElement.textContent = "✅ Correct! +10 points";
    } else {
        selectedButton.classList.add("wrong");
        buttons[q.correct].classList.add("correct");

        wrongAnswers++;
        streak = 0;

        feedbackElement.textContent =
            "❌ Incorrect! The correct answer is " +
            q.answers[q.correct];
    }

    scoreElement.textContent = score;
    nextButton.disabled = false;
}

function timeOut() {
    if (answered) return;

    answered = true;
    wrongAnswers++;
    streak = 0;

    const q = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    buttons[q.correct].classList.add("correct");

    feedbackElement.textContent =
        "⏰ Time is up! Correct answer: " +
        q.answers[q.correct];

    nextButton.disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= questions.length) {
        endGame();
    } else {
        showQuestion();
    }
}

function endGame() {
    clearInterval(timer);

    sessionStorage.setItem("historyScore", score);
    sessionStorage.setItem("historyCorrect", correctAnswers);
    sessionStorage.setItem("historyWrong", wrongAnswers);
    sessionStorage.setItem("historyBestStreak", bestStreak);

    window.location.href = "results.html";
}

nextButton.addEventListener("click", nextQuestion);

startGame();
