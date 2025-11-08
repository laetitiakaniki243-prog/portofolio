// Animation simple pour faire apparaître les sections au défilement
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 100) {
      section.classList.add("visible");
    }
  });
});

// Effet d'apparition
const css = document.createElement("style");
css.innerHTML = `
  section {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
  }
  section.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(css);
