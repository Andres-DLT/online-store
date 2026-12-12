// Catálogo de ejemplo. Precios en pesos mexicanos.
const PRODUCTS = [
  { id: 1,  name: "Audífonos inalámbricos", category: "Tecnología", price: 899,  rating: 4.6, emoji: "🎧", color: "#e0e7ff", desc: "Bluetooth 5.3, 30 horas de batería y cancelación de ruido." },
  { id: 2,  name: "Teclado mecánico",       category: "Tecnología", price: 1299, rating: 4.8, emoji: "⌨️", color: "#dbeafe", desc: "Switches táctiles, retroiluminado y formato compacto 75%." },
  { id: 3,  name: "Mouse ergonómico",       category: "Tecnología", price: 549,  rating: 4.3, emoji: "🖱️", color: "#e0f2fe", desc: "Diseño vertical, seis botones y conexión inalámbrica." },
  { id: 4,  name: "Bocina portátil",        category: "Tecnología", price: 749,  rating: 4.4, emoji: "🔊", color: "#ede9fe", desc: "Resistente al agua, sonido 360° y 12 horas de uso." },
  { id: 5,  name: "Sudadera básica",        category: "Ropa",       price: 459,  rating: 4.5, emoji: "🧥", color: "#fce7f3", desc: "Algodón suave con capucha, disponible en varios colores." },
  { id: 6,  name: "Tenis urbanos",          category: "Ropa",       price: 1199, rating: 4.2, emoji: "👟", color: "#fee2e2", desc: "Ligeros, con suela acolchada para todo el día." },
  { id: 7,  name: "Gorra clásica",          category: "Ropa",       price: 249,  rating: 4.1, emoji: "🧢", color: "#ffedd5", desc: "Ajustable, de algodón y con visera curva." },
  { id: 8,  name: "Mochila para laptop",    category: "Accesorios", price: 689,  rating: 4.7, emoji: "🎒", color: "#dcfce7", desc: "Compartimento acolchado para equipos de hasta 15.6\"." },
  { id: 9,  name: "Botella térmica",        category: "Accesorios", price: 329,  rating: 4.6, emoji: "🧴", color: "#d1fae5", desc: "Acero inoxidable, mantiene la temperatura 24 horas." },
  { id: 10, name: "Reloj minimalista",      category: "Accesorios", price: 999,  rating: 4.0, emoji: "⌚", color: "#ccfbf1", desc: "Correa de piel y carátula de 40 mm resistente al agua." },
  { id: 11, name: "Taza de cerámica",       category: "Hogar",      price: 179,  rating: 4.4, emoji: "☕", color: "#fef3c7", desc: "350 ml, apta para microondas y lavavajillas." },
  { id: 12, name: "Lámpara de escritorio",  category: "Hogar",      price: 599,  rating: 4.5, emoji: "💡", color: "#fef9c3", desc: "Luz LED regulable con tres tonos de color." },
  { id: 13, name: "Planta de interior",     category: "Hogar",      price: 289,  rating: 4.7, emoji: "🪴", color: "#ecfccb", desc: "Fácil de cuidar, incluye maceta de barro." },
  { id: 14, name: "Libreta de notas",       category: "Papelería",  price: 129,  rating: 4.3, emoji: "📓", color: "#f5f5f4", desc: "Pasta dura, 200 hojas punteadas." },
  { id: 15, name: "Set de plumas",          category: "Papelería",  price: 199,  rating: 4.2, emoji: "🖊️", color: "#e7e5e4", desc: "Seis colores de tinta de gel, punto fino." },
  { id: 16, name: "Agenda 2027",            category: "Papelería",  price: 239,  rating: 4.6, emoji: "📅", color: "#fafaf9", desc: "Vista semanal y mensual, con separadores." },
];
