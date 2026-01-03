document.querySelectorAll(".uncollasped-tab, .collapsed-tab").forEach((tab) => {
  tab.classList.add("tab-cursor");
  tab.onclick = () => {
    const isExpanded = tab.classList.contains("uncollasped-tab");
    const title =
      tab.querySelector(".title")?.textContent || "Signature Scents";

    document
      .querySelectorAll(".uncollasped-tab, .collapsed-tab")
      .forEach((t) => {
        const tTitle =
          t.querySelector(".title")?.textContent || "Signature Scents";
        t.innerHTML = `<p class="title">${tTitle}</p><img src="assests/icons/plus.png" alt="" />`;
        t.className = "collapsed-tab";
      });

    if (!isExpanded) {
      tab.innerHTML = `<span><p class="title">${title}</p><img src="assests/icons/minus.png" /></span><p class="collection-description">Discover our curated line of signature perfumes, designed to become your daily companion.</p>`;
      tab.className = "uncollasped-tab";
    }
  };
});
