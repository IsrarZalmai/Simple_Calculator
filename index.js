// Challenge 6 Calculator
let num1 = 100;
let num2 = 25;
let operator = "";
let sum ;
document.getElementById("num1-el").textContent = num1;
document.getElementById("num2-el").textContent = num2;
function addNumbers(){
    sum = num1 + num2;
    document.getElementById("sum-el").textContent = "Sum: " + sum;
    document.getElementById("operator-el").textContent = " + ";
}
function subtractNumbers(){
    sum = num1 - num2;
    document.getElementById("sum-el").textContent = "Sum: " + sum;
    document.getElementById("operator-el").textContent = " - ";
}
function multiplyNumbers(){
    sum = num1 * num2;
    document.getElementById("sum-el").textContent = "Sum: " + sum;
    document.getElementById("operator-el").textContent = " * ";
}
function divideNumbers(){
    sum = num1 / num2;
    document.getElementById("sum-el").textContent = "Sum: " + sum;
    document.getElementById("operator-el").textContent = " / ";
}