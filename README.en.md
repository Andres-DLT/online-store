# Online Store

[Open the live site](https://online-store-nine-topaz.vercel.app) · [Documentación en español](README.md) · [Portfolio](https://andres-dlt.github.io/?lang=en)

Inspect the full lifecycle of a shopping cart without signing in or making a payment.

## Try it

Add a product, change the quantity and reload. Confirm that the quantity and total agree. Remove the final item to see the empty state. Checkout is simulated.

## How it works

The catalog provides product data and the browser stores the cart locally. Recomputing totals from cart contents keeps the view consistent after a reload. Browser-local storage also means the cart stays tied to that browser and origin.

## Verify locally

Use Node 22 or later. Run `npm ci` and `npm test` for the jsdom suite. Compare the behavior of a fresh browser profile with one that has an existing cart.

## Read the source

- [`products.js`](products.js)
- [`app.js`](app.js)
- [`tests/store.test.js`](tests/store.test.js)
