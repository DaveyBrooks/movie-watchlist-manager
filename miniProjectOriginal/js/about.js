

// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // Get all navigation links
    const navLinks = document.querySelectorAll("nav a");

    // Loop through the links and highlight the About page link
    for (let i = 0; i < navLinks.length; i++) {
        if (navLinks[i].getAttribute("href") === "about.html") {
            navLinks[i].style.textDecoration = "underline";
            navLinks[i].style.fontWeight = "bold";
        }
    }
});