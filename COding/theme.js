function toggleNightMode() {
    let theBody = document.body;
    let theButton = document.getElementById('themeButton');

    if (theBody.className === "dark") {
        theBody.className = "";
        theButton.innerHTML = "🌙 Night Mode";
    } else {
        theBody.className = "dark";
        theButton.innerHTML = "☀️ Light Mode";
    }
}
