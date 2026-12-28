// Update the footer year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Switch between dark mode and light mode
const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    // Change button text based on the selected theme
    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "☾ Dark";
    } else {
        themeButton.textContent = "☀ Light";
    }
});

// Simple contact form validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("result");

    if (name === "" || email === "" || message === "") {
        result.textContent = "Please fill in all the fields.";
        result.style.color = "#ff8585";
        return;
    }

    result.textContent = "Thank you, " + name + "! Your message has been noted.";
    result.style.color = "#72e0c1";
    contactForm.reset();
});

// Close the mobile navigation menu after selecting a link
const navLinks = document.querySelectorAll(".navbar .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});
