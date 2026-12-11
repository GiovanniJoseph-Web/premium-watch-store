/* ===========================================================
   EASY-TO-EDIT DATA — change names, prices, flags and copy here
   One entry per image in /assets. To add a watch, drop the image
   in /assets and add one more object to PRODUCTS.
   Prices are in Egyptian pounds (EGP / ج.م).
   category and style keys stay in English (used by the filters);
   CAT_AR / STYLE_AR below hold the Arabic labels shown on the page.
   =========================================================== */
const IMG = n => `assets/IMG-20261211-WA${String(n).padStart(4, "0")}.jpg`;

const CAT_AR   = { Sport: "رياضية", Dress: "كلاسيك", Chronograph: "كرونوغراف", Skeleton: "هيكلية" };
const STYLE_AR = { Round: "دائرية", Square: "مربعة", Sculpted: "منحوتة" };

const PRODUCTS = [
  { id: 0,  name: "Verde Tachymeter",  category: "Sport",       style: "Round",    price: 289, oldPrice: 349, rating: 4.7, reviews: 128, best: true,  featured: false, tag: "خصم",
    desc: "ميناء أخضر بتدرّج شمسي وثلاث عدادات فرعية وإطار تاكيمتر بلمعة السيراميك. اتصممت للسباقات، وأنيقة كفاية للشغل.",
    specs: { "العلبة": "ستانلس 42 مم", "الحركة": "كوارتز كرونوغراف", "مقاومة الماء": "50 متر", "السوار": "ستانلس بقفل قابل للطي" } },
  { id: 1,  name: "Carré Noir",        category: "Dress",       style: "Square",   price: 249, oldPrice: null, rating: 4.8, reviews: 94,  best: true,  featured: false, tag: "",
    desc: "علبة مربعة من الستانلس بمسامير ظاهرة وميناء فحمي بأرقام رومانية. هادية، هندسية، وليها شخصية.",
    specs: { "العلبة": "ستانلس 35 مم", "الحركة": "كوارتز", "مقاومة الماء": "30 متر", "السوار": "ستانلس بمسامير" } },
  { id: 2,  name: "Argent Velocity",   category: "Sport",       style: "Round",    price: 269, oldPrice: 319, rating: 4.5, reviews: 76,  best: false, featured: false, tag: "خصم",
    desc: "ميناء فضي أبيض بمسارات متداخلة وعقارب كرونوغراف حمراء، داخل إطار أسود جريء.",
    specs: { "العلبة": "ستانلس 44 مم", "الحركة": "كوارتز كرونوغراف", "مقاومة الماء": "50 متر", "السوار": "ستانلس بقفل بزر ضغط" } },
  { id: 3,  name: "Océan Azur",        category: "Dress",       style: "Round",    price: 199, oldPrice: null, rating: 4.6, reviews: 142, best: true,  featured: false, tag: "",
    desc: "ميناء تركواز بنقش دوائر دقيق ومؤشرات رفيعة. أسهل ساعة في المجموعة تلبسها كل يوم.",
    specs: { "العلبة": "ستانلس 40 مم", "الحركة": "كوارتز", "مقاومة الماء": "30 متر", "السوار": "ستانلس ثلاثي الحلقات" } },
  { id: 4,  name: "Abyss Skeleton",    category: "Chronograph", style: "Round",    price: 329, oldPrice: 399, rating: 4.9, reviews: 211, best: true,  featured: true,  tag: "خصم",
    desc: "ميناء أزرق ليلي مفتوح عشان تشوف الحركة من جوه، بإطار مسنّن وعداد فرعي لـ 24 ساعة.",
    specs: { "العلبة": "ستانلس 43 مم", "الحركة": "كوارتز كرونوغراف", "مقاومة الماء": "50 متر", "السوار": "ستانلس بقفل قابل للطي" } },
  { id: 5,  name: "Opéra Brun",        category: "Chronograph", style: "Round",    price: 259, oldPrice: null, rating: 4.4, reviews: 63,  best: false, featured: false, tag: "",
    desc: "أرقام رومانية بيضاء كبيرة على ميناء بني شوكولاتة، مع نافذة تاريخ وعدادين فرعيين. كلاسيك للسهرات.",
    specs: { "العلبة": "ستانلس 40 مم", "الحركة": "كوارتز كرونوغراف", "مقاومة الماء": "30 متر", "السوار": "ستانلس ثلاثي الحلقات" } },
  { id: 6,  name: "Duo Carré Set",     category: "Skeleton",    style: "Square",   price: 459, oldPrice: 549, rating: 4.8, reviews: 57,  best: false, featured: true,  tag: "طقم",
    desc: "الموديل الهيكلي المربع بتشطيبين: فضي مطفي وأسود مات. البس واحدة واهدي التانية، أو بدّل حسب مزاجك.",
    specs: { "العلبة": "ستانلس / PVD أسود 42 مم", "الحركة": "كوارتز كرونوغراف", "مقاومة الماء": "50 متر", "السوار": "ستانلس بتشطيبين" } },
  { id: 7,  name: "Tonneau Argent",    category: "Skeleton",    style: "Sculpted", price: 379, oldPrice: null, rating: 4.7, reviews: 88,  best: true,  featured: false, tag: "جديد",
    desc: "علبة على شكل برميل بتشطيب فضي مطفي ولمسات زرقاء وميناء هيكلي بنقش دانتيل.",
    specs: { "العلبة": "ستانلس 45 × 52 مم", "الحركة": "كوارتز كرونوغراف", "مقاومة الماء": "50 متر", "السوار": "ستانلس مدمج" } },
  { id: 8,  name: "Prisma Ivoire",     category: "Skeleton",    style: "Sculpted", price: 419, oldPrice: 499, rating: 4.9, reviews: 173, best: true,  featured: true,  tag: "خصم",
    desc: "علبة مصقولة الأوجه بتكمل في السوار من غير فواصل، وميناء فاتح بقطعة هندسية بلون الذهب الوردي في النص.",
    specs: { "العلبة": "ستانلس مصقول الأوجه 44 مم", "الحركة": "كوارتز", "مقاومة الماء": "30 متر", "السوار": "ستانلس مصقول الأوجه" } },
  { id: 9,  name: "Tourbillon Noir",   category: "Skeleton",    style: "Sculpted", price: 449, oldPrice: null, rating: 4.8, reviews: 101, best: false, featured: false, tag: "إصدار محدود",
    desc: "إطار أسود حوالين ميناء مفتوح، وفي النص تصميم بلون الذهب الوردي على طراز التوربيون وعقارب مضيئة.",
    specs: { "العلبة": "ستانلس 46 مم بإطار أسود", "الحركة": "كوارتز", "مقاومة الماء": "50 متر", "السوار": "ستانلس بقفل قابل للطي" } },
  { id: 10, name: "Prisma Nuit",       category: "Skeleton",    style: "Sculpted", price: 439, oldPrice: 519, rating: 5.0, reviews: 164, best: true,  featured: true,  tag: "خصم",
    desc: "أغمق إصداراتنا: إطار بطلاء أسود، وزجاج بدرجة زرقاء، وعقارب مضيئة فوق ميناء مفتوح.",
    specs: { "العلبة": "ستانلس مصقول الأوجه 44 مم", "الحركة": "كوارتز", "مقاومة الماء": "30 متر", "السوار": "ستانلس مصقول الأوجه بلونين" } }
];

