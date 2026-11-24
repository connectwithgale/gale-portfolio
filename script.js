const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Automatically show an image when you add a matching file to the assets folder.
document.querySelectorAll("[data-image]").forEach((element) => {
  const imagePath = element.dataset.image;
  const image = new Image();
  image.onload = () => {
    element.style.backgroundImage = `url("${imagePath}")`;
    element.classList.remove("image-placeholder");
    const label = element.querySelector("span");
    if (label) label.remove();
  };
  image.src = imagePath;
});
