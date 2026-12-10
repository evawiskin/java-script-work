//Get currwnt day
const now = new Date();
const day = now.getDay();
const hour = now.getHours();

const display = document.getElementById("display");
let message;

//Use of OR (||) to see if it is true
if (day === 0 || day === 6) {
    message = "Sorry, we are closed at weekends.";
// Use of and (&&) to see if both are true 
} else if (hour >= 9 && hour < 17) {
    message = "We are open now!";
} else {
    message = "Sorry, we are closed at the moment"
}
display.textContent = message;