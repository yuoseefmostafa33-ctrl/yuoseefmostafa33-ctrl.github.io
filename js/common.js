/**
 * Static demo build: this copy of the shop has no Node server behind it.
 * The shim below answers the shop's /api requests from the baked demo catalog;
 * checkout.js sends the order through WhatsApp instead of saving it.
 * Everything else in the project is unchanged. (Generated file, excluded from lint.)
 */
{
  const SALINER_PRODUCTS_EN = [{"slug":"zip-up-hoodie-black","name":"Zip-Up Hoodie, Black","category":{"slug":"hoodies-sweatshirts","name":"Hoodies & Sweatshirts"},"color":"Black","description":"A heavyweight zip-up hoodie with a relaxed, boxy fit and a roomy hood.","features":["Full-length front zip","Kangaroo pockets","Ribbed cuffs and hem"],"price":650,"oldPrice":null,"discountPercent":null,"image":"/images/products/01-black-zip-hoodie.jpg","imageAlt":"Black zip-up hoodie with a relaxed boxy fit","sizes":[{"size":"S","stock":8},{"size":"M","stock":14},{"size":"L","stock":16},{"size":"XL","stock":10},{"size":"XXL","stock":5}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"waffle-texture-hoodie-black","name":"Waffle-Texture Hoodie, Black","category":{"slug":"hoodies-sweatshirts","name":"Hoodies & Sweatshirts"},"color":"Black","description":"A pullover hoodie in a textured waffle knit that looks sharp and stays comfortable.","features":["Waffle-knit texture","Front pouch pocket","Adjustable drawstring hood"],"price":600,"oldPrice":null,"discountPercent":null,"image":"/images/products/19-black-waffle-hoodie.jpg","imageAlt":"Black pullover hoodie with a waffle-knit texture","sizes":[{"size":"S","stock":6},{"size":"M","stock":12},{"size":"L","stock":15},{"size":"XL","stock":9},{"size":"XXL","stock":4}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"printed-crewneck-sweatshirt-white","name":"Printed Crewneck Sweatshirt, White","category":{"slug":"hoodies-sweatshirts","name":"Hoodies & Sweatshirts"},"color":"White","description":"A soft white crewneck sweatshirt with a camping-themed graphic on the chest.","features":["Soft brushed interior","Drop-shoulder fit","Printed chest graphic"],"price":550,"oldPrice":null,"discountPercent":null,"image":"/images/products/20-white-printed-sweatshirt.jpg","imageAlt":"White crewneck sweatshirt with a camping tent print","sizes":[{"size":"S","stock":7},{"size":"M","stock":11},{"size":"L","stock":13},{"size":"XL","stock":8},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"faux-leather-bomber-jacket-black","name":"Faux Leather Bomber Jacket, Black","category":{"slug":"jackets","name":"Jackets"},"color":"Black","description":"A clean black bomber in faux leather with a ribbed collar, cuffs and hem.","features":["Faux leather shell","Front zip closure","Ribbed trims"],"price":1200,"oldPrice":null,"discountPercent":null,"image":"/images/products/02-black-leather-bomber.jpg","imageAlt":"Black faux leather bomber jacket with ribbed collar","sizes":[{"size":"S","stock":4},{"size":"M","stock":8},{"size":"L","stock":10},{"size":"XL","stock":6},{"size":"XXL","stock":2}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"fleece-lined-leather-jacket-brown","name":"Fleece-Lined Leather Jacket, Brown","category":{"slug":"jackets","name":"Jackets"},"color":"Brown","description":"A brown leather-look jacket with a warm fleece lining for cold days.","features":["Warm fleece lining","Zip chest pocket","Stand collar"],"price":2200,"oldPrice":null,"discountPercent":null,"image":"/images/products/17-brown-leather-jacket.jpg","imageAlt":"Brown leather jacket with a warm fleece lining","sizes":[{"size":"S","stock":3},{"size":"M","stock":6},{"size":"L","stock":7},{"size":"XL","stock":5},{"size":"XXL","stock":2}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"shirt-jacket-light-blue","name":"Shirt Jacket, Light Blue","category":{"slug":"jackets","name":"Jackets"},"color":"Light Blue","description":"A light blue shirt jacket you can wear as a layer over a tee or on its own.","features":["Button-front closure","Two chest flap pockets","Soft suede-feel fabric"],"price":750,"oldPrice":null,"discountPercent":null,"image":"/images/products/18-light-blue-shirt-jacket.jpg","imageAlt":"Light blue button-up shirt jacket with chest pockets","sizes":[{"size":"S","stock":5},{"size":"M","stock":9},{"size":"L","stock":11},{"size":"XL","stock":7},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"oversized-sleeveless-tank-white","name":"Oversized Sleeveless Tank, White","category":{"slug":"t-shirts-tanks","name":"T-Shirts & Tanks"},"color":"White","description":"An oversized white tank with a bold painted-style print on the back.","features":["Oversized cut","Bold back print","Breathable cotton feel"],"price":300,"oldPrice":null,"discountPercent":null,"image":"/images/products/12-white-yes-tank.jpg","imageAlt":"White oversized sleeveless tank with a large red back print","sizes":[{"size":"S","stock":10},{"size":"M","stock":18},{"size":"L","stock":20},{"size":"XL","stock":12},{"size":"XXL","stock":6}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"wide-leg-sweatpants-grey","name":"Wide-Leg Sweatpants, Grey","category":{"slug":"pants","name":"Pants"},"color":"Grey","description":"Grey wide-leg sweatpants with a loose drape and a comfortable elastic waist.","features":["Wide straight leg","Elastic waistband","Soft fleece fabric"],"price":900,"oldPrice":1200,"discountPercent":25,"image":"/images/products/06-grey-wide-sweatpants-model.jpg","imageAlt":"Model wearing grey wide-leg sweatpants with white sneakers","sizes":[{"size":"S","stock":6},{"size":"M","stock":12},{"size":"L","stock":14},{"size":"XL","stock":9},{"size":"XXL","stock":4}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"jogger-pants-white","name":"Jogger Pants, White","category":{"slug":"pants","name":"Pants"},"color":"White","description":"White joggers built around clean details, from the waistband to the knee panels.","features":["Textured elastic waistband","Drawstring with metal tips and knot detail","Knee panel stitching"],"price":900,"oldPrice":1200,"discountPercent":25,"image":"/images/products/08-white-joggers-details.jpg","imageAlt":"Close-up details of white jogger pants: waistband, drawstring and knee panels","sizes":[{"size":"S","stock":5},{"size":"M","stock":10},{"size":"L","stock":12},{"size":"XL","stock":8},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"hoodie-tracksuit-set-grey","name":"Hoodie Tracksuit Set, Grey","category":{"slug":"tracksuit-sets","name":"Tracksuit Sets"},"color":"Grey","description":"A matching grey set: a hooded sweatshirt with a front pocket and drawstring pants.","features":["Hoodie and pants included","Front pouch pocket","Elastic cuffs and drawstring waist"],"price":1500,"oldPrice":1650,"discountPercent":9,"image":"/images/products/15-grey-hoodie-tracksuit-set.jpg","imageAlt":"Grey hoodie and matching sweatpants tracksuit set","sizes":[{"size":"S","stock":4},{"size":"M","stock":9},{"size":"L","stock":11},{"size":"XL","stock":7},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"half-zip-tracksuit-set-black","name":"Half-Zip Tracksuit Set, Black","category":{"slug":"tracksuit-sets","name":"Tracksuit Sets"},"color":"Black","description":"A black set with a half-zip top and straight-leg pants for a clean, sporty look.","features":["Half-zip top and pants included","Stand collar","Straight-leg pants"],"price":1500,"oldPrice":1650,"discountPercent":9,"image":"/images/products/16-black-halfzip-tracksuit-set.jpg","imageAlt":"Black half-zip top with matching straight-leg pants","sizes":[{"size":"S","stock":4},{"size":"M","stock":8},{"size":"L","stock":10},{"size":"XL","stock":6},{"size":"XXL","stock":2}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"distressed-baseball-cap-black","name":"Distressed Baseball Cap, Black","category":{"slug":"caps","name":"Caps"},"color":"Black","description":"A black baseball cap with a worn-in, frayed brim.","features":["Distressed finish","Curved brim","Adjustable fit"],"price":200,"oldPrice":null,"discountPercent":null,"image":"/images/products/10-black-distressed-cap.jpg","imageAlt":"Black baseball cap with a distressed frayed brim","sizes":[{"size":"ONE","stock":40}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"distressed-baseball-cap-beige","name":"Distressed Baseball Cap, Beige","category":{"slug":"caps","name":"Caps"},"color":"Beige","description":"A beige baseball cap with a worn-in, frayed brim.","features":["Distressed finish","Curved brim","Adjustable fit"],"price":150,"oldPrice":null,"discountPercent":null,"image":"/images/products/13-beige-cap.jpg","imageAlt":"Beige baseball cap with a distressed frayed brim","sizes":[{"size":"ONE","stock":35}],"inStock":true,"rating":{"average":null,"count":0}}];
  const SALINER_PRODUCTS_AR = [{"slug":"zip-up-hoodie-black","name":"هودي بسحاب، أسود","category":{"slug":"hoodies-sweatshirts","name":"هوديز وسويت شيرت"},"color":"أسود","description":"هودي سميك بسحاب كامل وقصّة واسعة مريحة وكابوشن واسع.","features":["سحاب أمامي كامل","جيوب أمامية","أساور وحافة مطاطية"],"price":650,"oldPrice":null,"discountPercent":null,"image":"/images/products/01-black-zip-hoodie.jpg","imageAlt":"هودي أسود بسحاب وقصّة واسعة","sizes":[{"size":"S","stock":8},{"size":"M","stock":14},{"size":"L","stock":16},{"size":"XL","stock":10},{"size":"XXL","stock":5}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"waffle-texture-hoodie-black","name":"هودي بخامة وافل، أسود","category":{"slug":"hoodies-sweatshirts","name":"هوديز وسويت شيرت"},"color":"أسود","description":"هودي بخامة وافل مميزة، شكله أنيق وملمسه مريح طوال اليوم.","features":["خامة وافل بملمس بارز","جيب أمامي","كابوشن بخيط للتحكم"],"price":600,"oldPrice":null,"discountPercent":null,"image":"/images/products/19-black-waffle-hoodie.jpg","imageAlt":"هودي أسود بخامة وافل","sizes":[{"size":"S","stock":6},{"size":"M","stock":12},{"size":"L","stock":15},{"size":"XL","stock":9},{"size":"XXL","stock":4}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"printed-crewneck-sweatshirt-white","name":"سويت شيرت مطبوع برقبة دائرية، أبيض","category":{"slug":"hoodies-sweatshirts","name":"هوديز وسويت شيرت"},"color":"أبيض","description":"سويت شيرت أبيض ناعم برقبة دائرية وطبعة على الصدر بطابع الرحلات والتخييم.","features":["بطانة داخلية ناعمة","قصّة واسعة بكتف نازل","طبعة على الصدر"],"price":550,"oldPrice":null,"discountPercent":null,"image":"/images/products/20-white-printed-sweatshirt.jpg","imageAlt":"سويت شيرت أبيض عليه رسمة خيمة تخييم","sizes":[{"size":"S","stock":7},{"size":"M","stock":11},{"size":"L","stock":13},{"size":"XL","stock":8},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"faux-leather-bomber-jacket-black","name":"جاكت بومبر جلد صناعي، أسود","category":{"slug":"jackets","name":"جاكتات"},"color":"أسود","description":"جاكت بومبر أسود من الجلد الصناعي بياقة وأساور وحافة مطاطية.","features":["خامة جلد صناعي","سحاب أمامي","حواف مطاطية"],"price":1200,"oldPrice":null,"discountPercent":null,"image":"/images/products/02-black-leather-bomber.jpg","imageAlt":"جاكت بومبر أسود من الجلد الصناعي بياقة مطاطية","sizes":[{"size":"S","stock":4},{"size":"M","stock":8},{"size":"L","stock":10},{"size":"XL","stock":6},{"size":"XXL","stock":2}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"fleece-lined-leather-jacket-brown","name":"جاكت جلد مبطّن بالفليس، بني","category":{"slug":"jackets","name":"جاكتات"},"color":"بني","description":"جاكت بني بمظهر الجلد ومبطّن بالفليس الدافئ لأيام البرد.","features":["بطانة فليس دافئة","جيب بسحاب على الصدر","ياقة عالية"],"price":2200,"oldPrice":null,"discountPercent":null,"image":"/images/products/17-brown-leather-jacket.jpg","imageAlt":"جاكت جلد بني مبطّن بالفليس الدافئ","sizes":[{"size":"S","stock":3},{"size":"M","stock":6},{"size":"L","stock":7},{"size":"XL","stock":5},{"size":"XXL","stock":2}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"shirt-jacket-light-blue","name":"جاكت قميص، أزرق فاتح","category":{"slug":"jackets","name":"جاكتات"},"color":"أزرق فاتح","description":"جاكت قميص أزرق فاتح يمكن ارتداؤه فوق تيشيرت أو بمفرده.","features":["إغلاق بالأزرار","جيبان على الصدر بغطاء","خامة ناعمة بملمس السويد"],"price":750,"oldPrice":null,"discountPercent":null,"image":"/images/products/18-light-blue-shirt-jacket.jpg","imageAlt":"جاكت قميص أزرق فاتح بجيوب على الصدر","sizes":[{"size":"S","stock":5},{"size":"M","stock":9},{"size":"L","stock":11},{"size":"XL","stock":7},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"oversized-sleeveless-tank-white","name":"تانك توب أوفر سايز بدون أكمام، أبيض","category":{"slug":"t-shirts-tanks","name":"تيشيرتات وتانك توب"},"color":"أبيض","description":"تانك توب أبيض واسع بطبعة جريئة على الظهر.","features":["قصّة واسعة","طبعة جريئة على الظهر","خامة قطنية تسمح بمرور الهواء"],"price":300,"oldPrice":null,"discountPercent":null,"image":"/images/products/12-white-yes-tank.jpg","imageAlt":"تانك توب أبيض واسع بطبعة حمراء كبيرة على الظهر","sizes":[{"size":"S","stock":10},{"size":"M","stock":18},{"size":"L","stock":20},{"size":"XL","stock":12},{"size":"XXL","stock":6}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"wide-leg-sweatpants-grey","name":"بنطلون سويت واسع، رمادي","category":{"slug":"pants","name":"بناطيل"},"color":"رمادي","description":"بنطلون سويت رمادي بقصّة واسعة وخصر مطاطي مريح.","features":["قصّة واسعة مستقيمة","خصر مطاطي","خامة فليس ناعمة"],"price":900,"oldPrice":1200,"discountPercent":25,"image":"/images/products/06-grey-wide-sweatpants-model.jpg","imageAlt":"موديل يرتدي بنطلون سويت رمادي واسع مع حذاء أبيض","sizes":[{"size":"S","stock":6},{"size":"M","stock":12},{"size":"L","stock":14},{"size":"XL","stock":9},{"size":"XXL","stock":4}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"jogger-pants-white","name":"بنطلون جوجر، أبيض","category":{"slug":"pants","name":"بناطيل"},"color":"أبيض","description":"بنطلون جوجر أبيض بتفاصيل نظيفة من الخصر حتى الركبة.","features":["خصر مطاطي بملمس بارز","خيط بأطراف معدنية وعقدة مميزة","خياطة على الركبة"],"price":900,"oldPrice":1200,"discountPercent":25,"image":"/images/products/08-white-joggers-details.jpg","imageAlt":"تفاصيل بنطلون جوجر أبيض: الخصر والخيط والركبة","sizes":[{"size":"S","stock":5},{"size":"M","stock":10},{"size":"L","stock":12},{"size":"XL","stock":8},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"hoodie-tracksuit-set-grey","name":"طقم ترينج بهودي، رمادي","category":{"slug":"tracksuit-sets","name":"أطقم ترينج"},"color":"رمادي","description":"طقم رمادي متناسق: هودي بجيب أمامي وبنطلون بخيط في الخصر.","features":["الطقم يشمل الهودي والبنطلون","جيب أمامي","أساور مطاطية وخيط في الخصر"],"price":1500,"oldPrice":1650,"discountPercent":9,"image":"/images/products/15-grey-hoodie-tracksuit-set.jpg","imageAlt":"طقم ترينج رمادي: هودي وبنطلون سويت متناسقان","sizes":[{"size":"S","stock":4},{"size":"M","stock":9},{"size":"L","stock":11},{"size":"XL","stock":7},{"size":"XXL","stock":3}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"half-zip-tracksuit-set-black","name":"طقم ترينج بسحاب نصفي، أسود","category":{"slug":"tracksuit-sets","name":"أطقم ترينج"},"color":"أسود","description":"طقم أسود بتوب بسحاب نصفي وبنطلون مستقيم لإطلالة رياضية أنيقة.","features":["الطقم يشمل التوب والبنطلون","ياقة عالية","بنطلون مستقيم"],"price":1500,"oldPrice":1650,"discountPercent":9,"image":"/images/products/16-black-halfzip-tracksuit-set.jpg","imageAlt":"توب أسود بسحاب نصفي مع بنطلون مستقيم متناسق","sizes":[{"size":"S","stock":4},{"size":"M","stock":8},{"size":"L","stock":10},{"size":"XL","stock":6},{"size":"XXL","stock":2}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"distressed-baseball-cap-black","name":"كاب بيسبول بتأثير مهترئ، أسود","category":{"slug":"caps","name":"كابات"},"color":"أسود","description":"كاب بيسبول أسود بحافة مهترئة بمظهر قديم.","features":["تأثير مهترئ","حافة منحنية","مقاس قابل للتعديل"],"price":200,"oldPrice":null,"discountPercent":null,"image":"/images/products/10-black-distressed-cap.jpg","imageAlt":"كاب بيسبول أسود بحافة مهترئة","sizes":[{"size":"ONE","stock":40}],"inStock":true,"rating":{"average":null,"count":0}},{"slug":"distressed-baseball-cap-beige","name":"كاب بيسبول بتأثير مهترئ، بيج","category":{"slug":"caps","name":"كابات"},"color":"بيج","description":"كاب بيسبول بيج بحافة مهترئة بمظهر قديم.","features":["تأثير مهترئ","حافة منحنية","مقاس قابل للتعديل"],"price":150,"oldPrice":null,"discountPercent":null,"image":"/images/products/13-beige-cap.jpg","imageAlt":"كاب بيسبول بيج بحافة مهترئة","sizes":[{"size":"ONE","stock":35}],"inStock":true,"rating":{"average":null,"count":0}}];
  const SALINER_CATEGORIES_EN = [{"slug":"hoodies-sweatshirts","name":"Hoodies & Sweatshirts"},{"slug":"jackets","name":"Jackets"},{"slug":"t-shirts-tanks","name":"T-Shirts & Tanks"},{"slug":"pants","name":"Pants"},{"slug":"tracksuit-sets","name":"Tracksuit Sets"},{"slug":"caps","name":"Caps"}];
  const SALINER_CATEGORIES_AR = [{"slug":"hoodies-sweatshirts","name":"هوديز وسويت شيرت"},{"slug":"jackets","name":"جاكتات"},{"slug":"t-shirts-tanks","name":"تيشيرتات وتانك توب"},{"slug":"pants","name":"بناطيل"},{"slug":"tracksuit-sets","name":"أطقم ترينج"},{"slug":"caps","name":"كابات"}];
  const SALINER_GOV_EN = ["Cairo","Giza","Alexandria","Qalyubia","Port Said","Suez","Dakahlia","Sharqia","Gharbia","Monufia","Beheira","Kafr El Sheikh","Damietta","Ismailia","Fayoum","Beni Suef","Minya","Assiut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matrouh","North Sinai","South Sinai"];
  const SALINER_GOV_AR = ["القاهرة","الجيزة","الإسكندرية","القليوبية","بورسعيد","السويس","الدقهلية","الشرقية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","الإسماعيلية","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];
  const salinerJson = (body, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  const salinerFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = String(input);
    if (!url.startsWith("/api/")) return salinerFetch(input, init);
    const [path, query = ""] = url.slice(4).split("?");
    const params = new URLSearchParams(query);
    const ar = params.get("lang") === "ar";
    if (path === "/config")
      return Promise.resolve(salinerJson({
        governorates: SALINER_GOV_EN.map((value, i) => ({ value, label: ar ? SALINER_GOV_AR[i] : value })),
        shippingFee: 0,
        supportPhone: "",
      }));
    if (path === "/categories")
      return Promise.resolve(salinerJson(ar ? SALINER_CATEGORIES_AR : SALINER_CATEGORIES_EN));
    if (path === "/products") {
      let list = [...(ar ? SALINER_PRODUCTS_AR : SALINER_PRODUCTS_EN)];
      const cat = params.get("category");
      if (cat) list = list.filter((p) => p.category.slug === cat);
      const sort = params.get("sort");
      if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
      else list.reverse(); // "newest": the server orders by id DESC, the reverse of the seed order
      return Promise.resolve(salinerJson(list));
    }
    const m = path.match(/^\/products\/([a-z0-9-]+)$/);
    if (m) {
      const p = (ar ? SALINER_PRODUCTS_AR : SALINER_PRODUCTS_EN).find((x) => x.slug === m[1]);
      return Promise.resolve(
        p ? salinerJson({ ...p, reviews: [] })
          : salinerJson({ error: "We could not find this product." }, 404),
      );
    }
    return Promise.resolve(salinerJson({ error: "Not available in the static demo." }, 404));
  };
}

"use strict";

/** Helpers shared by every page. Loaded after cart.js. */

const MAX_QTY = Cart.MAX_QTY;

const egp = (n) => `${n.toLocaleString("en-US")} ${t("currency")}`;
const sizeName = (size) =>
  size === "ONE" ? t("oneSize") : t("size", { size });

async function api(path) {
  let res;
  try {
    const lang =
      LANG === "ar" ? `${path.includes("?") ? "&" : "?"}lang=ar` : "";
    res = await fetch(`/api${path}${lang}`);
  } catch {
    throw new Error(
      `Could not reach the server for /api${path}. Is "npm start" still running?`,
    );
  }
  if (!res.ok)
    throw Object.assign(
      new Error(`/api${path} answered with status ${res.status}`),
      { status: res.status },
    );
  return res.json();
}

/**
 * Copies a <template> from the page and fills every element that has data-field="name".
 * Values are inserted as text, never as HTML, so product data can't inject markup.
 */
function fromTemplate(id, values = {}) {
  const template = document.getElementById(id);
  if (!template)
    throw new Error(`The template "${id}" is missing from this HTML page.`);
  const node = template.content.firstElementChild.cloneNode(true);
  for (const el of [node, ...node.querySelectorAll("[data-field]")]) {
    const value = values[el.dataset.field];
    if (el.dataset.field && value !== undefined) el.textContent = value;
  }
  return node;
}

function ratingText(rating) {
  return rating.count ? t("rating", rating) : "";
}

/** Fills the price, sale badge, sold-out badge and rating inside `root`. */
function fillProduct(root, p) {
  root.querySelector('[data-field="price"]').textContent = egp(p.price);

  const oldPrice = root.querySelector(".old-price");
  oldPrice.hidden = !p.oldPrice;
  if (p.oldPrice)
    oldPrice.querySelector('[data-field="oldPrice"]').textContent = egp(
      p.oldPrice,
    );

  const sale = root.querySelector('[data-badge="sale"]');
  sale.hidden = !p.discountPercent;
  if (p.discountPercent) sale.textContent = `-${p.discountPercent}%`;

  root.querySelector('[data-badge="soldout"]').hidden = p.inStock;

  const rating = root.querySelector('[data-field="rating"]');
  rating.textContent = ratingText(p.rating);
  rating.hidden = !rating.textContent;
}

function fillSummary(subtotal, shippingFee) {
  document.getElementById("sum-subtotal").textContent = egp(subtotal);
  document.getElementById("sum-shipping").textContent = shippingFee
    ? egp(shippingFee)
    : t("free");
  document.getElementById("sum-total").textContent = egp(
    subtotal + shippingFee,
  );
}

/** Turns the browser's "Cannot ... of null" into a sentence that says what to do. It means a tag in the HTML page is missing or damaged. */
function damagedPageHint(err) {
  return err instanceof TypeError && /null/.test(err.message)
    ? " A part of this HTML page is missing or damaged. Copy the original HTML file from the project zip."
    : "";
}

/**
 * Shows the error box and hides the parts of the page marked data-hide-on-error.
 * `err` is written under the message so the real cause is visible, and also logged to the console.
 */
function showLoadError(err, message) {
  if (err) console.error(err);
  if (message)
    document.getElementById("load-error-message").textContent = message;
  document.getElementById("load-error-details").textContent =
    `${err?.message ?? ""}${damagedPageHint(err)}`;
  document.getElementById("load-error").hidden = false;
  document.querySelectorAll("[data-hide-on-error]").forEach((el) => {
    el.hidden = true;
  });
}

/** Joins cart lines with live product data. Drops sold-out items and trims quantities to the stock. */
async function loadCartLines() {
  const catalog = new Map((await api("/products")).map((p) => [p.slug, p]));
  const lines = [];
  for (const item of Cart.items) {
    const product = catalog.get(item.slug);
    const stock = product?.sizes.find((s) => s.size === item.size)?.stock ?? 0;
    if (stock < 1) {
      Cart.remove(item.slug, item.size);
      continue;
    }
    const max = Math.min(MAX_QTY, stock);
    if (item.qty > max) Cart.setQty(item.slug, item.size, max);
    lines.push({ product, size: item.size, qty: Math.min(item.qty, max), max });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  return { lines, subtotal };
}

function updateCartCount() {
  document.getElementById("cart-count").textContent = Cart.count();
}
Cart.onChange(updateCartCount);
updateCartCount();

/** The support number is edited in the admin settings. The number in the HTML is the fallback. */
api("/config")
  .then(({ supportPhone }) => {
    const link = document.getElementById("support-phone");
    if (!link || !supportPhone) return;
    link.textContent = supportPhone;
    link.href = `tel:${supportPhone.replace(/[^\d+]/g, "")}`;
  })
  .catch(() => {});

