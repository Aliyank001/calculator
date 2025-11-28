// Calculator state
let currentInput = '0';
let previousInput = null;
let operator = null;
let waitingForNewInput = false;

// Get display element
const display = document.getElementById('display');

// Update display
function updateDisplay() {
    display.textContent = currentInput;
}

// Clear display and reset calculator
function clearDisplay() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    waitingForNewInput = false;
    
    // Remove active state from operator buttons
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
    
    updateDisplay();
}

// Append number to current input
function appendNumber(number) {
    if (waitingForNewInput) {
        currentInput = number;
        waitingForNewInput = false;
    } else {
        if (currentInput === '0') {
            currentInput = number;
        } else {
            currentInput += number;
        }
    }
    updateDisplay();
}

// Add decimal point
function appendDecimal() {
    if (waitingForNewInput) {
        currentInput = '0.';
        waitingForNewInput = false;
    } else if (currentInput.indexOf('.') === -1) {
        currentInput += '.';
    }
    updateDisplay();
}

// Set operation
function setOperation(newOperator) {
    if (previousInput !== null && operator !== null && !waitingForNewInput) {
        calculate();
    }
    
    previousInput = currentInput;
    operator = newOperator;
    waitingForNewInput = true;
    
    // Update operator button states
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === newOperator) {
            btn.classList.add('active');
        }
    });
}

// Perform calculation
function calculate() {
    if (previousInput === null || operator === null) {
        return;
    }
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Error: Cannot divide by zero');
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Handle floating point precision
    if (result % 1 !== 0) {
        result = parseFloat(result.toFixed(10));
    }
    
    currentInput = result.toString();
    previousInput = null;
    operator = null;
    waitingForNewInput = true;
    
    // Remove active state from operator buttons
    document.querySelectorAll('.btn-operator').forEach(btn => {
        btn.classList.remove('active');
    });
    
    updateDisplay();
}

// Toggle sign (positive/negative)
function toggleSign() {
    if (currentInput !== '0') {
        if (currentInput.startsWith('-')) {
            currentInput = currentInput.substring(1);
        } else {
            currentInput = '-' + currentInput;
        }
        updateDisplay();
    }
}

// Calculate percentage
function percentage() {
    const current = parseFloat(currentInput);
    currentInput = (current / 100).toString();
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Numbers
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    
    // Operators
    switch (key) {
        case '+':
            setOperation('+');
            break;
        case '-':
            setOperation('-');
            break;
        case '*':
            setOperation('×');
            break;
        case '/':
            event.preventDefault(); // Prevent browser search
            setOperation('÷');
            break;
        case 'Enter':
        case '=':
            calculate();
            break;
        case '.':
            appendDecimal();
            break;
        case 'Escape':
        case 'c':
        case 'C':
            clearDisplay();
            break;
        case 'Backspace':
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
            break;
    }
});

// Initialize display
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
    console.log('Calculator ready!');
});