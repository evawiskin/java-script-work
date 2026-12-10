//Get the current date, time, then hour (0-23)
const now = new Date();
const hour = now.getHours();

const display = document.getElementById("display");
let greeting;
//Choose greeting based on hour
if (hour >= 18) {
    greeting = "Good Evening";
}  else if (hour >= 12) {
    greeting = "Good Afternoon";
}  else {
    greeting = "Good Morning"
}

display.textContent = greeting;