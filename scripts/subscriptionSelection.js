const subs = document.querySelectorAll(".subscription");
const radios = document.querySelectorAll('input[name="subscription"]');

radios.forEach((r) => {
  r.onchange = () =>
    subs.forEach((s) =>
      s.classList.toggle(
        "active",
        s.dataset.type === r.closest(".subscription").dataset.type
      )
    );
});

subs.forEach((s) => {
  s.classList.add("subscription-cursor");
  s.onclick = (e) => {
    if (e.target.tagName !== "INPUT") {
      const radio = s.querySelector('input[type="radio"]');
      radio.checked = true;
      radio.dispatchEvent(new Event("change"));
    }
  };
});

document
  .querySelector('input[name="subscription"]:checked')
  ?.dispatchEvent(new Event("change"));