const REVIEWS = [
  { name: "أحمد محمد", city: "القاهرة",    rating: 5, text: "اشتريت Prisma Nuit وبصراحة أحلى بكتير من الصور. تقيلة وشكلها فخم، والزجاج الأزرق بيلمع في أي إضاءة. كل الناس بتسألني جبتها منين." },
  { name: "عمر خالد",  city: "الإسكندرية", rating: 5, text: "جبت Carré Noir هدية لبابا في عيد ميلاده، ومن يومها مش بيقلعها. شكلها كلاسيك وراقي، وهو مبسوط بيها جدًا." },
  { name: "محمود علي", city: "الجيزة",     rating: 4, text: "التوصيل كان سريع والعلبة شيك جدًا، والنقش طلع زي ما طلبته بالظبط. خدمة العملاء محترمة وردّوا عليا في نفس اليوم." }
];

/* ===================== helpers ===================== */
const $ = (s, el = document) => el.querySelector(s);
const money = n => n.toLocaleString("en-US") + " ج.م";
const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const ratingHTML = p => `<div class="stars" aria-label="${p.rating} من 5">${stars(p.rating)}<small>${p.rating.toFixed(1)} (${p.reviews})</small></div>`;
const priceHTML = p => `<div><span class="price">${money(p.price)}</span>${p.oldPrice ? `<span class="old">${money(p.oldPrice)}</span>` : ""}</div>`;

function cardHTML(p, i = 0) {
  return `<article class="card" style="animation-delay:${Math.min(i, 8) * 45}ms">
    ${p.tag ? `<span class="badge">${p.tag}</span>` : ""}
    <div class="card-img" data-open="${p.id}"><img src="${IMG(p.id)}" alt="ساعة ${p.name}" loading="lazy"></div>
    <div class="card-body">
      <p class="text-xs text-silver">${CAT_AR[p.category]} · ${STYLE_AR[p.style]}</p>
      <h3>${p.name}</h3>${ratingHTML(p)}${priceHTML(p)}
      <button class="btn-line" data-open="${p.id}">عرض التفاصيل</button>
    </div></article>`;
}

