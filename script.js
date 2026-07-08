const display = document.querySelector(".display");

let displayValue = "0";
let storedValue = null;
let pendingOperator = null;
let waitingForSecondValue = false;
let overwriteNextInput = false;

function updateDisplay(value) {
    displayValue = String(value);
    display.textContent = displayValue;
}

function clearAll() {
    storedValue = null;
    pendingOperator = null;
    waitingForSecondValue = false;
    overwriteNextInput = false;
    updateDisplay("0");
}

function appendDigit(digit) {
    if (overwriteNextInput) {
        updateDisplay(digit);
        overwriteNextInput = false;
        return;
    }

    if (waitingForSecondValue) {
        updateDisplay(digit);
        waitingForSecondValue = false;
        return;
    }

    if (displayValue === "0") {
        updateDisplay(digit);
    } else {
        updateDisplay(displayValue + digit);
    }
}

function appendDecimal() {
    if (overwriteNextInput) {
        updateDisplay("0.");
        overwriteNextInput = false;
        return;
    }

    if (waitingForSecondValue) {
        updateDisplay("0.");
        waitingForSecondValue = false;
        return;
    }

    if (!displayValue.includes(".")) {
        const nextValue = displayValue === "0" ? "0." : displayValue + ".";
        updateDisplay(nextValue);
    }
}

function performCalculation() {
    if (storedValue === null || pendingOperator === null) {
        return;
    }

    const left = Number(storedValue);
    const right = Number(displayValue);
    let result;

    switch (pendingOperator) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = right === 0 ? "Error" : left / right;
            break;
        default:
            return;
    }

    storedValue = result;
    pendingOperator = null;
    waitingForSecondValue = true;
    overwriteNextInput = true;
    updateDisplay(result);
}

function chooseOperator(nextOperator) {
    if (pendingOperator && !waitingForSecondValue) {
        performCalculation();
        storedValue = displayValue;
        pendingOperator = nextOperator;
        waitingForSecondValue = true;
        overwriteNextInput = false;
        return;
    }

    if (pendingOperator && waitingForSecondValue) {
        pendingOperator = nextOperator;
        return;
    }

    storedValue = displayValue;
    pendingOperator = nextOperator;
    waitingForSecondValue = true;
    overwriteNextInput = false;
}

function backspace() {

    if (displayValue.length <= 1) {
        updateDisplay("0");
    } else {
        updateDisplay(displayValue.slice(0, -1));
    }
}

function attachNumberButton(selector, digit) {
    document.querySelector(selector).addEventListener("click", () => appendDigit(digit));
}

attachNumberButton(".zero-button", "0");
attachNumberButton(".one-button", "1");
attachNumberButton(".two-button", "2");
attachNumberButton(".three-button", "3");
attachNumberButton(".four-button", "4");
attachNumberButton(".five-button", "5");
attachNumberButton(".six-button", "6");
attachNumberButton(".seven-button", "7");
attachNumberButton(".eight-button", "8");
attachNumberButton(".nine-button", "9");

document.querySelector(".decimal-button").addEventListener("click", appendDecimal);
document.querySelector(".clear-button").addEventListener("click", clearAll);
document.querySelector(".backspace-button").addEventListener("click", backspace);

document.querySelector(".add-button").addEventListener("click", () => chooseOperator("+"));
document.querySelector(".subtract-button").addEventListener("click", () => chooseOperator("-"));
document.querySelector(".multiply-button").addEventListener("click", () => chooseOperator("*"));
document.querySelector(".divide-button").addEventListener("click", () => chooseOperator("/"));

document.querySelectorAll(".equals-button, .equal-button").forEach((button) => {
    button.addEventListener("click", performCalculation);
});

updateDisplay("0");

