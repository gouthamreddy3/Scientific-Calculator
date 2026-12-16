
const display = document.getElementById("display");

let isDegree = true;

// Add numbers and operators
function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Switch between Degree and Radian
function toggleMode() {
    isDegree = !isDegree;

    document.getElementById("mode").textContent =
        isDegree ? "DEG" : "RAD";
}

// Scientific functions
function scientificFunction(type) {
    try {
        const value = calculateExpression(display.value);

        let result;

        switch (type) {
            case "sin":
                result = Math.sin(toRadians(value));
                break;

            case "cos":
                result = Math.cos(toRadians(value));
                break;

            case "tan":
                if (isDegree && Math.abs(value % 180) === 90) {
                    throw new Error("Invalid value");
                }
                result = Math.tan(toRadians(value));
                break;

            case "log":
                if (value <= 0) throw new Error();
                result = Math.log10(value);
                break;

            case "ln":
                if (value <= 0) throw new Error();
                result = Math.log(value);
                break;

            case "sqrt":
                if (value < 0) throw new Error();
                result = Math.sqrt(value);
                break;

            case "square":
                result = value * value;
                break;

            default:
                throw new Error("Invalid function");
        }

        display.value = formatResult(result);

    } catch (error) {
        display.value = "Error";
    }
}

// Convert degrees into radians
function toRadians(value) {
    return isDegree ? value * Math.PI / 180 : value;
}

// Format calculation results
function formatResult(value) {
    if (!Number.isFinite(value)) {
        throw new Error("Invalid result");
    }

    return Number(value.toPrecision(12)).toString();
}

// Calculate mathematical expressions safely
function calculateExpression(expression) {
    let position = 0;

    expression = expression.replace(/\s+/g, "");

    if (!expression) {
        throw new Error("Empty expression");
    }

    function parseExpression() {
        let value = parseTerm();

        while (expression[position] === "+" ||
               expression[position] === "-") {

            const operator = expression[position++];

            const next = parseTerm();

            value = operator === "+"
                ? value + next
                : value - next;
        }

        return value;
    }

    function parseTerm() {
        let value = parsePower();

        while (expression[position] === "*" ||
               expression[position] === "/") {

            const operator = expression[position++];

            const next = parsePower();

            if (operator === "/" && next === 0) {
                throw new Error("Division by zero");
            }

            value = operator === "*"
                ? value * next
                : value / next;
        }

        return value;
    }

    function parsePower() {
        let value = parseFactor();

        if (expression[position] === "^") {
            position++;
            value = Math.pow(value, parsePower());
        }

        return value;
    }

    function parseFactor() {
        if (expression[position] === "+") {
            position++;
            return parseFactor();
        }

        if (expression[position] === "-") {
            position++;
            return -parseFactor();
        }

        if (expression[position] === "(") {
            position++;

            const value = parseExpression();

            if (expression[position] !== ")") {
                throw new Error("Missing bracket");
            }

            position++;
            return value;
        }

        const start = position;

        while (
            position < expression.length &&
            /[0-9.]/.test(expression[position])
        ) {
            position++;
        }

        if (start === position) {
            throw new Error("Invalid expression");
        }

        const value = Number(expression.slice(start, position));

        if (!Number.isFinite(value)) {
            throw new Error("Invalid number");
        }

        return value;
    }

    const result = parseExpression();

    if (position !== expression.length) {
        throw new Error("Invalid expression");
    }

    return result;
}

// Main calculation function
function calculate() {
    try {
        const result = calculateExpression(display.value);
        display.value = formatResult(result);

    } catch (error) {
        display.value = "Error";
    }
}
