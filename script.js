console.log("Hello from JavaScript!");

let name = "Yamini";
console.log("My name is " + name);

let city = "Bengaluru";
console.log("I live in " + city);


// Button click using JavaScript
let button = document.getElementById("btn");
let message = document.getElementById("message");

button.addEventListener("click", function () {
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


// Loop
let skills = ["HTML", "CSS", "JavaScript"];

for (let i = 0; i < skills.length; i++) {
  console.log(skills[i]);
}


// Form validation
let form = document.getElementById("contactForm");
let nameInput = document.getElementById("nameInput");
let emailInput = document.getElementById("emailInput");
let formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (nameInput.value === "") {
    formMessage.textContent = "Please enter your name.";
  } else if (emailInput.value === "") {
    formMessage.textContent = "Please enter your email.";
  } else {
    formMessage.textContent = "Thank you, " + nameInput.value + "!";
  }
});