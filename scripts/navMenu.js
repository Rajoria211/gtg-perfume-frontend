const hamburger = document.getElementById("hamburgerMenu");
const nav = document.getElementById("navMenu");

const closeMenu = () => {
  hamburger.classList.remove("active");
  nav.classList.remove("active");
  document.body.style.overflow = "";
};

hamburger.onclick = () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
  document.body.style.overflow = nav.classList.contains("active")
    ? "hidden"
    : "";
};

nav.querySelectorAll("a").forEach((link) => (link.onclick = closeMenu));

document.onclick = (e) => {
  if (
    !hamburger.contains(e.target) &&
    !nav.contains(e.target) &&
    nav.classList.contains("active")
  ) {
    closeMenu();
  }
};
