"use strict";

/** Cart page: change quantities, remove items and continue to checkout. */

const linesBox = document.getElementById("cart-lines");
let shippingFee = 0;

async function draw(focusId) {
  const { lines, subtotal } = await loadCartLines();

  document.getElementById("empty-cart").hidden = lines.length > 0;
  document.getElementById("cart-content").hidden = lines.length === 0;
  if (!lines.length) {
    document.getElementById("page-title").focus();
    return;
  }

  linesBox.replaceChildren(
    ...lines.map((line) => {
      const { product, size, qty, max } = line;
      const id = `qty-${product.slug}-${size}`;
      const row = fromTemplate("cart-line-template", {
        name: product.name,
        meta: `${sizeName(size)} \u00b7 ${egp(product.price)}`,
        qtyLabel: t("qtyLabel", { name: product.name, size: sizeName(size) }),
        lineTotal: egp(product.price * qty),
        removeText: t("remove"),
      });
      const img = row.querySelector("img");
      img.src = product.image;
      img.alt = product.imageAlt;
      row.querySelector("h2 a").href =
        `product.html?slug=${encodeURIComponent(product.slug)}`;

      row.querySelector("label").htmlFor = id;
      const input = row.querySelector("input");
      input.id = id;
      input.max = max;
      input.value = qty;
      input.addEventListener("change", () => {
        const wanted = Math.round(Number(input.value)) || 1;
        Cart.setQty(product.slug, size, Math.min(wanted, max));
        draw(id).catch(showLoadError);
      });

      const remove = row.querySelector("button");
      remove.setAttribute(
        "aria-label",
        t("removeLabel", { name: product.name, size: sizeName(size) }),
      );
      remove.addEventListener("click", () => {
        Cart.remove(product.slug, size);
        draw().catch(showLoadError);
      });
      return row;
    }),
  );

  fillSummary(subtotal, shippingFee);
  if (focusId) document.getElementById(focusId)?.focus();
  else document.getElementById("page-title").focus(); // after removing a line, return to a stable spot
}

(async () => {
  shippingFee = (await api("/config")).shippingFee;
  await draw();
  window.scrollTo(0, 0);
})().catch(showLoadError);
