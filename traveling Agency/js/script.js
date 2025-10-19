
const toggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggle.textContent = "Light Mode";
}

toggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    toggle.textContent = "Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggle.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
