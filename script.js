
function toggleMenu() {
  document.getElementById("navLinks")
    .classList.toggle("active");
}

// MENU CATEGORY FILTER

function filterMenu(category, button) {

  const cards = document.querySelectorAll(".food-card");
  const buttons = document.querySelectorAll(".filter");

  buttons.forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  cards.forEach(card => {

    if (
      category === "all" ||
      card.dataset.category === category
    ) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });
}

// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks")
      .classList.remove("active");
  });
});
