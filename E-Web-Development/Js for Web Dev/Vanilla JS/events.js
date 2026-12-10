// events.js
// Demonstrates adding event listeners, handling events, and event properties.

// Simple click counter
let clickCount = 0;

// Select the button element (assuming HTML has a button with id="counterBtn")
const counterBtn = document.getElementById("counterBtn");

// Add a click event listener
counterBtn.addEventListener("click", (event) => {
  // event provides information about the event
  clickCount++;
  console.log(`Button clicked ${clickCount} time(s).`);

  // Prevent the default form submission if needed
  event.preventDefault();

  // Update the button's text to show the count
  counterBtn.textContent = `Clicked ${clickCount} times`;
});

// Demonstrating mouseover and mouseout events
const box = document.querySelector(".hover-box");
if (box) {
  box.addEventListener("mouseover", (event) => {
    // event.target is the element that triggered the event
    event.target.style.backgroundColor = "lightblue";
  });

  box.addEventListener("mouseout", (event) => {
    event.target.style.backgroundColor = ""; // reset color
  });
}

// Demonstrating keyboard event
const inputField = document.getElementById("keyInput");
if (inputField) {
  inputField.addEventListener("keydown", (event) => {
    // Log the key that was pressed
    console.log("Key pressed:", event.key);

    // Example: react to the Enter key
    if (event.key === "Enter") {
      alert(`You typed: ${inputField.value}`);
    }
  });
}

// Demonstrating event propagation (bubbling vs capturing)
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");
if (parent && child) {
  parent.addEventListener("click", (event) => {
    console.log("Parent clicked");
    // event.stopPropagation() prevents the event from bubbling up
    // event.stopPropagation();
  });

  child.addEventListener("click", (event) => {
    console.log("Child clicked");
    // By default, events bubble; capture phase can be used as third argument: true
  });
}

// Touch event example for mobile devices
const touchTarget = document.querySelector(".touch-area");
if (touchTarget) {
  touchTarget.addEventListener("touchstart", (event) => {
    event.preventDefault(); // prevent default scrolling behavior
    console.log("Touch started at", event.touches[0].clientX, event.touches[0].clientY);
  });
}
