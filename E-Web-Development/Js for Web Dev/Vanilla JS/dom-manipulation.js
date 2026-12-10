// dom-manipulation.js
// Demonstrates selecting elements and manipulating the DOM.

// Wait for the DOM to be fully loaded before running scripts
document.addEventListener("DOMContentLoaded", () => {
  // 1. Selecting elements
  const heading = document.querySelector("h1");       // gets first h1
  const paragraph = document.getElementById("para"); // gets element by ID
  const boxes = document.querySelectorAll(".box");   // gets all elements with class "box"

  // 2. Changing text content
  if (heading) {
    heading.textContent = "DOM Manipulation Powered by JavaScript";
  }
  if (paragraph) {
    paragraph.textContent = "This paragraph was updated dynamically.";
  }

  // 3. Modifying attributes
  const link = document.querySelector("a");
  if (link) {
    link.setAttribute("href", "https://developer.mozilla.org");
    link.textContent = "MDN Web Docs";
  }

  // 4. Adding and removing classes
  boxes.forEach((box) => {
    box.addEventListener("mouseenter", () => {
      box.classList.add("highlight"); // adds the 'highlight' class
    });
    box.addEventListener("mouseleave", () => {
      box.classList.remove("highlight"); // removes the 'highlight' class
    });
  });

  // 5. Creating a new element and appending it
  const newItem = document.createElement("li");
  newItem.textContent = "New list item";
  const list = document.querySelector("ul");
  if (list) {
    list.appendChild(newItem);
  }

  // 6. Removing an element
  const removable = document.querySelector(".removable");
  if (removable) {
    removable.addEventListener("click", () => {
      removable.remove(); // removes from the DOM
    });
  }
});
