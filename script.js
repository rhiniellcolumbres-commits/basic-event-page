// Select required HTML elements
const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");

// Store the original appearance
const originalHeading = "Event-Driven Webpage";
const originalBackground = "#f2f2f2";

// Greeting button event handler
function handleGreetingClick() {
    const name = nameInput.value.trim();

    if (name === "") {
        mainHeading.textContent = originalHeading;
        messageArea.textContent = "Please enter your name.";
    } else {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = `Welcome, ${name}!`;
    }
}

// Background button event handler
function handleBackgroundClick() {
    document.body.style.backgroundColor = "lightblue";
    messageArea.textContent = "The background color has been changed.";

    console.log("Background color changed.");
}

// Reset button event handler
function handleResetClick() {
    mainHeading.textContent = originalHeading;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBackground;
    messageArea.textContent = "";
}

// Input event handler
function handleInput() {
    const enteredText = nameInput.value;

    if (enteredText === "") {
        messageArea.textContent = "";
    } else {
        messageArea.textContent = `You are typing: ${enteredText}`;
    }
}

// Mouseover event handlers
function handleGreetingMouseover() {
    console.log("The mouse is over the greeting button.");
}

function handleBackgroundMouseover() {
    console.log("The mouse is over the background button.");
}

function handleResetMouseover() {
    console.log("The mouse is over the reset button.");
}

// Event listeners
greetingButton.addEventListener("click", handleGreetingClick);
backgroundButton.addEventListener("click", handleBackgroundClick);
resetButton.addEventListener("click", handleResetClick);

nameInput.addEventListener("input", handleInput);

greetingButton.addEventListener("mouseover", handleGreetingMouseover);
backgroundButton.addEventListener("mouseover", handleBackgroundMouseover);
resetButton.addEventListener("mouseover", handleResetMouseover);

// Debugging / event monitoring
console.log("JavaScript file loaded successfully.");