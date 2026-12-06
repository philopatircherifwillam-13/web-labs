function add (a, b){
  sum = a+b 
  return sum   
}

function subtract (a, b){
    sub = a-b 
    return sub
}

function multiply (a, b){
    mul = a*b
    return mul
}

function division (a, b){
    div = a/b
    return div
}

const display = document.getElementById("display");
const buttonsContainer = document.querySelector(".buttons");

const operations = {
    add: add,
    subtract: subtract,
    multiply: multiply,
    divide: division
};

let currentInput = "0";
let previousInput = null;
let operator = null;
let lastOperator = null;
let lastOperand = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function formatResult(value) {
    if (!Number.isFinite(value)) {
        return "Error";
    }
    return parseFloat(value.toPrecision(12)).toString();
}

function resetState() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    lastOperator = null;
    lastOperand = null;
    shouldResetDisplay = false;
}

function calculate(firstStr, secondStr, op) {
    const fn = operations[op];
    if (!fn) {
        return secondStr;
    }
    const result = fn(parseFloat(firstStr), parseFloat(secondStr));
    return formatResult(result);
}

function handleValue(value) {
    if (currentInput === "Error") {
        resetState();
    }

    if (shouldResetDisplay) {
        if (value === ".") {
            currentInput = "0.";
        } else if (value === "00") {
            currentInput = "0";
        } else {
            currentInput = value;
        }
        shouldResetDisplay = false;
        updateDisplay();
        return;
    }

    if (value === ".") {
        if (!currentInput.includes(".")) {
            currentInput += ".";
        }
    } else if (value === "00") {
        if (currentInput !== "0") {
            currentInput += "00";
        }
    } else if (currentInput === "0") {
        currentInput = value;
    } else {
        currentInput += value;
    }

    updateDisplay();
}

function handleOperator(nextOperator) {
    if (currentInput === "Error") {
        resetState();
        updateDisplay();
        return;
    }

    if (operator !== null && !shouldResetDisplay) {
        currentInput = calculate(previousInput, currentInput, operator);
        updateDisplay();
        if (currentInput === "Error") {
            previousInput = null;
            operator = null;
            shouldResetDisplay = true;
            return;
        }
    }

    previousInput = currentInput;
    operator = nextOperator;
    lastOperator = null;
    lastOperand = null;
    shouldResetDisplay = true;
}

function handleEquals() {
    if (currentInput === "Error") {
        resetState();
        updateDisplay();
        return;
    }

    if (operator !== null && previousInput !== null) {
        const operand = currentInput;
        currentInput = calculate(previousInput, operand, operator);
        if (currentInput === "Error") {
            lastOperator = null;
            lastOperand = null;
        } else {
            lastOperator = operator;
            lastOperand = operand;
        }
        previousInput = null;
        operator = null;
        shouldResetDisplay = true;
        updateDisplay();
        return;
    }

    if (lastOperator !== null && lastOperand !== null) {
        currentInput = calculate(currentInput, lastOperand, lastOperator);
        if (currentInput === "Error") {
            lastOperator = null;
            lastOperand = null;
        }
        shouldResetDisplay = true;
        updateDisplay();
    }
}

function handlePercent() {
    if (currentInput === "Error") {
        resetState();
        updateDisplay();
        return;
    }

    currentInput = formatResult(division(parseFloat(currentInput), 100));
    updateDisplay();
}

function handleClear() {
    resetState();
    updateDisplay();
}

function handleAction(action) {
    if (action === "clear") {
        handleClear();
    } else if (action === "percent") {
        handlePercent();
    } else if (action === "equals") {
        handleEquals();
    } else if (operations[action]) {
        handleOperator(action);
    }
}

buttonsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    if (button.dataset.value !== undefined) {
        handleValue(button.dataset.value);
    } else if (button.dataset.action !== undefined) {
        handleAction(button.dataset.action);
    }
});

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === ".") {
        handleValue(key);
    } else if (key === "+") {
        handleAction("add");
    } else if (key === "-") {
        handleAction("subtract");
    } else if (key === "*" || key.toLowerCase() === "x") {
        handleAction("multiply");
    } else if (key === "/") {
        event.preventDefault();
        handleAction("divide");
    } else if (key === "%") {
        handleAction("percent");
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleAction("equals");
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        handleAction("clear");
    } else if (key === "Backspace" && !shouldResetDisplay && currentInput !== "Error") {
        currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
        updateDisplay();
    }
});
