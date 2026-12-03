"use strict";

/** Home page: category filter, sorting and the product grid. */

const state = { category: "", sort: "newest" };
const grid = document.getElementById("product-grid");
const resultCount = document.getElementById("result-count");
const chipBox = document.getElementById("category-chips");

function renderCard(p) {
  const card = fromTemplate("card-template", { name: p.name });
  card.querySelector("a").href =
    `product.html?slug=${encodeURIComponent(p.slug)}`;
  const img = card.querySelector("img");
  img.src = p.image;
  img.alt = p.imageAlt;
  fillProduct(card, p);
  return card;
}

async function loadProducts() {
  const query = new URLSearchParams({ sort: state.sort });
  if (state.category) query.set("category", state.category);
  const products = await api(`/products?${query}`);
  grid.replaceChildren(...products.map(renderCard));
  resultCount.textContent = t("products", { n: products.length });
}

/** Builds the chips once and only changes aria-pressed afterwards, so keyboard focus is never lost. */
function renderChips(categories) {
  const all = [{ slug: "", name: t("all") }, ...categories];
  const chips = all.map((category) => {
    const chip = fromTemplate("chip-template", { label: category.name });
    chip.setAttribute("aria-pressed", String(category.slug === state.category));
    chip.addEventListener("click", () => {
      state.category = category.slug;
      chips.forEach((c, i) =>
        c.setAttribute("aria-pressed", String(all[i].slug === state.category)),
      );
      loadProducts().catch(showLoadError);
    });
    return chip;
  });
  chipBox.replaceChildren(...chips);
}

document.getElementById("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  loadProducts().catch(showLoadError);
});

(async () => {
  renderChips(await api("/categories"));
  await loadProducts();
})().catch(showLoadError);
