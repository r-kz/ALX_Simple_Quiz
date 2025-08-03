// Arithmetic functions
function add(n1, n2) {
    return n1 + n2;
}

function subtract(n1, n2) {
    return n1 - n2;
}

function multiply(n1, n2) {
    return n1 * n2;
}

function divide(n1, n2) {
    if (n2 === 0) {
        return null; // signal divide by zero
    }
    return n1 / n2;
}

// Helper to get input values as numbers (default to 0)
function getInputs() {
    const number1 = parseFloat(document.getElementById("number1").value);
    const number2 = parseFloat(document.getElementById("number2").value);
    return [
        isNaN(number1) ? 0 : number1,
        isNaN(number2) ? 0 : number2
    ];
}

function displayResult(value) {
    const resultSpan = document.getElementById("calculation-result");
    resultSpan.textContent = value;
}

function displayError(msg) {
    const errDiv = document.getElementById("error-message");
    errDiv.textContent = msg;
}

function clearError() {
    displayError("");
}

// Event wiring
document.getElementById("add").addEventListener("click", function () {
    clearError();
    const [n1, n2] = getInputs();
    const res = add(n1, n2);
    displayResult(res);
});

document.getElementById("subtract").addEventListener("click", function () {
    clearError();
    const [n1, n2] = getInputs();
    const res = subtract(n1, n2);
    displayResult(res);
});

document.getElementById("multiply").addEventListener("click", function () {
    clearError();
    const [n1, n2] = getInputs();
    const res = multiply(n1, n2);
    displayResult(res);
});

document.getElementById("divide").addEventListener("click", function () {
    clearError();
    const [n1, n2] = getInputs();
    const res = divide(n1, n2);
    if (res === null) {
        displayError("Cannot divide by zero.");
        displayResult("—");
    } else {
        displayResult(res);
    }
});
