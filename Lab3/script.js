// DOM Elements
const display = document.getElementById('display');
const expression = document.getElementById('expression');
const numberBtns = document.querySelectorAll('[data-number]');
const operatorBtns = document.querySelectorAll('[data-operator]');
const clearBtn = document.querySelector('[data-action="clear"]');
const decimalBtn = document.querySelector('[data-action="decimal"]');
const equalsBtn = document.querySelector('[data-action="equals"]');
const percentBtn = document.querySelector('[data-action="percent"]');
const toggleSignBtn = document.querySelector('[data-action="toggle-sign"]');

// State Variables
let currentValue = '0';
let previousValue = null;
let operator = null;
let waitingForOperand = false;
let expressionText = '';

// Update Display
function updateDisplay() {
    const value = parseFloat(currentValue);
    if (currentValue.length > 9) {
        display.textContent = value.toExponential(5);
    } else {
        display.textContent = currentValue;
    }
    expression.textContent = expressionText;
}

// Get operator symbol
function getOperatorSymbol(op) {
    const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    return symbols[op] || op;
}

// Clear Calculator
function clear() {
    currentValue = '0';
    previousValue = null;
    operator = null;
    waitingForOperand = false;
    expressionText = '';
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
    updateDisplay();
}

// Input Number
function inputNumber(num) {
    if (waitingForOperand) {
        currentValue = String(num);
        waitingForOperand = false;
    } else {
        currentValue = currentValue === '0' ? String(num) : currentValue + num;
    }
    updateDisplay();
}

// Input Decimal
function inputDecimal() {
    if (waitingForOperand) {
        currentValue = '0.';
        waitingForOperand = false;
    } else if (currentValue.indexOf('.') === -1) {
        currentValue += '.';
    }
    updateDisplay();
}

// Perform Operation
function performOperation(nextOperator) {
    const inputValue = parseFloat(currentValue);

    if (previousValue === null) {
        previousValue = inputValue;
        if (nextOperator) {
            expressionText = currentValue + ' ' + getOperatorSymbol(nextOperator);
        }
    } else if (operator) {
        const result = calculate(previousValue, inputValue, operator);
        if (nextOperator) {
            expressionText = previousValue + ' ' + getOperatorSymbol(operator) + ' ' + currentValue + ' ' + getOperatorSymbol(nextOperator);
        } else {
            expressionText = previousValue + ' ' + getOperatorSymbol(operator) + ' ' + currentValue;
        }
        currentValue = String(result);
        previousValue = result;
    }

    waitingForOperand = true;
    operator = nextOperator;

    // Visual feedback for active operator
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
    if (nextOperator) {
        document.querySelector(`[data-operator="${nextOperator}"]`).classList.add('active');
    }

    updateDisplay();
}

// Calculate Result
function calculate(firstValue, secondValue, op) {
    switch (op) {
        case '+':
            return firstValue + secondValue;
        case '-':
            return firstValue - secondValue;
        case '*':
            return firstValue * secondValue;
        case '/':
            return firstValue / secondValue;
        default:
            return secondValue;
    }
}

// Toggle Sign
function toggleSign() {
    currentValue = String(parseFloat(currentValue) * -1);
    updateDisplay();
}

// Calculate Percentage
function inputPercent() {
    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

// Event Listeners
numberBtns.forEach(btn => {
    btn.addEventListener('click', () => inputNumber(btn.dataset.number));
});

operatorBtns.forEach(btn => {
    btn.addEventListener('click', () => performOperation(btn.dataset.operator));
});

clearBtn.addEventListener('click', clear);
decimalBtn.addEventListener('click', inputDecimal);
equalsBtn.addEventListener('click', () => {
    performOperation(null);
    expressionText = '';
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
});
percentBtn.addEventListener('click', inputPercent);
toggleSignBtn.addEventListener('click', toggleSign);

// Keyboard Support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
    if (e.key === '.') inputDecimal();
    if (e.key === '=' || e.key === 'Enter') {
        e.preventDefault();
        performOperation(null);
        expressionText = '';
        document.querySelectorAll('.btn-operator').forEach(btn => {
            btn.classList.remove('active');
        });
    }
    if (e.key === '+') performOperation('+');
    if (e.key === '-') performOperation('-');
    if (e.key === '*') performOperation('*');
    if (e.key === '/') {
        e.preventDefault();
        performOperation('/');
    }
    if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') clear();
    if (e.key === '%') inputPercent();
});

// Initialize
updateDisplay();