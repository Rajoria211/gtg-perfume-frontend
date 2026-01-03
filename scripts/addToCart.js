const addBtn = document.getElementById("addToCart");
const cartLinks = {
  "single-Original": "https://shop.example.com/cart/single-original",
  "single-Lily": "https://shop.example.com/cart/single-lily",
  "single-Rose": "https://shop.example.com/cart/single-rose",
  "double-Original": "https://shop.example.com/cart/double-original",
  "double-Lily": "https://shop.example.com/cart/double-lily",
  "double-Rose": "https://shop.example.com/cart/double-rose",
};

const getSelection = () => {
  const sub = document
    .querySelector('input[name="subscription"]:checked')
    ?.closest(".subscription");
  const subType = sub?.dataset.type || "single";
  const fragName =
    sub
      ?.querySelector('input[name^="fragrance"]:checked')
      ?.closest(".fragrance")
      .querySelector(".name")
      .textContent.trim() || "Original";
  return {
    subType,
    fragName,
    price: subType === "double" ? "169.99" : "99.99",
  };
};

const updateLink = () => {
  const { subType, fragName } = getSelection();
  const link =
    cartLinks[`${subType}-${fragName}`] || "https://shop.example.com/cart";
  addBtn.href = link;
  addBtn.dataset.cartLink = link;
};

document
  .querySelectorAll('input[name="subscription"], input[name^="fragrance"]')
  .forEach((r) => r.addEventListener("change", updateLink));

addBtn.onclick = (e) => {
  e.preventDefault();
  console.log(
    "Added to cart:",
    getSelection(),
    "Link:",
    addBtn.dataset.cartLink
  );

  const text = addBtn.textContent;
  addBtn.textContent = "Added to Cart!";
  addBtn.disabled = true;
  addBtn.style.backgroundColor = "rgba(0, 201, 80, 1)";

  setTimeout(() => {
    addBtn.textContent = text;
    addBtn.disabled = false;
    addBtn.style.backgroundColor = "";
  }, 2000);
};

updateLink();
