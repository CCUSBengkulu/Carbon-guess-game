document.addEventListener('DOMContentLoaded', () => {
    const activityQuestion = document.getElementById('activity-question');
    const userGuessInput = document.getElementById('user-guess');
    const checkButton = document.getElementById('check-button');
    const nextButton = document.getElementById('next-button');
    const messageDisplay = document.getElementById('message');
    const correctAnswerDisplay = document.getElementById('correct-answer');
    const explanationDisplay = document.getElementById('explanation');
    const scoreDisplay = document.getElementById('score');
    const totalGuessesDisplay = document.getElementById('total-guesses');
    const correctGuessesDisplay = document.getElementById('correct-guesses');

    let currentQuestionIndex = 0;
    let score = 0;
    let totalGuesses = 0;
    let correctGuesses = 0;

    // Question and answer data (in grams of CO2)
    // These figures are estimates and can vary.
    // It's important to include a disclaimer that data may differ.
    const questions = [
        {
            question: "How many grams of CO2 are generated from 1 hour of Instagram scrolling?",
            answer: 10, // Estimate: 10 grams of CO2
            explanation: "One hour of Instagram scrolling is estimated to generate around 10 grams of CO2. This comes from the energy used by your device, the internet network, and Instagram's servers."
        },
        {
            question: "How many grams of CO2 are generated from uploading 1 photo to social media?",
            answer: 0.1, // Estimate: 0.1 grams of CO2
            explanation: "Uploading a single photo might seem small, but every data transfer requires energy. The estimate is around 0.1 grams of CO2 per photo."
        },
        {
            question: "How many grams of CO2 are generated from watching a 1-hour HD YouTube video?",
            answer: 100, // Estimate: 100 grams of CO2
            explanation: "Streaming video, especially in high quality, is one of the most energy-intensive digital activities. One hour of HD video can amount to 100 grams of CO2 or more."
        },
        {
            question: "How many grams of CO2 are generated from a 1-hour video call (e.g., Zoom/WhatsApp Video)?",
            answer: 150, // Estimate: 150 grams of CO2
            explanation: "Video calls require constant two-way data transfer, making them quite energy-consuming. The estimate is around 150 grams of CO2 per hour."
        },
        {
            question: "How many grams of CO2 are generated from sending 100 emails (without large attachments)?",
            answer: 40, // Estimate: 40 grams of CO2
            explanation: "Although not social media, email is part of the digital footprint. Sending 100 emails without large attachments can generate about 40 grams of CO2."
        }
    ];

    function loadQuestion() {
        if (currentQuestionIndex < questions.length) {
            const currentQ = questions[currentQuestionIndex];
            activityQuestion.textContent = currentQ.question;
            userGuessInput.value = '';
            messageDisplay.textContent = '';
            correctAnswerDisplay.style.display = 'none';
            explanationDisplay.style.display = 'none';
            checkButton.style.display = 'inline-block';
            nextButton.style.display = 'none';
            userGuessInput.disabled = false;
        } else {
            // Game over
            activityQuestion.textContent = "Game Over! Thanks for playing.";
            userGuessInput.style.display = 'none';
            checkButton.style.display = 'none';
            nextButton.style.display = 'none';
            messageDisplay.textContent = `Your final score: ${score} out of ${questions.length} questions.`;
            correctAnswerDisplay.style.display = 'none';
            explanationDisplay.style.display = 'none';
        }
    }

    function updateScoreDisplay() {
        scoreDisplay.textContent = score;
        totalGuessesDisplay.textContent = totalGuesses;
        correctGuessesDisplay.textContent = correctGuesses;
    }

    checkButton.addEventListener('click', () => {
        const userGuess = parseFloat(userGuessInput.value);
        const currentQ = questions[currentQuestionIndex];
        const actualAnswer = currentQ.answer;

        if (isNaN(userGuess)) {
            messageDisplay.textContent = "Please enter a valid number.";
            messageDisplay.style.color = '#dc3545';
            return;
        }

        totalGuesses++;
        userGuessInput.disabled = true; // Disable input after guessing

        // Scoring logic: The closer the guess, the higher the score.
        // You can adjust this tolerance range.
        const difference = Math.abs(userGuess - actualAnswer);
        let points = 0;

        if (difference === 0) {
            messageDisplay.textContent = "Your guess is EXACTLY RIGHT! Amazing!";
            messageDisplay.style.color = '#28a745';
            points = 10; // Perfect score
            correctGuesses++;
        } else if (difference <= actualAnswer * 0.1) { // Within 10% of the answer
            messageDisplay.textContent = "Very close! Your guess is almost correct.";
            messageDisplay.style.color = '#ffc107'; // Yellow
            points = 5;
        } else if (difference <= actualAnswer * 0.3) { // Within 30% of the answer
            messageDisplay.textContent = "Quite close! You're doing well.";
            messageDisplay.style.color = '#17a2b8'; // Light blue
            points = 2;
        } else {
            messageDisplay.textContent = "Way off! Don't give up.";
            messageDisplay.style.color = '#dc3545'; // Red
            points = 0;
        }

        score += points;

        correctAnswerDisplay.textContent = `The actual answer: ${actualAnswer} grams of CO2`;
        correctAnswerDisplay.style.display = 'block';
        explanationDisplay.textContent = currentQ.explanation;
        explanationDisplay.style.display = 'block';

        checkButton.style.display = 'none';
        nextButton.style.display = 'inline-block';

        updateScoreDisplay();
    });

    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        loadQuestion();
    });

    // Initialize the game when the page loads
    loadQuestion();
    updateScoreDisplay();
});