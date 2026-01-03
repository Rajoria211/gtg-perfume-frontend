const imageMap = {
  Original: "sub-p1.png",
  Lily: "sub-p2.png",
  Rose: "sub-p3.png",
};

document
  .querySelectorAll('input[name="fragrance"], input[name="fragrance-double"]')
  .forEach((r) => {
    r.onchange = () => {
      const frag = r.closest(".fragrance");
      const sub = frag.closest(".subscription");
      const name = frag.querySelector(".name").textContent.trim();

      sub
        .querySelectorAll(".fragrance")
        .forEach((f) => f.classList.toggle("active", f === frag));

      const img = sub.querySelector(".included-thirty img");
      if (img) img.src = `assests/thumbnails/${imageMap[name]}`;
    };
  });

document
  .querySelectorAll(".fragrance")
  .forEach((f) => f.classList.add("fragrance-cursor"));
