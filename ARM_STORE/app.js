const WATCHES = [
  {
    id: "w1",
    name: "Vespera",
    price: 150,
    collection: "ARM ESSENTIAL SERIES",
    desc: "Vespera pairs a crisp, uncluttered dial with a slim case profile and a smooth dark strap, designed to sit comfortably under a cuff from morning meetings to evening plans.",
    specs: [
      "Dial: Clean minimalist face with subtle hour markers",
      "Strap: Smooth dark finish for daily versatility",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/1-1.jpeg",
    side: "images/1-2.jpeg",
    back: "images/1-3.jpeg"
  },
  {
    id: "w2",
    name: "Solis",
    price: 175,
    collection: "ARM LUMINA SERIES",
    desc: "Solis brings a warm golden tone to a calm minimalist silhouette, offering soft light reflection and balanced proportions that pair naturally with neutral outfits.",
    specs: [
      "Finish: Warm gold tone with clean dial balance",
      "Profile: Slim case with smooth wrist contour",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/2-1.jpeg",
    side: "images/2-2.jpeg",
    back: "images/2-3.jpeg"
  },
  {
    id: "w3",
    name: "Nori",
    price: 160,
    collection: "ARM NAVY SERIES",
    desc: "Nori combines a deep navy strap with a bright, easy-to-read dial and a clean metallic case, giving a calm contrast that matches ARM's signature navy identity.",
    specs: [
      "Strap: Deep navy with clean edge stitching",
      "Dial: Light understated face for clear legibility",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/3-1.jpeg",
    side: "images/3-2.jpeg",
    back: "images/3-3.jpeg"
  },
  {
    id: "w4",
    name: "Obsidian",
    price: 185,
    collection: "ARM MONOCHROME SERIES",
    desc: "Obsidian focuses on a quiet, unified dark look with minimal visual distraction, slim side lines, and a steady presence for everyday wear.",
    specs: [
      "Finish: Matte monochrome dark tone",
      "Case: Clean side contour with low-profile crown",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/4-1.jpeg",
    side: "images/4-2.jpeg",
    back: "images/4-3.jpeg"
  },
  {
    id: "w5",
    name: "Aurelia",
    price: 195,
    collection: "ARM CLASSIC SERIES",
    desc: "Aurelia is built around structured metallic links and a clear, poised dial, offering a neat everyday timepiece that transitions smoothly between casual and smart wear.",
    specs: [
      "Band: Structured metal link design",
      "Dial: Crisp minimalist layout with balanced spacing",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/5-1.jpeg",
    side: "images/5-2.jpeg",
    back: "images/5-3.jpeg"
  },
  {
    id: "w6",
    name: "Sienna",
    price: 145,
    collection: "ARM HERITAGE SERIES",
    desc: "Sienna features a warm tan strap alongside a clean, calm dial, bringing natural warmth and soft contrast to everyday minimalist styling.",
    specs: [
      "Strap: Warm tan tone with natural grain feel",
      "Dial: Soft minimalist face with fine hands",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/6-1.jpeg",
    side: "images/6-2.jpeg",
    back: "images/6-3.jpeg"
  },
  {
    id: "w7",
    name: "Rosetta",
    price: 180,
    collection: "ARM ROSE EDITION",
    desc: "Rosetta blends soft rose-gold case accents with deep navy tones, creating a refined, balanced piece that feels light and modern on the wrist.",
    specs: [
      "Accents: Soft rose-gold tone paired with navy",
      "Silhouette: Slim, lightweight everyday proportions",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/7-1.jpeg",
    side: "images/7-2.jpeg",
    back: "images/7-3.jpeg"
  },
  {
    id: "w8",
    name: "Amber",
    price: 155,
    collection: "ARM HERITAGE SERIES",
    desc: "Amber pairs a rich leather-toned strap with a clean light dial and slim side geometry, made for effortless daily wear with warm character.",
    specs: [
      "Strap: Warm leather-toned finish",
      "Case: Slim profile with neat buckle detail",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/8- 1.jpeg",
    side: "images/8-2 .jpeg",
    back: "images/8-3.jpeg"
  },
  {
    id: "w9",
    name: "Verdant",
    price: 165,
    collection: "ARM BOTANIC SERIES",
    desc: "Verdant introduces a deep forest green strap matched with a calm, clean dial, offering a subtle pop of nature while staying true to a minimalist look.",
    specs: [
      "Strap: Deep forest green tone",
      "Dial: Clean minimalist face with subtle detail",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/9-1.jpeg",
    side: "images/9-2.jpeg",
    back: "images/9-3.jpeg"
  },
  {
    id: "w10",
    name: "Merlot",
    price: 170,
    collection: "ARM ATELIER SERIES",
    desc: "Merlot pairs a deep burgundy strap with a quiet minimalist dial, giving a rich, understated look suited for both daytime and evening wear.",
    specs: [
      "Strap: Deep burgundy tone",
      "Dial: Calm minimalist layout with clean hands",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/10-1.jpeg",
    side: "images/10-2.jpeg",
    back: "images/10-3.jpeg"
  },
  {
    id: "w11",
    name: "Helios",
    price: 210,
    collection: "ARM LUMINA SERIES",
    desc: "Helios highlights a classic golden finish with clean lines across all three angles, offering a timeless minimalist piece that completes simple everyday looks.",
    specs: [
      "Finish: Classic golden tone across strap and case",
      "Detail: Balanced dial and clean clasp finish",
      "Views included: Front, Side profile, and Back"
    ],
    front: "images/11-1.jpeg",
    side: "images/11-2.jpeg",
    back: "images/11-3.jpeg"
  }
];

const homePageView = document.getElementById("homePageView");
const grid = document.getElementById("productsGrid");
const detailSection = document.getElementById("productDetailSection");
const cartPageSection = document.getElementById("cartPageSection");

const backFromDetailBtn = document.getElementById("backFromDetailBtn");
const backFromCartBtn = document.getElementById("backFromCartBtn");
const homeLogoLink = document.getElementById("homeLogoLink");
const navHomeLinks = document.querySelectorAll(".nav-home-link");

const mainImg = document.getElementById("mainDetailImage");
const thumbFront = document.getElementById("thumbFront");
const thumbSide = document.getElementById("thumbSide");
const thumbBack = document.getElementById("thumbBack");
const angleBtns = document.querySelectorAll(".angle-thumb");

const detailBreadcrumb = document.getElementById("detailBreadcrumb");
const detailCollection = document.getElementById("detailCollection");
const detailTitle = document.getElementById("detailTitle");
const detailDesc = document.getElementById("detailDescription");
const detailPrice = document.getElementById("detailPrice");
const detailSpecs = document.getElementById("detailSpecs");
const addBtn = document.getElementById("addToCartDetailBtn");

const cartBtn = document.getElementById("cartButton");
const cartPageItemsEl = document.getElementById("cartPageItems");
const cartPageTotalEl = document.getElementById("cartPageTotal");
const summaryPiecesCountEl = document.getElementById("summaryPiecesCount");
const cartCountEl = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");

const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

let selectedWatch = null;
let cart = [];

function showView(viewName, scrollToGrid = false) {
  homePageView.hidden = viewName !== "home";
  detailSection.hidden = viewName !== "detail";
  cartPageSection.hidden = viewName !== "cart";

  if (viewName === "home" && scrollToGrid) {
    const target = document.getElementById("watches-grid-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderGrid() {
  grid.innerHTML = WATCHES.map((w) => `
    <button type="button" class="watch-card-btn" data-id="${w.id}">
      <div class="watch-box">
        <img src="${w.front}" alt="${w.name}" class="watch-photo" loading="lazy" />
        <span class="watch-hover-tag">View Details →</span>
      </div>
      <div class="watch-meta">
        <span class="watch-name">${w.name}</span>
        <span class="watch-price">$${w.price}</span>
      </div>
    </button>
  `).join("");
}

function selectAngle(angle) {
  if (!selectedWatch) return;
  mainImg.src = selectedWatch[angle] || selectedWatch.front;
  mainImg.alt = `${selectedWatch.name} — ${angle} view`;
  angleBtns.forEach((b) => b.classList.toggle("active", b.dataset.angle === angle));
}

function openWatchPage(id) {
  const watch = WATCHES.find((w) => w.id === id);
  if (!watch) return;
  selectedWatch = watch;

  detailBreadcrumb.textContent = `ARM / Watches / ${watch.name}`;
  detailCollection.textContent = watch.collection;
  detailTitle.textContent = watch.name;
  detailDesc.textContent = watch.desc;
  detailPrice.textContent = `$${watch.price}`;
  detailSpecs.innerHTML = watch.specs.map((item) => `<li>• ${item}</li>`).join("");

  thumbFront.querySelector("img").src = watch.front;
  thumbSide.querySelector("img").src = watch.side;
  thumbBack.querySelector("img").src = watch.back;

  selectAngle("front");
  showView("detail");
}

function renderCartPage() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);

  cartCountEl.textContent = String(count);
  summaryPiecesCountEl.textContent = String(count);
  cartPageTotalEl.textContent = `$${total}`;

  if (!cart.length) {
    cartPageItemsEl.innerHTML = `
      <div class="empty-cart-box">
        <p>No timepieces selected yet.</p>
      </div>
    `;
    return;
  }

  cartPageItemsEl.innerHTML = cart.map((item) => `
    <article class="cart-detail-card">
      <img src="${item.front}" alt="${item.collection}" class="cart-card-img" />
      <div>
        <div class="cart-card-collection">${item.collection} • QTY ${item.qty}</div>
        <p class="cart-card-details">${item.desc}</p>
        <ul class="cart-card-specs">
          ${item.specs.map((spec) => `<li>• ${spec}</li>`).join("")}
        </ul>
        <div class="cart-card-bottom">
          <span class="cart-card-price">$${item.price * item.qty}</span>
          <button type="button" class="remove-btn" data-remove="${item.id}">Remove</button>
        </div>
      </div>
    </article>
  `).join("");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".watch-card-btn");
  if (btn) openWatchPage(btn.dataset.id);
});

angleBtns.forEach((btn) => {
  btn.addEventListener("click", () => selectAngle(btn.dataset.angle));
});

backFromDetailBtn.addEventListener("click", () => showView("home", true));
backFromCartBtn.addEventListener("click", () => showView("home", true));

homeLogoLink.addEventListener("click", (e) => {
  e.preventDefault();
  showView("home", false);
});

navHomeLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showView("home", true);
    mobileDrawer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

addBtn.addEventListener("click", () => {
  if (!selectedWatch) return;
  const found = cart.find((i) => i.id === selectedWatch.id);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({
      id: selectedWatch.id,
      price: selectedWatch.price,
      collection: selectedWatch.collection,
      desc: selectedWatch.desc,
      specs: selectedWatch.specs,
      front: selectedWatch.front,
      qty: 1
    });
  }
  renderCartPage();
  showView("cart");
});

cartPageItemsEl.addEventListener("click", (e) => {
  const rem = e.target.closest("[data-remove]");
  if (!rem) return;
  cart = cart.filter((i) => i.id !== rem.dataset.remove);
  renderCartPage();
});

cartBtn.addEventListener("click", () => {
  renderCartPage();
  showView("cart");
});

checkoutBtn.addEventListener("click", () => {
  if (!cart.length) return;
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
  alert(`ARM order total: $${total}`);
});

menuToggle.addEventListener("click", () => {
  const isOpen = mobileDrawer.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

renderGrid();
renderCartPage();