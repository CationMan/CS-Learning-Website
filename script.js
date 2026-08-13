// ========================================
// CS LEARNING HUB
// Basic website interactions
// ========================================


// -------------------------------
// DARK / LIGHT MODE
// -------------------------------

const themeButton = document.getElementById("themeButton");


// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}


// Change theme
themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

});


// -------------------------------
// CLASS BUTTONS
// -------------------------------

const classButtons =
    document.querySelectorAll(".card-button");


classButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "The Class section will be added next! 🚀"
        );

    });

});