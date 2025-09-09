// Default filter
filterSelection("all");

function filterSelection(category) {
  let items = document.getElementsByClassName("item");

  if (category === "all") category = "";

  for (let i = 0; i < items.length; i++) {
    items[i].style.display = "none"; // hide all first
    if (items[i].className.indexOf(category) > -1) {
      items[i].style.display = "block"; // show matching
    }
  }

  // Button active class
  let btns = document.getElementsByClassName("btn");
  for (let i = 0; i < btns.length; i++) {
    btns[i].classList.remove("active");
  }
  event.currentTarget.classList.add("active");
}

// Dark/Light Mode Toggle
function toggleMode() {
  let body = document.body;
  let toggleBtn = document.querySelector(".toggle-btn");

  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ ";
  } else {
    toggleBtn.textContent = "🌙 ";
  }
}

