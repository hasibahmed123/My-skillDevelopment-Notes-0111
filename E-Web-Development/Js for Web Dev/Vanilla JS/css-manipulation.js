// css-manipulation.js
// Demonstrates manipulating CSS styles and classes via JavaScript.

// Ensure the DOM is loaded before manipulating styles
document.addEventListener("DOMContentLoaded", () => {
  // 1. Direct style manipulation using the 'style' property
  const header = document.querySelector("h1");
  if (header) {
    // Change inline styles
    header.style.color = "#333";
    header.style.fontSize = "2.5rem";
    header.style.textTransform = "uppercase";
  }

  // 2. Toggle a CSS class on/off
  const toggleBtn = document.getElementById("toggleClassBtn");
  const box = document.querySelector(".style-box");
  if (toggleBtn && box) {
    let isRed = false;
    toggleBtn.addEventListener("click", () => {
      if (isRed) {
        box.classList.remove("red-bg");
      } else {
        box.classList.add("red-bg");
      }
      isRed = !isRed;
    });
  }

  // 3. Adding a new stylesheet rule dynamically
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    .glow-effect {
      box-shadow: 0 0 15px rgba(0, 150, 255, 0.6);
      transition: box-shadow 0.3s ease;
    }
  `;
  document.head.appendChild(styleSheet);

  // Apply the dynamic class to an element
  const btn = document.getElementById("glowBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      btn.classList.add("glow-effect");
    });
  }

  // 4. Removing inline styles
  const resetBtn = document.getElementById("resetStyleBtn");
  if (header && resetBtn) {
    resetBtn.addEventListener("click", () => {
      header.style.color = "";
      header.style.fontSize = "";
      header.style.textTransform = "";
    });
  }
});
