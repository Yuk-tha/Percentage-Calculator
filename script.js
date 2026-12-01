
// Get form elements
const percentageForm = document.getElementById("percentage-form");
const whatPercentForm = document.getElementById("what-percent-form");
const increaseForm = document.getElementById("increase-form");
const decreaseForm = document.getElementById("decrease-form");

// Get result elements
const percentageOutput = document.getElementById("percentage-output");
const whatPercentOutput = document.getElementById("what-percent-output");
const increaseOutput = document.getElementById("increase-output");
const decreaseOutput = document.getElementById("decrease-output");

// Format calculation results
function formatResult(value) {
    return Number(value.toFixed(2)).toLocaleString("en-IN");
}

// Display a result
function displayResult(element, value, suffix = "") {
    element.textContent = `${formatResult(value)}${suffix}`;
}

// Validate number inputs
function getValidNumbers(form) {
    const inputs = form.querySelectorAll("input");

    const values = Array.from(inputs).map(input => input.value.trim());

    if (values.some(value => value === "")) {
        return null;
    }

    const numbers = values.map(Number);

    if (numbers.some(number => !Number.isFinite(number))) {
        return null;
    }

    return numbers;
}

// Display an error message
function showError(element, message) {
    element.textContent = message;
}

// 1. Percentage of a Number
percentageForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const values = getValidNumbers(percentageForm);

    if (!values) {
        showError(percentageOutput, "Please enter valid numbers.");
        return;
    }

    const [percentage, number] = values;

    const result = (percentage / 100) * number;

    displayResult(percentageOutput, result);

});

// 2. What Percentage?
whatPercentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const values = getValidNumbers(whatPercentForm);

    if (!values) {
        showError(whatPercentOutput, "Please enter valid numbers.");
        return;
    }

    const [part, whole] = values;

    if (whole === 0) {
        showError(whatPercentOutput, "Total value cannot be zero.");
        return;
    }

    const result = (part / whole) * 100;

    displayResult(whatPercentOutput, result, "%");

});

// 3. Percentage Increase
increaseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const values = getValidNumbers(increaseForm);

    if (!values) {
        showError(increaseOutput, "Please enter valid numbers.");
        return;
    }

    const [original, newValue] = values;

    if (original <= 0) {
        showError(increaseOutput, "Original value must be greater than zero.");
        return;
    }

    if (newValue < original) {
        showError(increaseOutput, "New value is lower. This is a decrease.");
        return;
    }

    const result = ((newValue - original) / original) * 100;

    displayResult(increaseOutput, result, "%");

});

// 4. Percentage Decrease
decreaseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const values = getValidNumbers(decreaseForm);

    if (!values) {
        showError(decreaseOutput, "Please enter valid numbers.");
        return;
    }

    const [original, newValue] = values;

    if (original <= 0) {
        showError(decreaseOutput, "Original value must be greater than zero.");
        return;
    }

    if (newValue > original) {
        showError(decreaseOutput, "New value is higher. This is an increase.");
        return;
    }

    const result = ((original - newValue) / original) * 100;

    displayResult(decreaseOutput, result, "%");

});

// Clear previous result when users edit inputs
document.querySelectorAll(".calculator-card input").forEach(input => {
    input.addEventListener("input", function () {
        const output = this.closest(".calculator-card")
            .querySelector(".result-box h3");

        output.textContent = "—";
    });
});
