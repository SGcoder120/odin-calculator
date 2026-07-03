let operand1 = "";
let operand2 = "";
let currentOperator = "";

let opStack = [];

function operate(op1, op2, currOp) {
    switch (currOp) {
        case "+":
            return op1 + op2;
            break;
        case "-":
            return op1 - op2;
            break;
        case "*":
            return op1 * op2;
            break;
        case "/":
            return op1 / op2;
            break;
    }
}

document.querySelector(".seven-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "7";
});

document.querySelector(".eight-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "8";
});

document.querySelector(".nine-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "9";
});

document.querySelector(".four-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "4";
});

document.querySelector(".five-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "5";
});

document.querySelector(".six-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "6";
});

document.querySelector(".one-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "1";
});

document.querySelector(".two-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "2";
});

document.querySelector(".three-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "3";
});

document.querySelector(".zero-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "0";
});

document.querySelector(".decimal-button").addEventListener("click", (e) => {
    if (!document.querySelector(".display").textContent.includes(".")) {
        document.querySelector(".display").textContent += ".";
    }
});

document.querySelector(".add-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "+";
});

document.querySelector(".subtract-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "-";
});

document.querySelector(".multiply-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "*";
});

document.querySelector(".divide-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent += "/";
});

document.querySelector(".equals-button").addEventListener("click", (e) => {
    // operate(operand1, operand2, currentOperator);
    let ans = eval(document.querySelector(".display").textContent);
    document.querySelector(".display").textContent = ans;
});

document.querySelector(".clear-button").addEventListener("click", (e) => {
    document.querySelector(".display").textContent = "";
});

document.querySelector(".backspace-button").addEventListener("click", (e) => {
    let newText = document.querySelector(".display").textContent.slice(0, -1);
    document.querySelector(".display").textContent = newText;
});
