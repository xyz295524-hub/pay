let current = "";
let operator = "";
let firstValue = "";

function append(num) {
    if (current === "0") current = "";
    current += num;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("display").innerText = current || "0";
}

function clearAll() {
    current = "";
    operator = "";
    firstValue = "";
    updateDisplay();
}

function toggleSign() {
    if (current) {
        current = (parseFloat(current) * -1).toString();
        updateDisplay();
    }
}

function percent() {
    if (current) {
        current = (parseFloat(current) / 100).toString();
        updateDisplay();
    }
}

function setOperator(op) {
    if (!current) return;
    firstValue = current;
    operator = op;
    current = "";
}

function calculate() {
    if (!firstValue || !current || !operator) return;

    let result = eval(firstValue + operator + current);

    sessionStorage.setItem("calcResult", result);
    window.location.href = "plan.html";
}
