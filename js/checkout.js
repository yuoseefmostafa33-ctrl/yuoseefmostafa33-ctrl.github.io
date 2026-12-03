"use strict";

/** Checkout page: validates the form, sends the order and shows errors accessibly. */

const FIELDS = ["name", "phone", "governorate", "address"];
const form = document.getElementById("checkout-form");
const summary = document.getElementById("error-summary");
const errorList = document.getElementById("error-list");
const formError = document.getElementById("form-error");
const submitButton = document.getElementById("place-order");

/** Same rules as the server, so people get instant feedback. The server always checks again. */
function normalizePhone(raw) {
  return raw
    .replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x0660)
    .replace(/[\s-]/g, "")
    .replace(/^\+?20(?=1)/, "0");
}

function checkFields(data) {
  const errors = {};
  if (data.name.trim().length < 2) errors.name = t("name");
  if (!/^01[0125]\d{8}$/.test(normalizePhone(data.phone)))
    errors.phone = t("phone");
  if (!data.governorate) errors.governorate = t("governorate");
  if (data.address.trim().length < 10) errors.address = t("address");
  return errors;
}

function showErrors(errors) {
  const bad = FIELDS.filter((id) => errors[id]);

  for (const id of FIELDS) {
    const message = document.getElementById(`${id}-error`);
    message.textContent = errors[id] ?? "";
    message.hidden = !errors[id];
    document
      .getElementById(id)
      .setAttribute("aria-invalid", String(Boolean(errors[id])));
  }

  errorList.replaceChildren(
    ...bad.map((id) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${id}`;
      link.textContent = errors[id];
      link.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById(id).focus();
      });
      li.append(link);
      return li;
    }),
  );
  summary.hidden = bad.length === 0;
  if (bad.length) document.getElementById(bad[0]).focus();
}

function showFormError(message, offerCart) {
  formError.hidden = !message;
  formError.textContent = message;
  if (offerCart) {
    const link = document.createElement("a");
    link.href = "cart.html";
    link.textContent = t("reviewCart");
    formError.append(" ", link);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const errors = checkFields(data);
  showFormError("");
  showErrors(errors);
  if (Object.keys(errors).length) return;

  submitButton.disabled = true; // one click, one order
  submitButton.textContent = t("placing");

  try {
    // Static demo: there is no server to save the order, so build it locally
    // (same shape the confirmation page expects) and send it through WhatsApp.
    const [{ lines, subtotal }, config] = await Promise.all([loadCartLines(), api("/config")]);
    const items = lines.map((l) => ({ name: l.product.name, size: l.size, qty: l.qty, unitPrice: l.product.price }));
    const total = subtotal + config.shippingFee;
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "SAL-";
    for (let i = 0; i < 6; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
    const order = { code, subtotal, shipping: config.shippingFee, total, items };
    sessionStorage.setItem("saliner-last-order", JSON.stringify(order));

    const L = (en, ar) => (LANG === "ar" ? ar : en);
    const text = [
      L("New Saliner Store order", "طلب جديد من سالينر ستور") + " " + code,
      L("Name", "الاسم") + ": " + data.name,
      L("Phone", "الهاتف") + ": " + data.phone,
      L("Governorate", "المحافظة") + ": " + (document.getElementById("governorate").selectedOptions[0]?.textContent || data.governorate),
      L("Address", "العنوان") + ": " + data.address,
      ...(data.notes ? [L("Notes", "ملاحظات") + ": " + data.notes] : []),
      L("Items", "الطلبات") + ":",
      ...items.map((i) => "- " + i.name + " (" + i.size + ") x" + i.qty + " = " + i.unitPrice * i.qty + " " + t("currency")),
      L("Shipping", "الشحن") + ": " + (config.shippingFee ? config.shippingFee + " " + t("currency") : t("free")),
      L("Total", "الإجمالي") + ": " + total + " " + t("currency"),
    ].join("\n");
    window.open("https://wa.me/201024155916?text=" + encodeURIComponent(text), "_blank", "noopener");

    Cart.clear();
    location.href = "order-done.html";
    return;
  } catch {
    submitButton.disabled = false;
    submitButton.textContent = t("placeOrder");
    showFormError(t("connection"), false);
  }
});

(async () => {
  if (!Cart.count()) {
    location.replace("cart.html");
    return;
  }

  const [config, { lines, subtotal }] = await Promise.all([
    api("/config"),
    loadCartLines(),
  ]);
  if (!lines.length) {
    location.replace("cart.html");
    return;
  }

  document.getElementById("governorate").append(
    ...config.governorates.map(({ value, label }) => {
      const option = document.createElement("option");
      option.value = value; // the English name is what gets saved
      option.textContent = label;
      return option;
    }),
  );
  document.getElementById("item-count").textContent = t("items", {
    n: Cart.count(),
  });
  fillSummary(subtotal, config.shippingFee);
})().catch(showLoadError);

