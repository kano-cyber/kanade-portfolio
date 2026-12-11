const button = document.querySelector("#colorchange");

function updateLabel() {
  if (document.body.classList.contains("light")) {
    button.textContent = "ダークにする";
  } else {
    button.textContent = "クリーム色にする";
  }
}
updateLabel();

button.addEventListener("click", function () {
  document.body.classList.toggle("light");
  updateLabel();
});

const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
  card.addEventListener("click", function () {
    card.classList.toggle("active");
  });
});