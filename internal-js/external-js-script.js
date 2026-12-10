//A function that shows an alert box
function alertUser() {
    alert("You just clicked a button!");
}

//Find the button and attach the function to its click event
const btn = document.getElementById("btn");
btn.addEventListener("click", alertUser);