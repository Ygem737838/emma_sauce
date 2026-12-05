// ==================== CONFIGURATION ====================
const WHATSAPP_PHONE = "2250173563420"; // Remplace par ton numéro WhatsApp (sans +)
const DELIVERY_FEE = 1000;

const ZONES_LIST = [
  "Yamoussoukro — Habitat",
  "Yamoussoukro — 220 Logements",
  "Yamoussoukro — Morofé",
  "Abidjan — Cocody",
  "Abidjan — Yopougon"
];

function makeFallbackDataUrl(title, subtitle, bgStart, bgEnd) {
  const safeTitle = title.replace(/&/g, "&amp;");
  const safeSub = subtitle.replace(/&/g, "&amp;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="360" fill="url(#g)"/>
    <circle cx="300" cy="180" r="128" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="6"/>
    <circle cx="300" cy="180" r="108" fill="rgba(255,255,255,0.12)"/>
    <text x="300" y="172" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="30" font-weight="bold">${safeTitle}</text>
    <text x="300" y="212" text-anchor="middle" fill="rgba(255,255,255,0.92)" font-family="Arial,sans-serif" font-size="18">${safeSub}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Photos en vue du dessus / marmite (avec repli automatique si hors ligne)
const SAUCES = [
  // --- ARACHIDE ---
  {
    id: "arachide-poisson",
    name: "Sauce Arachide Poisson",
    category: "arachide",
    categoryLabel: "Arachide",
    defaultSpice: "Piment moyen",
    pricePerDay: 1800,
    shortDesc: "Poisson fumé • À chauffer ou congeler",
    desc: "Sauce arachide maison au poisson fumé. Choisis le nombre de jours voulu, garde au frais et réchauffe ta part.",
    img: "images/arachide-poisson.png",
    fallback: makeFallbackDataUrl("Arachide Poisson", "Poisson fumé", "#9a3412", "#ea580c")
  },
  {
    id: "arachide-viande",
    name: "Sauce Arachide Viande",
    category: "arachide",
    categoryLabel: "Arachide",
    defaultSpice: "Piment moyen",
    pricePerDay: 2000,
    shortDesc: "Viande • À chauffer ou congeler",
    desc: "Sauce arachide maison à la viande, préparée selon le nombre de jours choisi.",
    img: "images/arachide-viande.png",
    fallback: makeFallbackDataUrl("Arachide Viande", "Viande", "#7c2d12", "#c2410c")
  },
  {
    id: "arachide-tripe",
    name: "Sauce Arachide Tripes",
    category: "arachide",
    categoryLabel: "Arachide",
    defaultSpice: "Bien relevé",
    pricePerDay: 2000,
    shortDesc: "Tripes • À chauffer ou congeler",
    desc: "Sauce arachide maison aux tripes mijotées, à conserver au frais ou au congélateur.",
    img: "images/arachide-tripe.png",
    fallback: makeFallbackDataUrl("Arachide Tripes", "Tripes", "#6b210b", "#ea580c")
  },

  // --- GRAINE ---
  {
    id: "graine-poisson",
    name: "Sauce Graine Poisson",
    category: "graine",
    categoryLabel: "Graine",
    defaultSpice: "Bien relevé",
    pricePerDay: 2000,
    shortDesc: "Poisson fumé • À chauffer ou congeler",
    desc: "Sauce graine parfumée au poisson fumé, à chauffer chaque jour ou congeler selon la durée sélectionnée.",
    img: "images/graine-poisson.png",
    fallback: makeFallbackDataUrl("Graine Poisson", "Poisson fumé", "#7c2d12", "#dc2626")
  },
  {
    id: "graine-viande",
    name: "Sauce Graine Viande",
    category: "graine",
    categoryLabel: "Graine",
    defaultSpice: "Piment moyen",
    pricePerDay: 2200,
    shortDesc: "Viande • À chauffer ou congeler",
    desc: "Sauce graine maison à la viande, cuisinée en quantité adaptée au nombre de jours choisi.",
    img: "images/graine-viande.png",
    fallback: makeFallbackDataUrl("Graine Viande", "Viande", "#881337", "#e11d48")
  },

  // --- TOMATE ---
  {
    id: "tomate-poisson",
    name: "Sauce Tomate Poisson",
    category: "tomate",
    categoryLabel: "Tomate",
    defaultSpice: "Piment doux",
    pricePerDay: 1600,
    shortDesc: "Poisson • À chauffer ou congeler",
    desc: "Sauce tomate maison au poisson, à réchauffer ou congeler selon la durée choisie.",
    img: "images/tomate-poisson.png",
    fallback: makeFallbackDataUrl("Tomate Poisson", "Poisson", "#991b1b", "#ef4444")
  },
  {
    id: "tomate-viande",
    name: "Sauce Tomate Viande",
    category: "tomate",
    categoryLabel: "Tomate",
    defaultSpice: "Piment doux",
    pricePerDay: 1800,
    shortDesc: "Viande • À chauffer ou congeler",
    desc: "Sauce tomate cuisinée maison à la viande, à réchauffer ou congeler.",
    img: "images/tomate-viande.png",
    fallback: makeFallbackDataUrl("Tomate Viande", "Viande", "#7f1d1d", "#f97316")
  },

  // --- FEUILLES ---
  {
    id: "feuille-poisson",
    name: "Sauce Feuilles Poisson",
    category: "feuilles",
    categoryLabel: "Feuilles",
    defaultSpice: "Piment moyen",
    pricePerDay: 1800,
    shortDesc: "Poisson • À chauffer ou congeler",
    desc: "Sauce feuilles maison au poisson, à chauffer ou congeler selon ton rythme.",
    img: "images/feuille-poisson.png",
    fallback: makeFallbackDataUrl("Feuilles Poisson", "Poisson", "#14532d", "#16a34a")
  },
  {
    id: "feuille-viande",
    name: "Sauce Feuilles Viande",
    category: "feuilles",
    categoryLabel: "Feuilles",
    defaultSpice: "Piment moyen",
    pricePerDay: 2000,
    shortDesc: "Viande • À chauffer ou congeler",
    desc: "Sauce feuilles maison à la viande, préparée selon le nombre de jours choisi.",
    img: "images/feuille-viande.png",
    fallback: makeFallbackDataUrl("Feuilles Viande", "Viande", "#166534", "#22c55e")
  }
];

// ==================== ÉTAT ====================
let activeCategory = "all";
let searchQuery = "";
let zoneIndex = 0;

let selectedSauce = null;
let selectedSpice = "Piment moyen";
let selectedDays = 3;
let detailQty = 1;

let selectedPayment = "Wave";
let cart = [];

// ==================== RÉFÉRENCES DOM ====================
const saucesGrid = document.getElementById("sauces-grid");
const saucesCount = document.getElementById("sauces-count");
const searchInput = document.getElementById("search-input");
const categoryFilters = document.getElementById("category-filters");

const btnZone = document.getElementById("btn-zone");
const currentZoneEl = document.getElementById("current-zone");
const customerZoneInput = document.getElementById("customer-zone");

const detailImg = document.getElementById("detail-img");
const detailCategoryLabel = document.getElementById("detail-category-label");
const detailSpice = document.getElementById("detail-spice");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const detailQtyEl = document.getElementById("detail-qty");
const detailTotalPriceEl = document.getElementById("detail-total-price");
const spiceOptions = document.getElementById("spice-options");
const daysOptions = document.getElementById("days-options");

const dedicatedSearchInput = document.getElementById("dedicated-search-input");
const searchResultsGrid = document.getElementById("search-results-grid");
const searchResultsCount = document.getElementById("search-results-count");

const cartItemsList = document.getElementById("cart-items-list");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDeliveryEl = document.getElementById("cart-delivery");
const cartTotalEl = document.getElementById("cart-total");
const paymentOptions = document.getElementById("payment-options");

// ==================== OUTILS ====================
function formatFCFA(amount) {
  return `${Number(amount || 0).toLocaleString("fr-FR")} FCFA`;
}

function getItemUnitPrice(sauce, days) {
  return (sauce.pricePerDay || 1500) * (days || 1);
}

function matchesSauceFilter(sauce, category, rawQuery) {
  const matchCat = category === "all" || sauce.category === category;
  const q = (rawQuery || "").trim().toLowerCase();
  if (!q) return matchCat;

  const haystack = `${sauce.name} ${sauce.category} ${sauce.categoryLabel} ${sauce.shortDesc} ${sauce.desc}`.toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const matchQ = terms.every((term) => haystack.includes(term));
  return matchCat && matchQ;
}

function setActiveNavByTarget(targetId) {
  document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === targetId);
  });
}

