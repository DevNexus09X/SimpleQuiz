
const questions = [
    {
        question: "What is the capital of India?",
        answers: ["Chennai", "Mumbai", "New Delhi", "Kolkata"],
        correct: "New Delhi"
    },
    {
        question: "Which language is used for web styling?",
        answers: ["HTML", "CSS", "Python", "Java"],
        correct: "CSS"
    },
    {
        question: "How many days are there in a week?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        question: "Which is a JavaScript file extension?",
        answers: [".html", ".css", ".js", ".py"],
        correct: ".js"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Jupiter", "Venus"],
        correct: "Mars"
    },
    {
        question: "Which is the largest ocean?",
        answers: ["Indian", "Atlantic", "Pacific", "Arctic"],
        correct: "Pacific"
    },
    {
        question: "What is 10 x 5?",
        answers: ["15", "50", "100", "25"],
        correct: "50"
    },
    {
        question: "Which animal is called the King of the Jungle?",
        answers: ["Tiger", "Elephant", "Lion", "Leopard"],
        correct: "Lion"
    },
    {
        question: "Which gas do plants absorb?",
        answers: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        correct: "Carbon dioxide"
    },
    {
        question: "How many colors are there in a rainbow?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
let answered = false;
let quizQuestions = [];

function shuffleQuestions() {
    let shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    quizQuestions = shuffled.slice(0, 5);
}

function startTimer() {
    clearInterval(timer);

    timeLeft = 15;

    document.getElementById("timer").innerText =
        "Time: " + timeLeft;

    timer = setInterval(function() {
        timeLeft--;

        document.getElementById("timer").innerText =
            "Time: " + timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            answered = true;

            document.getElementById("result").innerText =
                "Time's Up!";

            showCorrectAnswer();
        }
    }, 1000);
}

function showQuestion() {
    answered = false;

    const q = quizQuestions[currentQuestion];

    document.getElementById("question").innerText =
        (currentQuestion + 1) + ". " + q.question;

    document.getElementById("result").innerText = "";

    document.getElementById("score").innerText =
        "Question " + (currentQuestion + 1) +
        " / " + quizQuestions.length;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach(function(answer) {
        const button = document.createElement("button");

        button.innerText = answer;

        button.onclick = function() {
            checkAnswer(answer);
        };

        answersDiv.appendChild(button);
    });

    startTimer();
}

function showCorrectAnswer() {
    const correct = quizQuestions[currentQuestion].correct;

    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach(function(button) {
        button.disabled = true;

        if (button.innerText === correct) {
            button.style.background = "green";
            button.style.color = "white";
        }
    });
}

function checkAnswer(answer) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const correct = quizQuestions[currentQuestion].correct;

    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach(function(button) {
        button.disabled = true;

        if (button.innerText === correct) {
            button.style.background = "green";
            button.style.color = "white";
        }

        if (button.innerText === answer && answer !== correct) {
            button.style.background = "red";
            button.style.color = "white";
        }
    });

    if (answer === correct) {
        score++;

        document.getElementById("result").innerText =
            "Correct Answer!";
    } else {
        document.getElementById("result").innerText =
            "Wrong Answer!";
    }
}

function nextQuestion() {
    if (!answered) {
        document.getElementById("result").innerText =
            "Please select an answer or wait for the timer!";
        return;
    }

    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showFinalScore();
    }
}

function showFinalScore() {
    clearInterval(timer);

    document.querySelector(".quiz-container").innerHTML =
        "<h1>Quiz Completed!</h1>" +
        "<h2>Your Score: " + score + " / " +
        quizQuestions.length + "</h2>" +
        "<button onclick='restartQuiz()'>Restart Quiz</button>";
}

function restartQuiz() {
    clearInterval(timer);

    currentQuestion = 0;
    score = 0;

    shuffleQuestions();

    document.querySelector(".quiz-container").innerHTML =
        '<h1>Simple Quiz</h1>' +
        '<h3 id="timer">Time: 15</h3>' +
        '<h2 id="question">Question</h2>' +
        '<div id="answers"></div>' +
        '<p id="result"></p>' +
        '<button id="nextBtn" onclick="nextQuestion()">Next</button>' +
        '<h3 id="score"></h3>';

    showQuestion();
}

// First time quiz open
shuffleQuestions();
showQuestion();
