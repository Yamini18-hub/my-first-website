
console.log("Hello from JavaScript!");

let name = "Yamini";
console.log("My name is " + name);

let city = "Bengaluru";
console.log("I live in " + city);


// Button click using JavaScript
let button = document.getElementById("btn");
let message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent = "Hello, I just changed with JavaScript!";
});


// Variables and data types
let studentName = "Yamini";
let marks = 85;
let isPassed = true;

console.log(studentName);
console.log(marks);
console.log(isPassed);


// Arrays
let colors = ["red", "green", "blue"];

console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2]);
console.log(colors.length);


// If/else condition
let testMarks = 50;

if (testMarks >= 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}