function showScreen(screenId, navTarget = screenId) {
  document.querySelectorAll(".screen").forEach((sec) => sec.classList.remove("active"));
  const targetSec = document.getElementById(screenId);
  if (targetSec) {
    targetSec.classList.add("active");
  }
  setActiveNavByTarget(navTarget);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateBadges() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  ["cart-badge-top", "cart-badge-detail", "cart-badge-nav"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = totalQty;
  });
}

function bindImageFallbacks(container) {
  if (!container) return;
  container.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        if (img.src !== img.dataset.fallback) {
          img.src = img.dataset.fallback;
        }
      },
      { once: true }
    );
  });
}

function buildSauceCardHTML(sauce) {
  return `
    <article class="sauce-card" data-id="${sauce.id}">
      <div class="sauce-thumb">
        <img src="${sauce.img}" data-fallback="${sauce.fallback}" alt="${sauce.name}" loading="lazy" />
      </div>
      <div class="sauce-info">
        <div class="sauce-name">${sauce.name}</div>
        <div class="sauce-sub">${sauce.shortDesc}</div>
        <div class="sauce-bottom">
          <span class="sauce-price">${formatFCFA(sauce.pricePerDay)} / j</span>
          <span class="sauce-plus">+</span>
        </div>
      </div>
    </article>
  `;
}

