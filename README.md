# Online Store

**[Probar la tienda](https://online-store-nine-topaz.vercel.app)** · [Ficha en el portafolio](https://andres-dlt.github.io/?lang=es&q=online-store) · [English guide](README.en.md)

Añade un producto, cambia la cantidad y recarga. El navegador guarda el carrito y vuelve a calcular los importes a partir de esos datos. Así puedes estudiar la persistencia sin crear una cuenta. El pedido es simulado y no genera cargos ni envíos.

[Código](#guía-del-código) · [Inicio local](#correr-en-local) · [Pruebas](#pruebas) · [Estructura](#estructura)

Tienda en línea de demostración hecha con HTML, CSS y JavaScript, sin dependencias de ejecución. Las pruebas usan Node.js 22 o posterior y jsdom.

## Guía del código

El catálogo se edita en [`products.js`](products.js) y el carrito se gestiona en [`app.js`](app.js). Cambia una cantidad, recarga la página y comprueba el subtotal y el envío. El pago es simulado. Los escenarios automáticos están en [`tests/`](tests/).

### Comprobación práctica

Prueba la persistencia desde la misma dirección y puerto. `localhost` y `127.0.0.1` tienen almacenamiento independiente en el navegador. Si el carrito parece vacío después de recargar, compara primero la dirección que usaste en cada sesión.

## Prueba guiada

Busca **Audífonos inalámbricos** y añade una unidad. Recarga la página y aumenta la cantidad. El umbral de envío gratuito se aplica al subtotal de productos. El navegador conserva identificadores y cantidades, valida los datos al recuperarlos y vuelve a calcular el total desde el [catálogo](products.js).

```mermaid
flowchart LR
  A["Catálogo"] --> B["Filtros"] --> C["Carrito"] --> D["Cálculo de envío"] --> E["Pedido simulado"]
  C <--> F[("localStorage")]
```

| Unidades | Subtotal | Envío | Total MXN |
| ---: | ---: | ---: | ---: |
| 1 | 899 | 99 | 998 |
| 2 | 1,798 | 0 | 1,798 |

La [lógica del carrito](app.js) vive en el cliente. Esto permite estudiar el estado y la accesibilidad sin montar una API. Un pedido simulado no reserva inventario ni autoriza un pago. Usa datos ficticios. [Ver los casos de prueba](tests/store.test.js).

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
npm ci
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
