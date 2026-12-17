
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. GET THE SELECTED SUBJECT
    // =================================

    const urlParams = new URLSearchParams(window.location.search);
    const selectedSubject = urlParams.get("subject");

    // Get the selected subject's data
    const currentQuiz = window.quizData[selectedSubject];

    // =================================
    // 2. GET HTML ELEMENTS
    // =================================

    const subjectTitle = document.getElementById("subject-title");
    const questionCount = document.getElementById("question-count");
    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");

    const difficulty = document.getElementById("difficulty");
    const progressText = document.getElementById("progress-text");
    const progressPercent = document.getElementById("progress-percent");
    const progressFill = document.getElementById("progress-fill");

    const previousBtn = document.getElementById("previous-btn");
    const nextBtn = document.getElementById("next-btn");
    const submitBtn = document.getElementById("submit-btn");
    const quizMessage = document.getElementById("quiz-message");

    // =================================
    // 3. CHECK WHETHER SUBJECT EXISTS
    // =================================

    if (!currentQuiz) {
        subjectTitle.textContent = "Subject Not Found";
        quizMessage.textContent = "Please return to the subjects page and select a valid subject.";
        document.getElementById("quiz-box").style.display = "none";
        return;
    }

    const questions = currentQuiz.questions;
    const totalQuestions = questions.length;

    subjectTitle.textContent = currentQuiz.title + " Quiz";
    questionCount.textContent = totalQuestions + " Questions";

    // =================================
    // 4. QUIZ VARIABLES
    // =================================

    let currentQuestion = 0;

    let userAnswers = new Array(totalQuestions).fill(null);

    // =================================
    // 5. DISPLAY QUESTION
    // =================================

    function displayQuestion() {

        const question = questions[currentQuestion];

        questionText.textContent = question.question;

        difficulty.textContent = "Difficulty: " + question.difficulty;

        progressText.textContent =
            "Question " + (currentQuestion + 1) + " of " + totalQuestions;

        const percentage =
            Math.round(((currentQuestion + 1) / totalQuestions) * 100);

        progressPercent.textContent = percentage + "%";
        progressFill.style.width = percentage + "%";

        // Remove old options
        optionsContainer.innerHTML = "";

        // Create four answer options
        question.options.forEach(function (option, index) {

            const label = document.createElement("label");
            label.className = "option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "answer";
            radio.value = index;

            if (userAnswers[currentQuestion] === index) {
                radio.checked = true;
            }

            radio.addEventListener("change", function () {
                userAnswers[currentQuestion] = index;
                quizMessage.textContent = "";
            });

            label.appendChild(radio);
            label.appendChild(document.createTextNode(option));

            optionsContainer.appendChild(label);

        });

        // Previous button
        previousBtn.disabled = currentQuestion === 0;

        // Next button
        nextBtn.disabled = currentQuestion === totalQuestions - 1;

        // Show submit button only on final question
        submitBtn.style.display =
            currentQuestion === totalQuestions - 1 ? "inline-block" : "none";

    }

    // =================================
    // 6. PREVIOUS QUESTION
    // =================================

    previousBtn.addEventListener("click", function () {

        if (currentQuestion > 0) {
            currentQuestion--;
            displayQuestion();
        }

    });

    // =================================
    // 7. NEXT QUESTION
    // =================================

    nextBtn.addEventListener("click", function () {

        if (currentQuestion < totalQuestions - 1) {

            if (userAnswers[currentQuestion] === null) {
                quizMessage.textContent = "Please select an answer before continuing.";
                return;
            }

            currentQuestion++;
            displayQuestion();
            quizMessage.textContent = "";

        }

    });

    // =================================
    // 8. SUBMIT QUIZ
    // =================================

    submitBtn.addEventListener("click", function () {

        // Check that every question has been answered
        const unanswered = userAnswers.some(function (answer) {
            return answer === null;
        });

        if (unanswered) {
            quizMessage.textContent =
                "Please answer all questions before submitting.";
            return;
        }

        let score = 0;

        questions.forEach(function (question, index) {

            if (userAnswers[index] === question.answer) {
                score++;
            }

        });

        const percentage = Math.round((score / totalQuestions) * 100);

        const quizResult = {
            subject: currentQuiz.title,
            score: score,
            total: totalQuestions,
            percentage: percentage,
            date: new Date().toLocaleString()
        };

        // Save result in browser storage
        let savedScores = JSON.parse(
            localStorage.getItem("quizScores")
        ) || [];

        savedScores.push(quizResult);

        localStorage.setItem(
            "quizScores",
            JSON.stringify(savedScores)
        );

        // Redirect to scores page
        window.location.href = "scores.html";

    });

    // =================================
    // 9. SHOW THE FIRST QUESTION
    // =================================

    displayQuestion();

});