// ==================== ÉCRAN 1 : ACCUEIL ====================
function renderHomeSauces() {
  if (!saucesGrid) return;

  const filtered = SAUCES.filter((sauce) => matchesSauceFilter(sauce, activeCategory, searchQuery));

  if (saucesCount) {
    saucesCount.textContent = `${filtered.length} sauce${filtered.length > 1 ? "s" : ""}`;
  }

  if (filtered.length === 0) {
    saucesGrid.innerHTML = `<div class="empty-state">Aucune sauce ne correspond à ta recherche.</div>`;
    return;
  }

  saucesGrid.innerHTML = filtered.map(buildSauceCardHTML).join("");
  bindImageFallbacks(saucesGrid);
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderHomeSauces();
  });
}

if (categoryFilters) {
  categoryFilters.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    categoryFilters.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category || "all";
    renderHomeSauces();
  });
}

if (btnZone && currentZoneEl) {
  btnZone.addEventListener("click", () => {
    zoneIndex = (zoneIndex + 1) % ZONES_LIST.length;
    const chosen = ZONES_LIST[zoneIndex];
    currentZoneEl.textContent = chosen;
    if (customerZoneInput && !customerZoneInput.value.trim()) {
      customerZoneInput.value = chosen;
    }
  });
}

// ==================== ÉCRAN 2 : DÉTAIL ====================
function updateDetailUI() {
  if (!selectedSauce) return;
  if (detailQtyEl) detailQtyEl.textContent = detailQty;
  if (detailSpice) detailSpice.textContent = selectedSpice;
  const total = getItemUnitPrice(selectedSauce, selectedDays) * detailQty;
  if (detailTotalPriceEl) {
    detailTotalPriceEl.textContent = formatFCFA(total);
  }
}

function openSauceDetail(sauceId) {
  const sauce = SAUCES.find((s) => s.id === sauceId);
  if (!sauce) return;

  selectedSauce = sauce;
  detailQty = 1;
  selectedDays = 3;
  selectedSpice = sauce.defaultSpice || "Piment moyen";

  if (detailImg) {
    detailImg.src = sauce.img;
    detailImg.alt = sauce.name;
    detailImg.onerror = () => {
      if (detailImg.src !== sauce.fallback) {
        detailImg.src = sauce.fallback;
      }
    };
  }
  if (detailCategoryLabel) detailCategoryLabel.textContent = sauce.categoryLabel || "Sauce maison";
  if (detailTitle) detailTitle.textContent = sauce.name;
  if (detailDesc) detailDesc.textContent = sauce.desc;

  if (spiceOptions) {
    spiceOptions.querySelectorAll(".opt-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.spice === selectedSpice);
    });
  }

  if (daysOptions) {
    daysOptions.querySelectorAll(".opt-pill").forEach((pill) => {
      pill.classList.toggle("active", Number(pill.dataset.days) === selectedDays);
    });
  }

  updateDetailUI();
  showScreen("screen-detail", "screen-home");
}

