# Online Store

Tienda en línea de demostración hecha con HTML, CSS y JavaScript, sin frameworks ni dependencias.

**Demo:** https://online-store-nine-topaz.vercel.app

## Qué incluye

- Catálogo con búsqueda, filtro por categoría y orden por precio o calificación.
- Carrito lateral con cantidades, subtotal, costo de envío y envío gratis desde $999.
- El carrito se guarda en el navegador (localStorage), así que sigue ahí al recargar.
- Pago simulado: pide datos de envío y genera un número de pedido de prueba. No se cobra nada ni se envía ningún dato.

## Correr en local

No necesita instalar nada. Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
```

y entra a http://localhost:8000.

## Pruebas

```bash
npm install
npm test
```

Cargan la página en un DOM simulado (jsdom) y comprueban la búsqueda, los filtros, el orden, el carrito (envío, persistencia, datos guardados inválidos), el pago de prueba y la accesibilidad del carrito y los filtros. El CI las ejecuta en cada push.

## Estructura

- `index.html`: la página.
- `styles.css`: estilos.
- `products.js`: catálogo de ejemplo.
- `app.js`: búsqueda, filtros, carrito y pago simulado.
- `vercel.json`: cabeceras de seguridad (CSP, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- `tests/`: pruebas con jsdom.

## Licencia

MIT © 2026 Andres De La Torre F. Consulta [LICENSE](LICENSE).
