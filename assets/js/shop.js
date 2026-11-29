const CART_KEY = "origami-atelier-cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function cartCount(cart) {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function cartTotal(cart) {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find((item) => item.id === id);
    return p ? sum + p.price * qty : sum;
  }, 0);
}

function renderProducts(filter = "all") {
  const grid = $("#product-grid");
  const list = PRODUCTS.filter((p) => filter === "all" || p.cat === filter);
  grid.innerHTML = list
    .map(
      (p) => `
    <article class="product-card" id="p-${p.id}">
      <div class="product-media">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="badge">${p.cat === "bijoux" ? "Bijou" : "Décoration"}</span>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-primary" data-add="${p.id}">Ajouter au panier</button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

function updateCartUI() {
  const cart = loadCart();
  const badge = $("#cart-count");
  badge.textContent = cartCount(cart);
  badge.classList.toggle("hidden", cartCount(cart) === 0);

  const itemsWrap = $("#cart-items");
  const entries = Object.entries(cart);
  if (entries.length === 0) {
    itemsWrap.innerHTML = '<p class="cart-empty">Votre panier est vide.</p>';
  } else {
    itemsWrap.innerHTML = entries
      .map(([id, qty]) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return "";
        return `
        <div class="cart-item" data-id="${id}">
          <img src="${p.img}" alt="${p.name}">
          <div class="cart-item-info">
            <strong>${p.name}</strong>
            <span>${formatPrice(p.price)}</span>
            <div class="qty">
              <button data-dec="${id}" aria-label="Diminuer">−</button>
              <span>${qty}</span>
              <button data-inc="${id}" aria-label="Augmenter">+</button>
            </div>
          </div>
          <button class="cart-remove" data-remove="${id}" aria-label="Retirer">×</button>
        </div>`;
      })
      .join("");
  }
  $("#cart-total").textContent = formatPrice(cartTotal(cart));
}

function openCart() {
  $("#cart-drawer").classList.add("open");
  $("#cart-overlay").classList.add("open");
}

function closeCart() {
  $("#cart-drawer").classList.remove("open");
  $("#cart-overlay").classList.remove("open");
}

function addToCart(id) {
  const cart = loadCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
  updateCartUI();
  openCart();
}

function initShop() {
  renderProducts();
  updateCartUI();

  $("#product-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) addToCart(btn.dataset.add);
  });

  $$(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderProducts(chip.dataset.filter);
    });
  });

  $("#cart-open").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  $("#cart-overlay").addEventListener("click", closeCart);

  $("#cart-items").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const rem = e.target.closest("[data-remove]");
    const cart = loadCart();
    if (inc) {
      cart[inc.dataset.inc] += 1;
    }
    if (dec) {
      const id = dec.dataset.dec;
      cart[id] -= 1;
      if (cart[id] <= 0) delete cart[id];
    }
    if (rem) {
      delete cart[rem.dataset.remove];
    }
    if (inc || dec || rem) {
      saveCart(cart);
      updateCartUI();
    }
  });

  $("#checkout").addEventListener("click", () => {
    const cart = loadCart();
    if (cartCount(cart) === 0) return;
    const ref = "CMD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("#order-ref").textContent = ref;
    $("#order-total").textContent = formatPrice(cartTotal(cart));
    $("#confirmation").classList.add("open");
    saveCart({});
    updateCartUI();
    closeCart();
  });

  $("#confirmation-close").addEventListener("click", () => {
    $("#confirmation").classList.remove("open");
  });

  if (location.hash) {
    const card = $(location.hash);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("highlight");
      setTimeout(() => card.classList.remove("highlight"), 2500);
    }
  }
}

document.addEventListener("DOMContentLoaded", initShop);
