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

const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.dataset.theme = saved;

const themeToggle = document.querySelector("#theme-toggle");
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = root.dataset.theme === "dark" ||
            (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
        const next = isDark ? "light" : "dark";
        root.dataset.theme = next;
        localStorage.setItem("theme", next);
    });
}