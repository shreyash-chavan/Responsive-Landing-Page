const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");
const hamburger = document.querySelector(".hamburger");
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll("section");

/* Scroll Effects */
window.addEventListener("scroll", () => {

  // Navbar shrink + color change
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Active link highlight
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

/* Mobile Toggle */
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
