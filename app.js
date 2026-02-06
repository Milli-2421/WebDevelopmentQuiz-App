let quizzes = [];
let activeQuiz = null;

function quizData() {

    const data = localStorage.getItem("differentQuizzes");

    if (data) return JSON.parse(data);

    const myQuizzes = [
        {
            id: "geo",
            title: "Geography",
            description: "Try your knowledge on geography",

            questions: [
                {
                    text: "What is the largest country in Europe?",
                    options: ["Germany", "France", "Sweden", "Russia"],
                    correctAnsweIndex: 3
                },
                {
                    text: "What is the largest country in Africa?",
                    options: ["Eritrea", "Nigeria", "Algeria", "Sudan"],
                    correctAnsweIndex: 2
                },
                {
                    text: "What is the largest country in Asia?",
                    options: ["China", "India", "Mongolia", "Russia"],
                    correctAnsweIndex: 3
                },
                {
                    text: "What is the largest country in North America?",
                    options: ["United States", "Canada", "Mexico", "Greenland"],
                    correctAnsweIndex: 1
                },
                {
                    text: "What is the largest country in South America?",
                    options: ["Argentina", "Colombia", "Brazil", "Peru"],
                    correctAnsweIndex: 2
                },

            ]
        },

        {
            id: "math",
            title: "MATHS",
            description: "Find out how good you are on math by starting thi quiz.",

            questions: [
                {
                    text: "What is 15 - 3?",
                    options: ["6", "12", "13", "9"],
                    correctAnsweIndex: 1
                },

                {
                    text: "What is 6 * 4?",
                    options: ["18", "20", "22", "24"],
                    correctAnsweIndex: 3
                },
                {
                    text: "What is 20/5?",
                    options: ["2", "3", "4", "5"],
                    correctAnsweIndex: 2
                },
                {
                    text: "What is 9 * 7?",
                    options: ["73", "72", "16", "63"],
                    correctAnsweIndex: 0
                },
                {
                    text: "What is 12 * 2?",
                    options: ["20", "22", "24", "26"],
                    correctAnsweIndex: 3
                }
            ]
        },

        {
            id: "history",
            title: "HISTORY",
            description: "History explores what happend in the past. Test your knowledge of history. ",

            questions: [
                {
                    text: "Who was the first President of the United States?",
                    options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"],
                    correctAnsweIndex: 1
                },

                {
                    text: "Which ancient civilization built the pyramids?",
                    options: ["Romans", "Greeks", "Egyptians", "Mayans"],
                    correctAnsweIndex: 2
                },
                {
                    text: "Who was the first man to walk on the Moon?",
                    options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"],
                    correctAnsweIndex: 2
                },
                {
                    text: "Which wall fell in 1989, symbolizing the end of the Cold War?",
                    options: ["Great Wall of China", "Berlin Wall", "Hadrian's Wall", "Iron Curtain"],
                    correctAnsweIndex: 1
                },
                {
                    text: "Who discovered America in 1492?",
                    options: ["Vasco da Gama", "Christopher Columbus", "Marco Polo", "Ferdinand Magellan"],
                    correctAnsweIndex: 1
                }

            ]
        },

        {
            id: "SPORT",
            title: "SPORT",
            description: "How well do you know sports? Take the quiz!",

            questions: [
                {
                    text: "How many players are on the field in a football team?",
                    options: ["9", "10", "11", "12"],
                    correctAnsweIndex: 2
                },
                {
                    text: "Which sport uses a bat and a ball?",
                    options: ["Football", "Basketball", "Tennis", "Baseball"],
                    correctIndex: 3
                },
                {
                    text: "Which country hosted the 2022 world cup?",
                    options: ["Brazil", "Argentina", "France", "England"],
                    correctIndex: 1
                },

                {
                    text: "Which sport is Michael Jordan famous for?",
                    options: ["Baseball", "Basketball", "Tennis", "Football"],
                    correctIndex: 1
                },
                {
                    text: "How many rings are there on the Olympic flag?",
                    options: ["4", "5", "6", "7"],
                    correctIndex: 1
                }
            ]
        }
    ];
    localStorage.setItem("differentQuizzes", JSON.stringify(myQuizzes));
    return myQuizzes;
}