/* ===================== collection + filters ===================== */
const state = { cat: "all", style: "all", price: "all", sort: "featured" };
const grid = $("#grid");

function buildControls() {
  const cats = ["all", ...new Set(PRODUCTS.map(p => p.category))];
  $("#catChips").innerHTML = cats.map(c => `<button class="chip ${c === "all" ? "on" : ""}" data-cat="${c}">${c === "all" ? "كل الساعات" : CAT_AR[c]}</button>`).join("");
  [...new Set(PRODUCTS.map(p => p.style))].forEach(s => $("#styleSel").insertAdjacentHTML("beforeend", `<option value="${s}">${STYLE_AR[s]}</option>`));
}

function render() {
  const [min, max] = state.price === "all" ? [0, 1e9] : state.price.split("-").map(Number);
  let list = PRODUCTS.filter(p =>
    (state.cat === "all" || p.category === state.cat) &&
    (state.style === "all" || p.style === state.style) &&
    p.price >= min && p.price < max);
  const sorts = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, featured: (a, b) => a.id - b.id };
  list.sort(sorts[state.sort]);
  grid.innerHTML = list.map(cardHTML).join("");
  $("#empty").classList.toggle("hidden", list.length > 0);
  $("#resultCount").textContent = `عرض ${list.length} من ${PRODUCTS.length} ساعة`;
}

$("#catChips").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  state.cat = b.dataset.cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
  render();
});
$("#styleSel").onchange = e => { state.style = e.target.value; render(); };
$("#priceSel").onchange = e => { state.price = e.target.value; render(); };
$("#sortSel").onchange  = e => { state.sort = e.target.value; render(); };
$("#resetBtn").onclick = () => {
  Object.assign(state, { cat: "all", style: "all", price: "all", sort: "featured" });
  ["styleSel", "priceSel", "sortSel"].forEach(id => $("#" + id).selectedIndex = 0);
  document.querySelectorAll(".chip").forEach((c, i) => c.classList.toggle("on", i === 0));
  render();
};

/* ===================== best sellers + featured ===================== */
function renderStatic() {
  $("#bestGrid").innerHTML = PRODUCTS.filter(p => p.best).map(cardHTML).join("");
  $("#featuredList").innerHTML = PRODUCTS.filter(p => p.featured).map((p, i) => `
    <article class="feat reveal ${i % 2 ? "flip" : ""}">
      <img class="feat-img" src="${IMG(p.id)}" alt="ساعة ${p.name}" loading="lazy" data-open="${p.id}">
      <div>
        <p class="text-sm text-gold">مميزة · ${CAT_AR[p.category]}</p>
        <h3 class="h2 mt-2">${p.name}</h3>
        <p class="mt-5 max-w-md leading-relaxed text-silver">${p.desc}</p>
        <div class="mt-5 flex items-center gap-5 text-xl">${priceHTML(p)}${ratingHTML(p)}</div>
        <button class="btn-gold mt-8" data-open="${p.id}">عرض التفاصيل</button>
      </div>
    </article>`).join("");
  $("#reviews").innerHTML = REVIEWS.map(r => `<figure class="review reveal"><div class="stars">${stars(r.rating)}</div><p>“${r.text}”</p><b>${r.name}</b><span>${r.city}</span></figure>`).join("");
}

/* ===================== modal ===================== */
const modal = $("#modal");
let lastFocus = null, current = null;
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === +id); if (!p) return;
  current = p; lastFocus = document.activeElement;
  $("#mImg").src = IMG(p.id); $("#mImg").alt = "ساعة " + p.name;
  $("#mCat").textContent = `${CAT_AR[p.category]} · ${STYLE_AR[p.style]}`;
  $("#mTitle").textContent = p.name;
  $("#mRating").innerHTML = ratingHTML(p);
  $("#mPrice").innerHTML = `<span class="price text-2xl">${money(p.price)}</span>${p.oldPrice ? `<span class="old">${money(p.oldPrice)}</span>` : ""}`;
  $("#mDesc").textContent = p.desc;
  $("#mSpecs").innerHTML = Object.entries(p.specs).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join("");
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("lock");
  $(".modal-x").focus();
}
function closeModal() {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock");
  lastFocus && lastFocus.focus();
}
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2200);
}
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]"); if (o) return openModal(o.dataset.open);
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
$("#mBuy").onclick = () => { toast(`تمت إضافة ${current.name} إلى السلة`); closeModal(); };

/* ===================== nav + reveal ===================== */
const nav = $("#nav"), menuBtn = $("#menuBtn");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
menuBtn.onclick = () => {
  const open = nav.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", open);
};
document.querySelectorAll("#mobileNav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", false); }));

function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ===================== init ===================== */
buildControls(); render(); renderStatic(); initReveal();
$("#yr").textContent = new Date().getFullYear();
