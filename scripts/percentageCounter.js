const section = document.querySelector(".percentage-section");
let animated = false;

const animate = (el, target, duration = 2000) => {
  const num = el.querySelector(".number");
  const start = Date.now();

  const update = () => {
    const progress = Math.min((Date.now() - start) / duration, 1);
    num.textContent = Math.floor(target * progress) + "%";
    if (progress < 1) requestAnimationFrame(update);
  };

  update();
};

new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      document
        .querySelectorAll(".percentage")
        .forEach((p, i) =>
          setTimeout(
            () => animate(p, parseInt(p.querySelector(".number").textContent)),
            i * 100
          )
        );
    }
  },
  { threshold: 0.3 }
).observe(section);
