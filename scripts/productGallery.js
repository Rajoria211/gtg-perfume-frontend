const images = ["p1", "p3", "p4", "p5", "p2", "p3", "p4", "p5"];
let currentIndex = 0;

const mainImage = document.getElementById("mainImage");
const thumbnails = document.querySelectorAll(".thumbnails img");
const dots = document.getElementById("navigationDots");

function updateImage(idx) {
  currentIndex = idx;
  mainImage.src = `assests/thumbnails/${images[idx]}.png`;
  thumbnails.forEach((t, i) => t.classList.toggle("active-thumb", i === idx));
  document
    .querySelectorAll(".dot")
    .forEach((d) => d.classList.toggle("active", +d.dataset.index === idx));
}

images.forEach((_, idx) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.dataset.index = idx;
  dot.onclick = () => updateImage(idx);
  dots.appendChild(dot);
});

document.querySelector(".nav-prev").onclick = () =>
  updateImage((currentIndex - 1 + images.length) % images.length);
document.querySelector(".nav-next").onclick = () =>
  updateImage((currentIndex + 1) % images.length);
thumbnails.forEach((t, i) => (t.onclick = () => updateImage(i)));

updateImage(0);
