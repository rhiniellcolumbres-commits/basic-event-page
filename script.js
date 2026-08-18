
const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");


const originalHeading = "Event-Driven Webpage";
const originalBackground = "#f2f2f2";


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


function handleBackgroundClick() {
    document.body.style.backgroundColor = "lightblue";
    messageArea.textContent = "The background color has been changed.";

    console.log("Background color changed.");
}


function handleResetClick() {
    mainHeading.textContent = originalHeading;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBackground;
    messageArea.textContent = "";
}

function handleInput() {
    const enteredText = nameInput.value;

    if (enteredText === "") {
        messageArea.textContent = "";
    } else {
        messageArea.textContent = `You are typing: ${enteredText}`;
    }
}


function handleGreetingMouseover() {
    console.log("The mouse is over the greeting button.");
}

function handleBackgroundMouseover() {
    console.log("The mouse is over the background button.");
}

function handleResetMouseover() {
    console.log("The mouse is over the reset button.");
}


greetingButton.addEventListener("click", handleGreetingClick);
backgroundButton.addEventListener("click", handleBackgroundClick);
resetButton.addEventListener("click", handleResetClick);

nameInput.addEventListener("input", handleInput);

greetingButton.addEventListener("mouseover", handleGreetingMouseover);
backgroundButton.addEventListener("mouseover", handleBackgroundMouseover);
resetButton.addEventListener("mouseover", handleResetMouseover);
