console.log("Hello from JavaScript!");
let name = "Yamini";
console.log("My name is " + name);
let city = "Bengaluru";
console.log("I live in " + city);
let button = document.getElementById("btn");
let message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent = "Hello , I just changed with JavaScript!";
});