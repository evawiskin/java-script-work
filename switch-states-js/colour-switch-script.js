//Find the elements we need
const colourBox = document.getElementById("colour");
const btnGo = document.getElementById("btnGo");
const display = document.getElementById("display");

//Group colours into warm and cool using a switch statament
function pickColour() {
    const colour = colourBox.ariaValueMax;
    let message;

    switch (colour) {
        case "red":
        case "orange":
        case "yellow":
            message = "This is a warm colour.";
            break;
        case "blue":
        case "green":
        case "purple":
            message = "This is a cool colour."
            break;
           default:
            message = "Please choose a colour.";
    }

    display.className = colour;
    display.textContent = message;
}

btnGo.addEventListener("click", pickColour)