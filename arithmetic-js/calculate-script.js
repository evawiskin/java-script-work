//Find the elements we need
const number1box = document.getElementById("number1");
const number2box = document.getElementById("number2");
const display = document.getElementById("display");
const btnAdd = document.getElementById("btnAdd");
const btnSubtract = document.getElementById("btnSubtract");
const btnMultiply = document.getElementById("btnMultiply");
const btnDivide = document.getElementById("btnDivide");
const btnRemainder = document.getElementById("btnRemainder");
const btnClear = document.getElementById("btnClear");

//Add two numbers to display the result of the calculation
function addNumbers() {
    const number1 = Number(number1box.value);
    const number2 = Number(number2box.value);
    const total = number1 + number2;

    display.textContent = `${number1} + ${number2} = ${total}`;
}

function subtractNumbers() {
    const number1 = Number(number1box.value);
    const number2 = Number(number2box.value);
    const total = number1 - number2;

    display.textContent = `${number1} - ${number2} = ${total}`;
}

function multiplyNumbers() {
    const number1 = Number(number1box.value);
    const number2 = Number(number2box.value);
    const total = number1 * number2;

    display.textContent = `${number1} * ${number2} = ${total}`;
}

function divideNumbers() {
    const number1 = Number(number1box.value);
    const number2 = Number(number2box.value);
    const total = number1 / number2;

    display.textContent = `${number1} / ${number2} = ${total}`;
}

function remainderNumbers() {
    const number1 = Number(number1box.value);
    const number2 = Number(number2box.value);
    const total = number1 % number2;

    display.textContent = `${number1} % ${number2} = ${total}`;
}

//Reset function to clear results
function clearAll() {
    number1box.value = 0;
    number2box.value = 0;
    display.textContent = "";
}

//Attaching the functions to the buttons
btnAdd.addEventListener("click", addNumbers);
btnSubtract.addEventListener("click", subtractNumbers);
btnMultiply.addEventListener("click", multiplyNumbers);
btnDivide.addEventListener("click", divideNumbers);
btnNoRemainder.addEventListener("click", remainderNumbers);
btnClear.addEventListener("click", clearAll);