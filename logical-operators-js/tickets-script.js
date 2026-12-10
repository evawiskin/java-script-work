// Find the elements we need
const form = document.getElementById("ticketForm");
const ageBox = document.getElementById("age");
const errors = document.getElementById("errors");
const result = document.getElementById("result");

// Remove any old messages and the red border
function clearMessages() {
    ageBox.classList.remove("error");
    errors.textContent = "";
    result.textContent = "";
}

// Check the age, then show the ticket price
function checkPrice(event) {
    event.preventDefault();
    clearMessages();
    const age = Number(ageBox.value);

    // Check that the age is valid
    if (!Number.isInteger(age) || age < 1 || age > 120) {
        errors.textContent =
            "Please enter a whole number from 1 to 120.";
        ageBox.classList.add("error");

    } else if (age < 16) {
        result.textContent = "Child ticket: £5.00";
    } else if (age >= 65) {
        result.textContent = "Senior ticket: £7.00";
    } else {
        result.textContent = "Adult ticket: £10.00";

    }
}

// Listen for form submission and reset
form.addEventListener("submit", checkPrice);
form.addEventListener("reset", clearMessages);