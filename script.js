// Automatically update the footer year

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Demo contact form message

const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("form-status").textContent =
            "Thank you! This demo form is not connected to email yet.";

    });
}