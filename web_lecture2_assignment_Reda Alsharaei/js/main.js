const navigationButton = document.getElementById("menuToggle");
const navigationLinks = document.getElementById("navLinks");

if (navigationButton && navigationLinks) {
  navigationButton.addEventListener("click", () => {
    navigationLinks.classList.toggle("open");
  });
}