if (saucesGrid) {
  saucesGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".sauce-card");
    if (!card) return;
    openSauceDetail(card.dataset.id);
  });
}

if (spiceOptions) {
  spiceOptions.addEventListener("click", (e) => {
    const pill = e.target.closest(".opt-pill");
    if (!pill) return;
    spiceOptions.querySelectorAll(".opt-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedSpice = pill.dataset.spice || "Piment moyen";
    updateDetailUI();
  });
}

if (daysOptions) {
  daysOptions.addEventListener("click", (e) => {
    const pill = e.target.closest(".opt-pill");
    if (!pill) return;
    daysOptions.querySelectorAll(".opt-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedDays = Number(pill.dataset.days) || 1;
    updateDetailUI();
  });
}

const btnQtyMinus = document.getElementById("btn-qty-minus");
const btnQtyPlus = document.getElementById("btn-qty-plus");
const btnBackHome = document.getElementById("btn-back-home");
const btnDetailCart = document.getElementById("btn-detail-cart");
const btnAddToCart = document.getElementById("btn-add-to-cart");

if (btnQtyMinus) {
  btnQtyMinus.addEventListener("click", () => {
    if (detailQty > 1) {
      detailQty -= 1;
      updateDetailUI();
    }
  });
}

if (btnQtyPlus) {
  btnQtyPlus.addEventListener("click", () => {
    detailQty += 1;
    updateDetailUI();
  });
}

if (btnBackHome) {
  btnBackHome.addEventListener("click", () => showScreen("screen-home", "screen-home"));
}

if (btnDetailCart) {
  btnDetailCart.addEventListener("click", () => {
    renderCart();
    showScreen("screen-cart", "screen-cart");
  });
}

if (btnAddToCart) {
  btnAddToCart.addEventListener("click", () => {
    if (!selectedSauce) return;

    const unitPrice = getItemUnitPrice(selectedSauce, selectedDays);
    const existing = cart.find(
      (item) =>
        item.id === selectedSauce.id &&
        item.spice === selectedSpice &&
        item.days === selectedDays
    );

    if (existing) {
      existing.qty += detailQty;
    } else {
      cart.push({
        id: selectedSauce.id,
        name: selectedSauce.name,
        spice: selectedSpice,
        days: selectedDays,
        unitPrice,
        qty: detailQty
      });
    }

    updateBadges();
    renderCart();
    showScreen("screen-home", "screen-home");
  });
}

// ==================== ÉCRAN 3 : PANIER & WHATSAPP ====================
function renderCart() {
  if (!cartItemsList) return;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `<div class="empty-state">Ton panier est vide. Ajoute une sauce pour commander.</div>`;
    if (cartSubtotalEl) cartSubtotalEl.textContent = formatFCFA(0);
    if (cartDeliveryEl) cartDeliveryEl.textContent = formatFCFA(0);
    if (cartTotalEl) cartTotalEl.textContent = formatFCFA(0);
    return;
  }

  cartItemsList.innerHTML = cart
    .map((item, idx) => {
      const dayLabel = `${item.days} jour${item.days > 1 ? "s" : ""}`;
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name} (${dayLabel})</div>
            <div class="cart-item-meta">${item.spice} • ${formatFCFA(item.unitPrice)} / lot</div>
            <div class="cart-item-price">${formatFCFA(item.unitPrice * item.qty)}</div>
          </div>
          <div class="stepper">
            <button class="stepper-btn cart-dec" data-index="${idx}" type="button">−</button>
            <span class="stepper-val">${item.qty}</span>
            <button class="stepper-btn cart-inc" data-index="${idx}" type="button">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  cartItemsList.querySelectorAll(".cart-dec").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      if (cart[idx].qty > 1) {
        cart[idx].qty -= 1;
      } else {
        cart.splice(idx, 1);
      }
      updateBadges();
      renderCart();
    });
  });

  cartItemsList.querySelectorAll(".cart-inc").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      cart[idx].qty += 1;
      updateBadges();
      renderCart();
    });
  });

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const total = subtotal + DELIVERY_FEE;

  if (cartSubtotalEl) cartSubtotalEl.textContent = formatFCFA(subtotal);
  if (cartDeliveryEl) cartDeliveryEl.textContent = formatFCFA(DELIVERY_FEE);
  if (cartTotalEl) cartTotalEl.textContent = formatFCFA(total);
}

