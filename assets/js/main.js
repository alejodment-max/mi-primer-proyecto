const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".main-navigation");
const navigationLinks = navigation.querySelectorAll("a");
const currentYear = document.querySelector("#current-year");

function closeMenu() {
  navigation.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const menuIsOpen = navigation.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(menuIsOpen));
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

currentYear.textContent = new Date().getFullYear();
