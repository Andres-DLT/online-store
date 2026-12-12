# Online Store

Tienda en línea de demostración hecha con HTML, CSS y JavaScript, sin frameworks ni dependencias.

**Demo:** https://andres-dlt.github.io/online-store/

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

## Estructura

- `index.html`: la página.
- `styles.css`: estilos.
- `products.js`: catálogo de ejemplo.
- `app.js`: búsqueda, filtros, carrito y pago simulado.

## Licencia

MIT, por Andres De La Torre F. Ver [LICENSE](LICENSE).
