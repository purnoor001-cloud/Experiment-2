const filter = document.getElementById("category");
const cards = document.querySelectorAll(".card");

filter.addEventListener("change", () => {
  const value = filter.value;

  cards.forEach(card => {
    if (value === "all") {
      card.style.display = "block";
    } else if (card.classList.contains(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
