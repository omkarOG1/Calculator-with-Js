let inputBox = document.querySelector("#inputBox"); // Get the input box element
let buttons = document.querySelectorAll("button");  // Get all button elements

buttons = Array.from(buttons); // Convert NodeList to array for easier iteration

let string = ""; // This will store the current expression typed by the user

console.log(buttons); // For debugging: log all buttons

// Loop through each button and attach click event
buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    console.log(e.target); // Debug: show which button was clicked

    // Clear everything
    if (e.target.innerHTML === "AC") {
      string = "";                // Reset the expression
      inputBox.value = string;    // Update display

    // Delete last character
    } else if (e.target.innerHTML === "DEL") {
      string = string.substring(0, string.length - 1); // Remove last char
      inputBox.value = string;                         // Update display

    // Calculate the expression
    } else if (e.target.innerHTML === "=") {
      try {
        string = eval(string);    // Evaluate the math expression/if input is wrong then catch will run
        inputBox.value = string;  // Display result
      } catch {
        inputBox.value = "Error"; // If invalid expression
      }

    // For numbers and operators
    } else {
      string += e.target.innerHTML; // Add clicked button text to expression
      inputBox.value = string;      // Show updated expression
    }
  });
});


