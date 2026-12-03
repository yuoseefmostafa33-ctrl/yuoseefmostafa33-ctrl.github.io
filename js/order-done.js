"use strict";

/** Confirmation page. The order summary was saved in sessionStorage by the checkout page. */

let order = null;
try {
  order = JSON.parse(sessionStorage.getItem("saliner-last-order"));
} catch {
  /* ignore: handled below */
}

if (!order) {
  location.replace("index.html");
} else {
  document.getElementById("order-code").textContent = order.code;
  document.getElementById("order-total").textContent = t("total", {
    price: egp(order.total),
  });
  document.getElementById("order-items").replaceChildren(
    ...order.items.map((item) => {
      const li = document.createElement("li");
      li.textContent = t("orderLine", {
        qty: item.qty,
        name: item.name,
        size: sizeName(item.size),
        price: egp(item.unitPrice * item.qty),
      });
      return li;
    }),
  );
  document.getElementById("page-title").focus();
}
