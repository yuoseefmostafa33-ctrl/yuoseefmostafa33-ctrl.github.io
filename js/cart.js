"use strict";

/**
 * Shopping cart kept in localStorage.
 * It stores only product, size and quantity. Prices always come from the server.
 */
const Cart = (() => {
  const KEY = "saliner-cart-v1";
  const MAX_QTY = 10;
  const listeners = [];

  const isValid = (i) =>
    i &&
    typeof i.slug === "string" &&
    typeof i.size === "string" &&
    Number.isInteger(i.qty) &&
    i.qty > 0 &&
    i.qty <= MAX_QTY;

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(saved) ? saved.filter(isValid) : [];
    } catch {
      return [];
    }
  }

  let items = load();
  const notify = () => listeners.forEach((fn) => fn());
  const find = (slug, size) =>
    items.find((i) => i.slug === slug && i.size === size);

  function commit() {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage blocked (private mode): the cart still works until the page closes */
    }
    notify();
  }

  // Keep several open tabs in sync.
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      items = load();
      notify();
    }
  });

  return {
    MAX_QTY,
    get items() {
      return items.map((i) => ({ ...i }));
    },
    count: () => items.reduce((n, i) => n + i.qty, 0),
    qtyOf: (slug, size) => find(slug, size)?.qty ?? 0,
    add(slug, size, qty = 1) {
      const line = find(slug, size);
      if (line) line.qty = Math.min(MAX_QTY, line.qty + qty);
      else items.push({ slug, size, qty: Math.min(MAX_QTY, qty) });
      commit();
    },
    setQty(slug, size, qty) {
      const line = find(slug, size);
      if (!line) return;
      line.qty = Math.max(1, Math.min(MAX_QTY, qty));
      commit();
    },
    remove(slug, size) {
      items = items.filter((i) => !(i.slug === slug && i.size === size));
      commit();
    },
    clear() {
      items = [];
      commit();
    },
    onChange(fn) {
      listeners.push(fn);
    },
  };
})();
