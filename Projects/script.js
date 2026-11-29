
// Quiz Questions
const questions = [
    {
        question: "Which is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        answer: 1
    },
    {
        question: "Who is known as the Father of Computers?",
        options: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"],
        answer: 0
    },
    {
        question: "Which language is used for web page styling?",
        options: ["HTML", "Java", "CSS", "Python"],
        answer: 2
    },
    {
        question: "How many days are there in a leap year?",
        options: ["365", "366", "364", "360"],
        answer: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Jupiter", "Mars"],
        answer: 3
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: 2
    },
    {
        question: "Who invented the telephone?",
        options: ["Alexander Graham Bell", "Newton", "Einstein", "Edison"],
        answer: 0
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "What is the full form of CPU?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which data type stores true or false values in JavaScript?",
        options: ["String", "Number", "Boolean", "Array"],
        answer: 2
    }
];

// Selecting HTML Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");

const questionNumber = document.getElementById("question-number");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const scoreElement = document.getElementById("score");
const percentageElement = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");

// Quiz Variables
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

// Start Quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

// Display Question
function showQuestion() {

    clearInterval(timer);

    timeLeft = 15;

    nextBtn.disabled = true;
    nextBtn.textContent = currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next Question";

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    timerElement.textContent = `Time: ${timeLeft}s`;

    optionsContainer.innerHTML = "";

    // Creating Answer Buttons
    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        optionsContainer.appendChild(button);
    });

    startTimer();
}

// Timer Function
function startTimer() {

    timer = setInterval(() => {

        timeLeft--;

        timerElement.textContent = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {

            clearInterval(timer);

            // Disable all options when time is over
            const buttons =
                document.querySelectorAll(".option-btn");

            buttons.forEach(button => {
                button.disabled = true;
            });

            nextBtn.disabled = false;
        }

    }, 1000);
}

// Select Answer
function selectAnswer(selectedIndex, selectedButton) {

    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].answer;

    const buttons =
        document.querySelectorAll(".option-btn");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }

    });

    if (selectedIndex === correctAnswer) {

        score++;

    } else {

        selectedButton.classList.add("wrong");

    }

    nextBtn.disabled = false;
}

// Next Question
nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});

// Display Result
function showResult() {

    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage =
        (score / questions.length) * 100;

    scoreElement.textContent =
        `${score}/${questions.length}`;

    percentageElement.textContent =
        `Your Score: ${percentage}%`;

    if (percentage >= 80) {

        resultMessage.textContent = "Excellent Performance!";

    } else if (percentage >= 50) {

        resultMessage.textContent = "Good Job! Keep Practicing.";

    } else {

        resultMessage.textContent = "Keep Learning and Try Again!";

    }

}

// Restart Quiz
restartBtn.addEventListener("click", startQuiz);
