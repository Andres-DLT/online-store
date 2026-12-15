// Pruebas de la tienda en un DOM simulado (jsdom): catálogo, filtros, carrito y accesibilidad.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { beforeEach, describe, it } = require("node:test");
const { JSDOM } = require("jsdom");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

let dom;
let $;

function load(savedCart) {
  const html = read("index.html").replace(/<script src="[^"]+"><\/script>/g, "");
  dom = new JSDOM(html, { runScripts: "outside-only", url: "https://tienda.test/" });
  const { window } = dom;
  if (savedCart !== undefined) window.localStorage.setItem("online-store-cart", savedCart);
  window.HTMLDialogElement.prototype.showModal ??= function () { this.open = true; };
  window.HTMLDialogElement.prototype.close ??= function () { this.open = false; };
  window.CSS ??= { escape: (s) => s };
  // `const PRODUCTS` no queda en window: se ejecutan ambos archivos en el mismo script.
  window.eval(`${read("products.js")}\n${read("app.js")}`);
  $ = (sel) => window.document.querySelector(sel);
}

const click = (el) => el.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true }));
const productCount = () => dom.window.document.querySelectorAll("#grid .card").length;

beforeEach(() => load());

describe("catálogo", () => {
  it("muestra todos los productos y su número", () => {
    assert.ok(productCount() > 0);
    assert.match($("#resultCount").textContent, new RegExp(`^${productCount()} productos$`));
  });

  it("filtra por categoría y marca el botón activo", () => {
    const ropa = $('#categories [data-cat="Ropa"]');
    click(ropa);
    const tags = [...dom.window.document.querySelectorAll("#grid .tag")].map((t) => t.textContent);
    assert.ok(tags.length > 0 && tags.every((t) => t === "Ropa"));
    assert.equal($('#categories [data-cat="Ropa"]').getAttribute("aria-pressed"), "true");
    assert.equal($('#categories [data-cat="Todos"]').getAttribute("aria-pressed"), "false");
  });

  it("busca por nombre o descripción y avisa si no hay resultados", () => {
    const search = $("#search");
    search.value = "bluetooth";
    search.dispatchEvent(new dom.window.Event("input"));
    assert.equal(productCount(), 1);
    search.value = "zzzz";
    search.dispatchEvent(new dom.window.Event("input"));
    assert.match($("#grid").textContent, /No encontramos/);
  });

  it("ordena por precio", () => {
    const sort = $("#sort");
    sort.value = "price-asc";
    sort.dispatchEvent(new dom.window.Event("change"));
    const prices = [...dom.window.document.querySelectorAll("#grid .card-foot strong")].map((s) =>
      Number(s.textContent.replace(/[^\d.]/g, "")),
    );
    assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  });
});

describe("carrito", () => {
  it("suma productos, cobra envío por debajo de $999 y lo regala desde ahí", () => {
    click($('[data-add="11"]')); // taza, $179
    assert.equal($("#cartCount").textContent, "1");
    assert.equal($("#shipping").textContent, "$99.00");
    assert.match($("#freeShipNote").textContent, /Te faltan/);
    click($('[data-add="2"]')); // teclado, $1,299
    assert.equal($("#shipping").textContent, "Gratis");
    assert.equal($("#total").textContent, "$1,478.00");
  });

  it("guarda el carrito en el navegador y lo recupera al recargar", () => {
    click($('[data-add="3"]'));
    const saved = dom.window.localStorage.getItem("online-store-cart");
    load(saved);
    assert.equal($("#cartCount").textContent, "1");
  });

  it("descarta datos guardados inválidos", () => {
    load(JSON.stringify([{ id: 1, qty: -5 }, { id: 999, qty: 1 }, { id: 2, qty: 1.5 }, { id: 3, qty: 2 }]));
    assert.equal($("#cartCount").textContent, "2");
    load("{no es json");
    assert.equal($("#cartCount").textContent, "0");
  });

  it("quitar la última unidad saca el producto", () => {
    click($('[data-add="5"]'));
    click($('[data-dec="5"]'));
    assert.match($("#cartItems").textContent, /vacío/);
    assert.equal($("#checkoutBtn").disabled, true);
  });

  it("el pago de prueba vacía el carrito", () => {
    click($('[data-add="1"]'));
    $('#checkoutForm [name="name"]').value = "Ana López";
    $("#checkoutForm").dispatchEvent(new dom.window.Event("submit", { cancelable: true }));
    assert.match($("#doneText").textContent, /Gracias, Ana/);
    assert.equal($("#cartCount").textContent, "0");
  });
});

describe("accesibilidad", () => {
  it("el carrito cerrado queda fuera del foco y abrirlo lo anuncia", () => {
    const cart = $("#cart");
    assert.ok(cart.hasAttribute("inert"));
    click($("#cartBtn"));
    assert.equal(cart.inert, false);
    assert.equal(cart.getAttribute("aria-hidden"), "false");
    assert.equal($("#cartBtn").getAttribute("aria-expanded"), "true");
    dom.window.document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape" }));
    assert.equal(cart.inert, true);
    assert.equal($("#cartBtn").getAttribute("aria-expanded"), "false");
  });

  it("los filtros son un grupo de botones, no pestañas", () => {
    assert.equal($("#categories").getAttribute("role"), "group");
    assert.ok($("#categories").getAttribute("aria-label"));
  });

  it("el botón del carrito tiene nombre accesible con el contador visible", () => {
    const name = $("#cartBtn").textContent.replace(/\s+/g, " ").trim();
    assert.match(name, /Carrito: 0 productos/);
    assert.equal($("#cartBtn").hasAttribute("aria-label"), false);
  });
});
