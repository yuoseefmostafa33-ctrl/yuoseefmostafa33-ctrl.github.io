"use strict";

/**
 * Texts that JavaScript writes into the shop pages, in both languages.
 * The page language comes from <html lang="...">. The texts written directly in the
 * HTML files live in the HTML files themselves (English in /, Arabic in /ar/).
 */
const LANG = document.documentElement.lang === "ar" ? "ar" : "en";

/** Arabic counting: 1 = singular, 2 = dual, 3 to 10 = plural, 11 and above = singular noun. */
const arCount = (n, one, two, few, many) =>
  n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`;

const STRINGS = {
  en: {
    currency: "EGP",
    all: "All",
    siteName: "Saliner Store",
    free: "Free",
    oneSize: "One size",
    size: ({ size }) => `Size ${size}`,
    soldOutLabel: ({ label }) => `${label}, sold out`,
    ratingShort: ({ rating }) => `${rating} out of 5`,
    rating: ({ average, count }) =>
      `${average} out of 5 (${count} review${count > 1 ? "s" : ""})`,
    products: ({ n }) => `${n} product${n === 1 ? "" : "s"}`,
    items: ({ n }) => `${n} item${n === 1 ? "" : "s"}`,
    chooseSize: "Please choose a size first.",
    maxInCart:
      "You already have the maximum available of this size in your cart.",
    lowStock: ({ n }) => `Only ${n} left in this size.`,
    added: "Added to your cart.",
    viewCart: "View cart",
    productNotFound: "We could not find this product.",
    qtyLabel: ({ name, size }) => `Quantity for ${name}, ${size}`,
    remove: "Remove",
    removeLabel: ({ name, size }) => `Remove ${name}, ${size}`,
    name: "Please enter your full name.",
    phone:
      "Please enter a valid Egyptian mobile number, for example 01012345678.",
    governorate: "Please choose your governorate.",
    address: "Please enter your full delivery address.",
    reviewCart: "Review your cart",
    placing: "Placing your order\u2026",
    placeOrder: "Place order",
    connection: "Connection problem. Please check your internet and try again.",
    genericError: "Something went wrong. Please try again.",
    total: ({ price }) => `Total: ${price}`,
    orderLine: ({ qty, name, size, price }) =>
      `${qty} \u00d7 ${name} (${size}) \u2013 ${price}`,
  },
  ar: {
    currency: "ج.م",
    all: "الكل",
    siteName: "سالينر ستور",
    free: "مجاني",
    oneSize: "مقاس واحد",
    size: ({ size }) => `مقاس ${size}`,
    soldOutLabel: ({ label }) => `${label}، نفدت الكمية`,
    ratingShort: ({ rating }) => `${rating} من 5`,
    rating: ({ average, count }) =>
      `${average} من 5 (${arCount(count, "تقييم واحد", "تقييمان", "تقييمات", "تقييمًا")})`,
    products: ({ n }) => arCount(n, "منتج واحد", "منتجان", "منتجات", "منتجًا"),
    items: ({ n }) => arCount(n, "قطعة واحدة", "قطعتان", "قطع", "قطعة"),
    chooseSize: "من فضلك اختر المقاس أولًا.",
    maxInCart: "لديك في السلة أقصى كمية متاحة من هذا المقاس.",
    lowStock: ({ n }) =>
      n === 1
        ? "متبقي قطعة واحدة فقط من هذا المقاس."
        : n === 2
          ? "متبقي قطعتان فقط من هذا المقاس."
          : `متبقي ${n} قطع فقط من هذا المقاس.`,
    added: "تمت الإضافة إلى السلة.",
    viewCart: "عرض السلة",
    productNotFound: "لم نعثر على هذا المنتج.",
    qtyLabel: ({ name, size }) => `الكمية: ${name}، ${size}`,
    remove: "حذف",
    removeLabel: ({ name, size }) => `حذف ${name}، ${size}`,
    name: "من فضلك اكتب اسمك بالكامل.",
    phone: "من فضلك اكتب رقم موبايل مصري صحيح، مثال: 01012345678.",
    governorate: "من فضلك اختر المحافظة.",
    address: "من فضلك اكتب عنوان التوصيل بالتفصيل.",
    reviewCart: "راجع السلة",
    placing: "جاري إرسال طلبك\u2026",
    placeOrder: "تأكيد الطلب",
    connection: "هناك مشكلة في الاتصال. تأكد من الإنترنت وحاول مرة أخرى.",
    genericError: "حدث خطأ ما. من فضلك حاول مرة أخرى.",
    total: ({ price }) => `الإجمالي: ${price}`,
    orderLine: ({ qty, name, size, price }) =>
      `${qty} \u00d7 ${name} (${size}) \u2013 ${price}`,
  },
};

/** Looks up a text. `vars` fills the placeholders of texts that take values. */
const t = (key, vars = {}) => {
  const text = STRINGS[LANG][key] ?? STRINGS.en[key];
  return typeof text === "function" ? text(vars) : text;
};

/** Points the language link in the header at the same page in the other language, keeping ?slug=... */
(() => {
  const link = document.getElementById("lang-switch");
  if (!link) return;
  const path = location.pathname;
  const other = LANG === "ar" ? path.replace(/^\/ar/, "") || "/" : `/ar${path}`;
  link.href = other + location.search;
})();
