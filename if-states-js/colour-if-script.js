//Find the elements we need
const colourBox = document.getElementById("colour");
const btnGo = document.getElementById("btnGo");
const display = document.getElementById("display");

//Change the colour depending on the choice
function pickColour() {
    const colour = colourBox.value;
    if (colour === "red") {
    display.className = "red";
    display.textContent = "Red - the colour of strawberries.";
} else if (colour === "orange") {
    display.className = "orange";
    display.textContent = "Orange - the colour of oranges.";
} else if (colour === "yellow") {
    display.className = "yellow";
    display.textContent = "Yellow - the colour of bananas.";
} else if (colour === "green") {
    display.className = "green";
    display.textContent = "Green - the colour of limes.";
} else if (colour === "blue") {
    display.className = "blue";
    display.textContent = "Blue - the colour of blueberries.";
} else if (colour === "pink") {
    display.className = "pink";
    display.textContent = "Pink - the colour of candy floss.";
} else if (colour === "purple") {
    display.className = "purple";
    display.textContent = "Purple - the colour of turnips.";
} else { 
    display.className = "";
    display.textContent = "Please choose a colour.";
    }
}

btnGo.addEventListener("click", pickColour);