function checkAnswer() {
    const correctAnswer = "4";
    const selected = document.querySelector('input[name="quiz"]:checked');
    const feedbackEl = document.getElementById("feedback");

    if (!selected) {
        feedbackEl.textContent = "Please select an answer.";
        feedbackEl.style.color = "#dc3545"; // red
        return;
    }

    const userAnswer = selected.value;

    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = "Correct! Well done.";
        feedbackEl.style.color = "#28a745"; // green
    } else {
        feedbackEl.textContent = "That's incorrect. Try again!";
        feedbackEl.style.color = "#dc3545"; // red
    }
}

// Attach event listener to the button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
