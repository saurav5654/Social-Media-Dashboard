// Script for dark mode toggle functionality

const toggleBtn = document.getElementById("dark-mode");
const body = document.body;

// Check for saved theme preference or default to light mode
const savedTheme = localStorage.getItem("theme") || "light";
if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    toggleBtn.textContent = "Switch to Light Mode";
}

// Add click event listener to the button
toggleBtn.addEventListener("click", function() {
    // Toggle the dark mode class on the body
    body.classList.toggle("dark-mode");

    // Change the button text based on the current mode
    if (body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "Switch to Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        toggleBtn.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");
    }
});

// Optional: Listen for system preference changes
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
prefersDark.addEventListener("change", (e) => {
    if (e.matches && !body.classList.contains("dark-mode")) {
        toggleBtn.click();
    } else if (!e.matches && body.classList.contains("dark-mode")) {
        toggleBtn.click();
    }
});