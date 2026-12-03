"use strict";

/** Product page: details, size picker, add to cart and reviews. */

const slug = new URLSearchParams(location.search).get("slug") ?? "";
const stockNote = document.getElementById("stock-note");
const addedNote = document.getElementById("added-note");
const sizeList = document.getElementById("size-list");
let product = null;
let selected = null;

function renderSizes() {
  const buttons = product.sizes.map((s) => {
    const label = s.size === "ONE" ? t("oneSize") : s.size;
    const button = fromTemplate("size-template", { label });
    button.disabled = s.stock === 0;
    if (s.stock === 0)
      button.setAttribute("aria-label", t("soldOutLabel", { label }));
    button.addEventListener("click", () => {
      selected = s;
      addedNote.textContent = "";
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      stockNote.textContent = s.stock <= 3 ? t("lowStock", { n: s.stock }) : "";
    });
    return button;
  });
  sizeList.append(...buttons);
}

function renderReviews() {
  if (!product.reviews.length) return;
  const items = product.reviews.map((r) =>
    fromTemplate("review-template", {
      author: r.author,
      rating: t("ratingShort", { rating: r.rating }),
      body: r.body,
    }),
  );
  document.getElementById("review-list").replaceChildren(...items);
  document.getElementById("reviews").hidden = false;
}

document.getElementById("add-to-cart").addEventListener("click", () => {
  if (!selected) {
    stockNote.textContent = t("chooseSize");
    return;
  }
  if (
    Cart.qtyOf(product.slug, selected.size) >= Math.min(MAX_QTY, selected.stock)
  ) {
    stockNote.textContent = t("maxInCart");
    return;
  }
  Cart.add(product.slug, selected.size);
  stockNote.textContent = "";
  addedNote.textContent = `${t("added")} `;
  const link = document.createElement("a");
  link.href = "cart.html";
  link.textContent = t("viewCart");
  addedNote.append(link);
});

(async () => {
  if (!/^[a-z0-9-]+$/.test(slug))
    throw Object.assign(new Error("bad slug"), { status: 404 });
  product = await api(`/products/${slug}`);

  document.title = `${product.name} | ${t("siteName")}`;
  const image = document.getElementById("product-image");
  image.src = product.image;
  image.alt = product.imageAlt;
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-description").textContent =
    product.description;
  document.getElementById("feature-list").replaceChildren(
    ...product.features.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
  fillProduct(document.getElementById("product-info"), product);
  renderSizes();
  renderReviews();
  document.getElementById("content").hidden = false;
})().catch((err) =>
  showLoadError(err, err.status === 404 ? t("productNotFound") : undefined),
);
