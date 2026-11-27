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

// Reveal content throughout the page as it enters the viewport.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  const revealGroups = [
    [".hero-content > *", "reveal-up"],
    [".about-photo, .experience-photo", "reveal-zoom"],
    [".about-copy", "reveal-right"],
    [".experience > .section-kicker, .experience > h2, .services > .section-kicker, .services > h2, .works > .section-kicker, .works > h2, .works > .section-intro, .soft-title", "reveal-up"],
    [".experience-item, .soft-skills > *", "reveal-flip"],
    [".service-card", "reveal-pop"],
    [".poster-grid > *", "reveal-zoom"],
    [".social-copy", "reveal-left"],
    [".social-grid > *", "reveal-right"],
    [".cinematic-container", "reveal-up"],
    [".contact-content > *", "reveal-up"],
    ["footer > *", "reveal-zoom"]
  ];
  const revealItems = [];
  const siblingSteps = new Map();
  revealGroups.forEach(([selector, animation]) => {
    document.querySelectorAll(selector).forEach((item) => {
      const parent = item.parentElement;
      const step = siblingSteps.get(parent) || 0;
      siblingSteps.set(parent, step + 1);
      item.style.setProperty("--reveal-delay", `${Math.min(step * 90, 360)}ms`);
      item.classList.add("scroll-reveal", animation);
      revealItems.push(item);
    });
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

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
