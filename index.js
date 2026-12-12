// Challenge 6 Calculator
let sum;
let operator = document.getElementById("operator-el");
function addNumbers(){
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    sum = num1 + num2;
    operator.textContent = " + ";
    document.getElementById("sum-el").textContent = "Sum: " + sum;
}
function subtractNumbers(){
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    sum = num1 - num2;
    operator.textContent = " - ";
    document.getElementById("sum-el").textContent = "Sum: " + sum;
}
function multiplyNumbers(){
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    sum = num1 * num2;
    operator.textContent = " * ";
    document.getElementById("sum-el").textContent = "Sum: " + sum;
}
function divideNumbers(){
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    sum = num1 / num2;
    operator.textContent = " / ";
    document.getElementById("sum-el").textContent = "Sum: " + sum;
}