if (paymentOptions) {
  paymentOptions.addEventListener("click", (e) => {
    const card = e.target.closest(".pay-card");
    if (!card) return;
    paymentOptions.querySelectorAll(".pay-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    selectedPayment = card.dataset.payment || "Wave";
  });
}

const btnClearCart = document.getElementById("btn-clear-cart");
const btnCartBack = document.getElementById("btn-cart-back");
const btnOpenCartTop = document.getElementById("btn-open-cart-top");
const btnSendWhatsapp = document.getElementById("btn-send-whatsapp");

if (btnClearCart) {
  btnClearCart.addEventListener("click", () => {
    cart = [];
    updateBadges();
    renderCart();
  });
}

if (btnCartBack) {
  btnCartBack.addEventListener("click", () => showScreen("screen-home", "screen-home"));
}

if (btnOpenCartTop) {
  btnOpenCartTop.addEventListener("click", () => {
    renderCart();
    showScreen("screen-cart", "screen-cart");
  });
}

if (btnSendWhatsapp) {
  btnSendWhatsapp.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Ajoute d'abord une sauce dans ton panier.");
      return;
    }

    const nameInput = document.getElementById("customer-name");
    const noteInput = document.getElementById("customer-note");

    const name = (nameInput && nameInput.value.trim()) || "Client";
    const zone =
      (customerZoneInput && customerZoneInput.value.trim()) ||
      (currentZoneEl && currentZoneEl.textContent) ||
      "À préciser";
    const note = (noteInput && noteInput.value.trim()) || "";

    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const total = subtotal + DELIVERY_FEE;

    const lines = cart.map((item) => {
      const dayLabel = `${item.days} jour${item.days > 1 ? "s" : ""}`;
      return `• ${item.qty}x ${item.name} (${dayLabel} — ${item.spice}) : ${formatFCFA(
        item.unitPrice * item.qty
      )}`;
    });

    const message = [
      "Bonjour, je souhaite commander :",
      "",
      ...lines,
      "",
      `Sous-total : ${formatFCFA(subtotal)}`,
      `Livraison : ${formatFCFA(DELIVERY_FEE)}`,
      `Total : ${formatFCFA(total)}`,
      "",
      `Client : ${name}`,
      `Zone : ${zone}`,
      `Paiement : ${selectedPayment}`,
      note ? `Note : ${note}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// ==================== ÉCRAN 4 : RECHERCHE DÉDIÉE ====================
function renderDedicatedSearch(query = "") {
  if (!searchResultsGrid) return;

  const matches = SAUCES.filter((s) => matchesSauceFilter(s, "all", query));

  if (searchResultsCount) {
    searchResultsCount.textContent = `${matches.length} sauce${matches.length > 1 ? "s" : ""}`;
  }

  if (matches.length === 0) {
    searchResultsGrid.innerHTML = `<div class="empty-state">Aucune sauce trouvée pour "${query}".</div>`;
    return;
  }

  searchResultsGrid.innerHTML = matches.map(buildSauceCardHTML).join("");
  bindImageFallbacks(searchResultsGrid);
}

if (dedicatedSearchInput) {
  dedicatedSearchInput.addEventListener("input", (e) => {
    renderDedicatedSearch(e.target.value);
  });
}

document.querySelectorAll("#search-quick-tags .chip").forEach((tag) => {
  tag.addEventListener("click", () => {
    const q = tag.dataset.query || "";
    if (dedicatedSearchInput) dedicatedSearchInput.value = q;
    renderDedicatedSearch(q);
  });
});

if (searchResultsGrid) {
  searchResultsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".sauce-card");
    if (!card) return;
    openSauceDetail(card.dataset.id);
  });
}

// ==================== BARRE DE NAVIGATION BAS (4 ICÔNES) ====================
document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    if (!target) return;

    if (target === "screen-cart") {
      renderCart();
    } else if (target === "screen-search") {
      renderDedicatedSearch(dedicatedSearchInput ? dedicatedSearchInput.value : "");
    } else if (target === "screen-home") {
      renderHomeSauces();
    }

    showScreen(target, target);
  });
});

// ==================== DÉMARRAGE ====================
renderHomeSauces();
renderDedicatedSearch("");
renderCart();
updateBadges();