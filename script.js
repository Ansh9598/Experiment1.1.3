const btn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    btn.innerText = "🌙 Dark Mode";
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        btn.innerText = "🌙 Dark Mode";
    } else {
        localStorage.setItem("theme", "dark");
        btn.innerText = "🌞 Light Mode";
    }
});
