const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentValue = "";
let previousValue = "";
let operator = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
  display.textContent = value;
}

function appendDigit(digit) {
  if (shouldResetDisplay) {
    currentValue = "";
    shouldResetDisplay = false;
  }

  if (digit === "." && currentValue.includes(".")) return;
  if (currentValue === "0" && digit !== ".") {
    currentValue = digit;
  } else {
    currentValue += digit;
  }
  updateDisplay(currentValue || "0");
}

function chooseOperator(nextOperator) {
  if (operator !== null && !shouldResetDisplay) {
    compute();
  }
  operator = nextOperator;
  previousValue = currentValue || previousValue;
  shouldResetDisplay = true;
}

function compute() {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      result = current === 0 ? "Error" : prev / current;
      break;
    default:
      return;
  }

  currentValue = String(result);
  operator = null;
  previousValue = "";
  updateDisplay(currentValue);
  shouldResetDisplay = true;
}

function clearAll() {
  currentValue = "";
  previousValue = "";
  operator = null;
  shouldResetDisplay = false;
  updateDisplay("0");
}

function deleteLast() {
  if (shouldResetDisplay) {
    clearAll();
    return;
  }
  currentValue = currentValue.slice(0, -1);
  updateDisplay(currentValue || "0");
}

function applyPercent() {
  const current = parseFloat(currentValue);
  if (isNaN(current)) return;
  currentValue = String(current / 100);
  updateDisplay(currentValue);
}

function handleButtonClick(event) {
  const action = event.target.dataset.action;
  const value = event.target.dataset.value;

  switch (action) {
    case "digit":
      appendDigit(value);
      break;
    case "operator":
      chooseOperator(value);
      break;
    case "calculate":
      compute();
      break;
    case "clear":
      clearAll();
      break;
    case "delete":
      deleteLast();
      break;
    case "percent":
      applyPercent();
      break;
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", handleButtonClick);
});

window.addEventListener("keydown", (event) => {
  const { key } = event;
  if (key >= "0" && key <= "9") {
    appendDigit(key);
    return;
  }

  if (key === ".") {
    appendDigit(key);
    return;
  }

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    chooseOperator(key);
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    compute();
    return;
  }

  if (key === "Backspace") {
    deleteLast();
    return;
  }

  if (key.toLowerCase() === "c") {
    clearAll();
    return;
  }

  if (key === "%") {
    applyPercent();
  }
});
