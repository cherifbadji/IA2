const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");

    if(document.body.classList.contains("dark")){
        toggle.textContent = "☀ Mode clair";
    } else {
        toggle.textContent = "🌙 Mode sombre";
    }
    });