function renderQuizLists(quizzes) {

    const quizList = document.querySelector("#QuizList");
    quizList.innerHTML = "";

    quizzes.forEach((quiz) => {
        const quizCard = document.createElement("div");
        quizCard.className = "QuizCard";

        const quizTitle = document.createElement("h3")
        quizTitle.textContent = quiz.title;

        const quizDesc = document.createElement("p")
        quizDesc.textContent = quiz.description;

        const btn = document.createElement("button");
        btn.className = "StartQuiz";
        btn.type = "button";
        btn.textContent = "Start";
        btn.addEventListener("click", () => {
            startQuiz(quiz.id);
        });

        quizCard.appendChild(quizTitle);
        quizCard.appendChild(quizDesc);
        quizCard.appendChild(btn);
        quizList.appendChild(quizCard);
    });
}

function findQuiz(quizID) {
    return quizzes.find((q) => q.id === quizID) || null;
}

function renderQuizView(choosedQuiz) {

    const titelElement = document.querySelector("#QuizTitle");
    titelElement.textContent = choosedQuiz.title;

    const questionContainer = document.querySelector("#QuestionContainer");
    questionContainer.innerHTML = "";

    choosedQuiz.questions.forEach((question, index) => {

        const questionBlock = document.createElement("div");
        questionBlock.className = "QuestionBlock";

        const questionText = document.createElement("p");
        questionText.className = "QuestionText"

        questionText.textContent = `${index + 1}  ${question.text}`;
        questionBlock.appendChild(questionText);

        question.options.forEach((optionText, optionIndex) => {

            const optionLabel = document.createElement("label");
            optionLabel.className = "AnswerOptions";

            const optionInput = document.createElement("input");
            optionInput.type = "radio";
            optionInput.name = `question-${index}`;
            optionInput.value = String(optionIndex)

            const span = document.createElement("span");
            span.textContent = optionText;

            optionLabel.appendChild(optionInput);
            optionLabel.appendChild(span);
            questionBlock.appendChild(optionLabel);
        });

        questionContainer.appendChild(questionBlock);
    });
}

function startQuiz(quizID) {
    activeQuiz = quizID;

    const quiz = findQuiz(activeQuiz);
    if (!quiz) {
        alert("Quiz not found");
        return;
    }
    document.querySelector("#StartView").hidden = true;
    document.querySelector("#QuizView").hidden = false;
    document.querySelector("#ResultView").hidden = true;

    renderQuizView(quiz);
}

function goToStart() {

    document.querySelector("#StartView").hidden = false;
    document.querySelector("#QuizView").hidden = true;
    document.querySelector("#ResultView").hidden = true;

    activeQuiz = null;
}


function grade() {
    const quiz = findQuiz(activeQuiz);
    if (!quiz) {
        alert("Quiz not found");
        return;
    }

    let score = 0;

    for (let i = 0; i < quiz.questions.length; i++) {
        const checkning = document.querySelector(`input[name="question-${i}"]:checked`);

        if (!checkning) {

            alert("please Answer all questions");
            return;
        }


        const useranswerIndex = Number(checkning.value);
        const correctIndex = quiz.questions[i].correctAnsweIndex;

        if (useranswerIndex === correctIndex) {
            score++;
        }

    }
    const totalResult = quiz.questions.length;
    document.querySelector("#ResultText").textContent = `Your result is ${score}/${totalResult}`;

    document.querySelector("#StartView").hidden = true;
    document.querySelector("#QuizView").hidden = true;
    document.querySelector("#ResultView").hidden = false;

}

function tryAgainQuiz() {
    if (!activeQuiz) return;

    const quiz = findQuiz(activeQuiz);
    if (!quiz) return;


    document.querySelector("#StartView").hidden = true;
    document.querySelector("#QuizView").hidden = false;
    document.querySelector("#ResultView").hidden = true;

    renderQuizView(quiz);
}

function initApp() {
    document.querySelector("#StartView").hidden = false;
    document.querySelector("#QuizView").hidden = true;
    document.querySelector("#ResultView").hidden = true;

    quizzes = quizData();
    renderQuizLists(quizzes);

    const backBtn = document.querySelector("#BackToStart");

    if (backBtn) {
        backBtn.addEventListener("click", goToStart);
    }

    const submitQuiz = document.querySelector("#SubmitQuiz");
    if (submitQuiz) {
        submitQuiz.addEventListener("click", grade)
    }

    const toStartView = document.querySelector("#ToStart");
    if (toStartView) {
        toStartView.addEventListener("click", goToStart)
    }

    const tryAgain = document.querySelector("#Retry");
    if (tryAgain) {
        tryAgain.addEventListener("click", tryAgainQuiz);
    }
}

document.addEventListener("DOMContentLoaded", initApp)

