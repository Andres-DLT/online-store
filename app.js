(() => {
  const FREE_SHIPPING = 999;
  const SHIPPING_COST = 99;
  const STORAGE_KEY = "online-store-cart";
  const MAX_QTY = 99;

  const $ = (sel) => document.querySelector(sel);
  const money = (n) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN" });

  const state = {
    category: "Todos",
    query: "",
    sort: "featured",
    cart: loadCart(),
  };

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!Array.isArray(saved)) return [];
      // Solo productos existentes y cantidades enteras válidas (localStorage puede venir alterado).
      return saved
        .filter((i) => PRODUCTS.some((p) => p.id === i.id) && Number.isInteger(i.qty) && i.qty > 0)
        .map((i) => ({ id: i.id, qty: Math.min(i.qty, MAX_QTY) }));
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      /* almacenamiento lleno o bloqueado: el carrito sigue en memoria */
    }
  }

  // ---------- Catálogo ----------
  function renderCategories() {
    const cats = ["Todos", ...new Set(PRODUCTS.map((p) => p.category))];
    $("#categories").innerHTML = cats
      .map((c) => `<button class="chip${c === state.category ? " active" : ""}" data-cat="${c}" aria-pressed="${c === state.category}">${c}</button>`)
      .join("");
  }

  function visibleProducts() {
    const q = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter(
      (p) =>
        (state.category === "Todos" || p.category === state.category) &&
        (!q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    );
    const sorters = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
      featured: (a, b) => a.id - b.id,
    };
    return list.sort(sorters[state.sort]);
  }

  function stars(r) {
    return "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
  }

  function renderGrid() {
    const list = visibleProducts();
    $("#resultCount").textContent = `${list.length} producto${list.length === 1 ? "" : "s"}`;
    if (!list.length) {
      $("#grid").innerHTML = `<p class="empty">No encontramos productos con esa búsqueda.</p>`;
      return;
    }
    $("#grid").innerHTML = list
      .map(
        (p) => `
      <article class="card">
        <div class="thumb" style="background:${p.color}">${p.emoji}</div>
        <div class="card-body">
          <span class="tag">${p.category}</span>
          <h3>${p.name}</h3>
          <p class="muted small">${p.desc}</p>
          <div class="rating" title="${p.rating} de 5">${stars(p.rating)} <span class="muted small">${p.rating}</span></div>
          <div class="card-foot">
            <strong>${money(p.price)}</strong>
            <button class="primary" data-add="${p.id}">Agregar</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // ---------- Carrito ----------
  function addToCart(id) {
    const item = state.cart.find((i) => i.id === id);
    if (item) item.qty = Math.min(item.qty + 1, MAX_QTY);
    else state.cart.push({ id, qty: 1 });
    saveCart();
    renderCart();
    toast(`${PRODUCTS.find((p) => p.id === id).name} se agregó al carrito`);
  }

  function changeQty(id, delta) {
    const item = state.cart.find((i) => i.id === id);
    if (!item) return;
    item.qty = Math.min(item.qty + delta, MAX_QTY);
    if (item.qty <= 0) state.cart = state.cart.filter((i) => i.id !== id);
    saveCart();
    renderCart();
  }

  function totals() {
    const subtotal = state.cart.reduce((sum, i) => sum + PRODUCTS.find((p) => p.id === i.id).price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING_COST;
    return { subtotal, shipping, total: subtotal + shipping };
  }

  function renderCart() {
    const count = state.cart.reduce((n, i) => n + i.qty, 0);
    $("#cartCount").textContent = count;

    if (!state.cart.length) {
      $("#cartItems").innerHTML = `<p class="empty">Tu carrito está vacío.</p>`;
    } else {
      $("#cartItems").innerHTML = state.cart
        .map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          return `
          <div class="cart-item">
            <div class="mini" style="background:${p.color}">${p.emoji}</div>
            <div class="grow">
              <div>${p.name}</div>
              <div class="muted small">${money(p.price)} c/u</div>
            </div>
            <div class="qty">
              <button class="icon-btn" data-dec="${p.id}" aria-label="Quitar uno">−</button>
              <span>${i.qty}</span>
              <button class="icon-btn" data-inc="${p.id}" aria-label="Agregar uno">+</button>
            </div>
          </div>`;
        })
        .join("");
    }

    const t = totals();
    $("#subtotal").textContent = money(t.subtotal);
    $("#shipping").textContent = t.shipping ? money(t.shipping) : "Gratis";
    $("#total").textContent = money(t.total);
    $("#freeShipNote").textContent =
      t.subtotal > 0 && t.subtotal < FREE_SHIPPING
        ? `Te faltan ${money(FREE_SHIPPING - t.subtotal)} para envío gratis.`
        : "";
    $("#checkoutBtn").disabled = !state.cart.length;
  }

  function openCart(open) {
    const cart = $("#cart");
    if (cart.classList.contains("open") === open) return;
    cart.classList.toggle("open", open);
    cart.setAttribute("aria-hidden", String(!open));
    // Cerrado, el carrito queda fuera del orden de tabulación y de los lectores de pantalla.
    cart.inert = !open;
    $("#cartBtn").setAttribute("aria-expanded", String(open));
    $("#overlay").hidden = !open;
    if (open) cart.querySelector("[data-close]").focus();
    else $("#cartBtn").focus();
  }

  // ---------- Pago simulado ----------
  function finishOrder(form) {
    const name = new FormData(form).get("name").toString().trim().split(" ")[0];
    const t = totals();
    const order = "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("#doneText").textContent = `Gracias, ${name}. Tu pedido ${order} por ${money(t.total)} es solo de prueba: no se cobró nada.`;
    state.cart = [];
    saveCart();
    renderCart();
    form.reset();
    openCart(false);
    $("#done").showModal();
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // ---------- Eventos ----------
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, #overlay");
    if (!t) return;
    if (t.dataset.cat) {
      state.category = t.dataset.cat;
      renderCategories();
      renderGrid();
      $(`#categories [data-cat="${CSS.escape(state.category)}"]`).focus();
    }
    else if (t.dataset.add) addToCart(Number(t.dataset.add));
    else if (t.dataset.inc) changeQty(Number(t.dataset.inc), 1);
    else if (t.dataset.dec) changeQty(Number(t.dataset.dec), -1);
    else if (t.id === "cartBtn") openCart(true);
    else if (t.id === "overlay" || "close" in t.dataset) openCart(false);
    else if (t.id === "checkoutBtn") $("#checkout").showModal();
    else if ("cancel" in t.dataset) $("#checkout").close();
    else if ("closeDone" in t.dataset) $("#done").close();
  });

  $("#search").addEventListener("input", (e) => { state.query = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
  $("#checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#checkout").close();
    finishOrder(e.target);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#cart").classList.contains("open")) openCart(false);
  });

  renderCategories();
  renderGrid();
  renderCart();
})();
