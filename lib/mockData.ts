import { Franquicia, Producto, SaborDeHelado, TamanioHelado } from "@/types"

export const FRANQUICIAS_MOCK: Franquicia[] = [
  { id: 1, nombre: "La Chiara Viedma", ubicacion: "Av. Zatti 280, centro", ciudad: "Viedma", telefono: "+54 9 2920 000001", tienePedidosYa: false, lat: -40.8135, lng: -62.9967 },
  { id: 2, nombre: "La Chiara Las Grutas", ubicacion: "Av. Principal s/n", ciudad: "Las Grutas", telefono: "+54 9 2920 000002", tienePedidosYa: false, lat: -40.9167, lng: -65.0833 },
  { id: 3, nombre: "La Chiara Bariloche", ubicacion: "Mitre 455, centro cívico", ciudad: "Bariloche", telefono: "+54 9 294 000003", tienePedidosYa: true, linkPedidosYa: "https://pedidosya.com.ar", lat: -41.1335, lng: -71.3103 },
  { id: 4, nombre: "La Chiara Buenos Aires", ubicacion: "Av. Corrientes 1240", ciudad: "Buenos Aires", telefono: "+54 9 11 0000004", tienePedidosYa: true, linkPedidosYa: "https://pedidosya.com.ar", lat: -34.6037, lng: -58.3816 },
  { id: 5, nombre: "La Chiara Neuquén", ubicacion: "Roca 890, galería central", ciudad: "Neuquén", telefono: "+54 9 299 000005", tienePedidosYa: false, lat: -38.9516, lng: -68.0591 },
  { id: 6, nombre: "La Chiara Mar del Plata", ubicacion: "San Martín 3200", ciudad: "Mar del Plata", telefono: "+54 9 223 000006", tienePedidosYa: true, linkPedidosYa: "https://pedidosya.com.ar", lat: -38.0023, lng: -57.5575 },
]

export const TAMANIOS_MOCK: TamanioHelado[] = [
  { nombre: "1 bocha", descripcion: "Cucurucho con 1 bocha", sabores: 1, precio: 420 },
  { nombre: "2 bochas", descripcion: "Cucurucho con 2 bochas", sabores: 2, precio: 500 },
  { nombre: "2 sabores (cono)", descripcion: "Cono mediano 2 sabores", sabores: 2, precio: 550 },
  { nombre: "2 bochas grandes", descripcion: "Cucurucho grande 2 bochas", sabores: 2, precio: 630 },
  { nombre: "2 bochas especial", descripcion: "Cucurucho especial 2 bochas", sabores: 2, precio: 690 },
  { nombre: "3 bochas", descripcion: "Cucurucho con 3 bochas", sabores: 3, precio: 720 },
  { nombre: "2 sabores premium", descripcion: "Presentación premium 2 sabores", sabores: 2, precio: 750 },
  { nombre: "3 bochas grandes", descripcion: "Cucurucho grande 3 bochas", sabores: 3, precio: 850 },
  { nombre: "Vasito 2 sabores", descripcion: "Vasito milkshake 2 sabores", sabores: 2, precio: 950 },
  { nombre: "Cono soft 2 sabores", descripcion: "Cono soft 2 sabores", sabores: 2, precio: 860 },
  { nombre: "Copa 3 sabores", descripcion: "Copa con 3 sabores", sabores: 3, precio: 960 },
  { nombre: "Pote 300g", descripcion: "Pote 300gr, 3 sabores", sabores: 3, precio: 1220 },
  { nombre: "¼ kg", descripcion: "Pote ¼ kg, 3 sabores", sabores: 3, precio: 960 },
  { nombre: "½ kg", descripcion: "Pote ½ kg, 4 sabores", sabores: 4, precio: 1680 },
  { nombre: "1 kg", descripcion: "Pote 1 kg, 4 sabores", sabores: 4, precio: 2980 },
]

export const PROMOCIONES_MOCK = [
  {
    id: 1,
    titulo: "Llevando 2 kg",
    descripcion: "El 2do te queda al 50% dto.",
    badge: "50% OFF",
    tipo: "cantidad",
  },
  {
    id: 2,
    titulo: "Llevando 2 unidades",
    descripcion: "El 2do te queda al 25% dto.",
    badge: "25% OFF",
    tipo: "unidades",
  },
]

export const SABORES_AGUA: SaborDeHelado[] = [
  { id: 101, nombre: "Naranja", descripcion: "Sorbete de naranja natural", color: "#fb923c" },
  { id: 102, nombre: "Frutilla", descripcion: "Sorbete de frutilla fresca", color: "#f472b6" },
  { id: 103, nombre: "Limón", descripcion: "Sorbete de limón natural", color: "#fde68a" },
  { id: 104, nombre: "Ananá", descripcion: "Sorbete de ananá tropical", color: "#fbbf24" },
  { id: 105, nombre: "Durazno", descripcion: "Sorbete de durazno de temporada", color: "#fdba74" },
  { id: 106, nombre: "Manzana", descripcion: "Sorbete de manzana verde", color: "#86efac" },
  { id: 107, nombre: "Pomelo rosado", descripcion: "Sorbete de pomelo rosado", color: "#fda4af" },
  { id: 108, nombre: "Maracuyá", descripcion: "Sorbete de maracuyá tropical", color: "#fcd34d" },
  { id: 109, nombre: "Limón con frutilla", descripcion: "Combinación de limón y frutilla", color: "#f9a8d4" },
]

export const SABORES_CHOCOLATE: SaborDeHelado[] = [
  { id: 201, nombre: "Chocolate", descripcion: "Helado de chocolate clásico", color: "#7c4b2a" },
  { id: 202, nombre: "Havachoc", descripcion: "Chocolate intenso estilo Havana", color: "#6b3a22" },
  { id: 203, nombre: "Chocoreo", descripcion: "Chocolate con galletitas Oreo", color: "#3d2314" },
  { id: 204, nombre: "Chocolate suizo", descripcion: "Chocolate con leche estilo suizo", color: "#92512d" },
  { id: 205, nombre: "Chocolate Bariloche", descripcion: "Chocolate oscuro estilo Bariloche", color: "#5c3317" },
  { id: 206, nombre: "Chocolate a la turca", descripcion: "Chocolate con especias al estilo turco", color: "#6b3010" },
  { id: 207, nombre: "Chocolate c/ frutos rojos", descripcion: "Chocolate con mix de frutos rojos", color: "#9b2335" },
  { id: 208, nombre: "Chocobon", descripcion: "Chocolate con bombones", color: "#7a3b1e" },
  { id: 209, nombre: "Choco c/ pasas al rhum", descripcion: "Chocolate con pasas maceradas en ron", color: "#5e2d0e" },
  { id: 210, nombre: "Chocolate blanco", descripcion: "Helado de chocolate blanco cremoso", color: "#fef3c7" },
  { id: 211, nombre: "Choco c/ almendras", descripcion: "Chocolate con almendras tostadas", color: "#854d0e" },
  { id: 212, nombre: "Choco amargo c/ maracuyá", descripcion: "Chocolate amargo con maracuyá ácido", color: "#713f12" },
]

export const SABORES_DULCE_LECHE: SaborDeHelado[] = [
  { id: 301, nombre: "Dulce de leche", descripcion: "El clásico dulce de leche artesanal", color: "#d4a574" },
  { id: 302, nombre: "Super dulce de leche", descripcion: "Doble concentración de dulce de leche", color: "#c98a47" },
  { id: 303, nombre: "Dulce de leche granizado", descripcion: "Dulce de leche con chips de chocolate", color: "#b8763a" },
  { id: 304, nombre: "Dulce de leche c/ brownie", descripcion: "DDL con trozos de brownie artesanal", color: "#a0622d" },
  { id: 305, nombre: "Dulce de leche merengado", descripcion: "DDL con merengue italiano", color: "#e8c99a" },
  { id: 306, nombre: "Dulce de leche c/ nuez", descripcion: "DDL con nueces caramelizadas", color: "#b87c3d" },
]

export const SABORES_CREMA: SaborDeHelado[] = [
  { id: 401, nombre: "Vainilla", descripcion: "Vainilla clásica con extracto natural", color: "#fef3c7" },
  { id: 402, nombre: "Vainilla c/ oreo", descripcion: "Vainilla con galletitas Oreo trituradas", color: "#e5e7eb" },
  { id: 403, nombre: "Tramontana", descripcion: "Crema con galletitas y cobertura de chocolate", color: "#9ca3af" },
  { id: 404, nombre: "Crema flan", descripcion: "Sabor a flan casero con caramelo", color: "#fcd34d" },
  { id: 405, nombre: "Cappuccino", descripcion: "Café cappuccino cremoso", color: "#92400e" },
  { id: 406, nombre: "Mantecol helado", descripcion: "Sabor a mantecol con maní", color: "#d97706" },
  { id: 407, nombre: "Crema americana", descripcion: "Crema suave con extracto de vainilla", color: "#fde68a" },
  { id: 408, nombre: "Vainilla a la canela", descripcion: "Vainilla con canela molida artesanal", color: "#f59e0b" },
  { id: 409, nombre: "Mus de limón", descripcion: "Mousse de limón fresco y aireado", color: "#fef08a" },
  { id: 410, nombre: "Yogurt c/ maracuyá", descripcion: "Yogurt natural con maracuyá tropical", color: "#fb923c" },
  { id: 411, nombre: "Coco c/ nuez", descripcion: "Coco rallado con nueces tostadas", color: "#d1fae5" },
  { id: 412, nombre: "Cóctel de frutas", descripcion: "Mix de frutas frescas en crema", color: "#f9a8d4" },
  { id: 413, nombre: "Ananá al chantilly", descripcion: "Ananá con crema chantilly batida", color: "#fbbf24" },
  { id: 414, nombre: "Cereza a la crema", descripcion: "Cerezas frescas en crema suave", color: "#dc2626" },
  { id: 415, nombre: "Frutos del bosque", descripcion: "Mix de frutas del bosque silvestres", color: "#7c3aed" },
  { id: 416, nombre: "Pistacho", descripcion: "Helado de pistacho italiano", color: "#86efac" },
  { id: 417, nombre: "Balcarce", descripcion: "Torta balcarce en helado — merengue y crema", color: "#fce7f3" },
  { id: 418, nombre: "Crema del cielo", descripcion: "Crema suave con toques de caramelo", color: "#e0f2fe" },
  { id: 419, nombre: "Frutilla a la crema", descripcion: "Frutillas frescas con crema batida", color: "#fb7185" },
  { id: 420, nombre: "Crema rusa", descripcion: "Crema con mix de frutas confitadas", color: "#fda4af" },
  { id: 421, nombre: "Frambuesa a la crema", descripcion: "Frambuesas silvestres con crema", color: "#e879f9" },
  { id: 422, nombre: "Banana", descripcion: "Banana natural cremosa", color: "#fef08a" },
  { id: 423, nombre: "Bananita Chiara", descripcion: "Banana con cobertura de chocolate — el clásico de la casa", color: "#fbbf24" },
  { id: 424, nombre: "Granizado", descripcion: "Crema granizada clásica", color: "#bfdbfe" },
  { id: 425, nombre: "Menta granizada", descripcion: "Menta fresca granizada", color: "#6ee7b7" },
  { id: 426, nombre: "Higos al coñac", descripcion: "Higos macerados en coñac artesanal", color: "#7c3aed" },
  { id: 427, nombre: "Kinotos al whisky", descripcion: "Kinotos en almíbar con whisky", color: "#f97316" },
  { id: 428, nombre: "Sambayon", descripcion: "Clásico sambayon con marsala", color: "#fcd34d" },
  { id: 429, nombre: "Super sambayon", descripcion: "Sambayon con doble concentración", color: "#f59e0b" },
  { id: 430, nombre: "Don Pedro", descripcion: "Crema con dulce de leche y whisky", color: "#d97706" },
  { id: 431, nombre: "Almendrado", descripcion: "Crema con almendras caramelizadas", color: "#b45309" },
]

export const SABORES_ENVASADOS_DIET: SaborDeHelado[] = [
  { id: 501, nombre: "Chocolate diet", descripcion: "Chocolate sin azúcar", color: "#7c4b2a" },
  { id: 502, nombre: "Vainilla diet", descripcion: "Vainilla sin azúcar", color: "#fef3c7" },
  { id: 503, nombre: "Frutilla diet", descripcion: "Frutilla sin azúcar", color: "#f472b6" },
]

export const SABORES_ENVASADOS_STACC: SaborDeHelado[] = [
  { id: 601, nombre: "Frutilla S/TACC", descripcion: "Apto celíacos — sin gluten", color: "#f472b6" },
  { id: 602, nombre: "Vainilla S/TACC", descripcion: "Apto celíacos — sin gluten", color: "#fef3c7" },
  { id: 603, nombre: "Chocolate S/TACC", descripcion: "Apto celíacos — sin gluten", color: "#7c4b2a" },
  { id: 604, nombre: "Dulce de leche S/TACC", descripcion: "Apto celíacos — sin gluten", color: "#d4a574" },
]

// Todos los sabores juntos para la página de heladería
export const TODOS_SABORES = [
  ...SABORES_CREMA,
  ...SABORES_DULCE_LECHE,
  ...SABORES_CHOCOLATE,
  ...SABORES_AGUA,
]

export const PRODUCTOS_CAFETERIA_MOCK: Producto[] = [
  { id: 1001, nombre: "Café con leche", descripcion: "Espresso doble con leche vaporizada artesanal", cantidad: 999, precio: 2800, categoria: "Bebida caliente" },
  { id: 1002, nombre: "Medialunas x4", descripcion: "Con manteca, recién horneadas cada mañana", cantidad: 999, precio: 4500, categoria: "Panadería" },
  { id: 1003, nombre: "Granizado", descripcion: "Frutas de estación con hielo picado", cantidad: 999, precio: 3200, categoria: "Bebida fría" },
  { id: 1004, nombre: "Combo desayuno", descripcion: "Café + 2 medialunas + jugo de naranja", cantidad: 999, precio: 7000, categoria: "Promo" },
  { id: 1005, nombre: "Copa La Chiara", descripcion: "3 sabores de helado + crema batida + frutillas", cantidad: 999, precio: 6800, categoria: "Postre" },
  { id: 1006, nombre: "Chocolate caliente", descripcion: "Chocolate artesanal con crema batida y cacao", cantidad: 999, precio: 3500, categoria: "Bebida caliente" },
  { id: 1007, nombre: "Tostado especial", descripcion: "Pan de campo con jamón, queso y tomate fresco", cantidad: 999, precio: 5500, categoria: "Snack" },
  { id: 1008, nombre: "Banana split", descripcion: "Banana + 3 sabores + salsa de chocolate + crema", cantidad: 999, precio: 8200, categoria: "Postre" },
]

// ===================== CAFETERÍA =====================

export const CAFES_MOCK = [
  { id: 2001, nombre: "Café Expreso", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
  { id: 2002, nombre: "Café Con Leche", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
  { id: 2003, nombre: "Café Cortado", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
  { id: 2004, nombre: "Café Lagrima", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
  { id: 2005, nombre: "Café Con Crema", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
  { id: 2006, nombre: "Café Machiatto", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
  { id: 2007, nombre: "Café Latte", categoria: "Cafés", tamanios: ["Chico", "Mediano", "Grande", "XXL"] },
]

export const ESPECIALES_MOCK = [
  { id: 2101, nombre: "Cappuccino", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
  { id: 2102, nombre: "Cappuccino Caramel", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
  { id: 2103, nombre: "Mocha Latte", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
  { id: 2104, nombre: "Café Frío", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
  { id: 2105, nombre: "Café Irlandés", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
  { id: 2106, nombre: "Café Escoces", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
  { id: 2107, nombre: "Café Helado", categoria: "Especiales", tamanios: ["Chico", "Grande"] },
]

export const SIN_CAFE_MOCK = [
  { id: 2201, nombre: "Té", categoria: "Sin café" },
  { id: 2202, nombre: "Té Con Leche", categoria: "Sin café" },
  { id: 2203, nombre: "Submarino", categoria: "Sin café" },
  { id: 2204, nombre: "Jugo de Naranja", categoria: "Sin café" },
  { id: 2205, nombre: "Milkshake", categoria: "Sin café" },
  { id: 2206, nombre: "Limonada", categoria: "Sin café" },
  { id: 2207, nombre: "Batido de Frutos Rojos", categoria: "Sin café" },
  { id: 2208, nombre: "Chocolatada", categoria: "Sin café" },
]

export const PARA_LLEVAR_MOCK = [
  { id: 2301, nombre: "Café Chico", categoria: "Para llevar" },
  { id: 2302, nombre: "Café Grande", categoria: "Para llevar" },
]

export const PARA_ACOMPANAR_MOCK = [
  { id: 2401, nombre: "Medialuna (Unidad)", categoria: "Para acompañar" },
  { id: 2402, nombre: "Medialuna con Jamón y Queso", categoria: "Para acompañar" },
  { id: 2403, nombre: "Tostado de Jamón y Queso", categoria: "Para acompañar" },
  { id: 2404, nombre: "Tostadas", categoria: "Para acompañar" },
  { id: 2405, nombre: "Porción de Torta (Consultar)", categoria: "Para acompañar" },
  { id: 2406, nombre: "Porción de Budín", categoria: "Para acompañar" },
  { id: 2407, nombre: "Yogurt con Granola y Frutas", categoria: "Para acompañar" },
  { id: 2408, nombre: "Alfajor de Maicena", categoria: "Para acompañar" },
]

export const PROMOS_CAFETERIA_MOCK = [
  {
    id: 3001,
    nombre: "Promo N°1",
    descripcion: "Infusión + Dos Medialunas o Budín",
  },
  {
    id: 3002,
    nombre: "Promo N°2",
    descripcion: "Infusión + Porción de Tostadas + Yogurt con Granola",
  },
  {
    id: 3003,
    nombre: "Promo N°3",
    descripcion: "Infusión + Vasito con Jugo de Naranja + Medio Tostado de Jamón y Queso",
  },
  {
    id: 3004,
    nombre: "Promo N°4",
    descripcion: "Infusión + Jugo de Naranja + Porción de Torta",
  },
]

// ===================== POSTRES & COPAS =====================

export const COPAS_HELADAS_MOCK = [
  {
    id: 4001,
    nombre: "Copa Don Pedro",
    descripcion: "Crema helada con nueces y whisky, guarnecida con crocante de maní y salsa de caramelo.",
    emoji: "🥃",
  },
  {
    id: 4002,
    nombre: "Copa Frutal",
    descripcion: "4 sabores de helado frutales de agua decorado con salsas y crema chantilly y coctel de frutas.",
    emoji: "🍓",
  },
  {
    id: 4003,
    nombre: "Copa Italia",
    descripcion: "Crema helada de frutos del bosque, chocolate con almendras y chocolate blanco con frambuesas, decorado con toppings y opcional de crema.",
    emoji: "🇮🇹",
  },
  {
    id: 4004,
    nombre: "Copa Kids",
    descripcion: "2 sabores de helado a elección, decorados con toppings, crema y acompañado de salsas.",
    emoji: "🌈",
  },
]

export const POSTRES_HELADOS_MOCK = [
  {
    id: 4101,
    nombre: "Porción de Cassatta",
    descripcion: "Clásico postre helado italiano con frutas confitadas.",
  },
  {
    id: 4102,
    nombre: "Porción de Almendrado",
    descripcion: "Postre helado con cobertura de almendras tostadas.",
  },
  {
    id: 4103,
    nombre: "Bombón Escocés",
    descripcion: "Bombón helado con cobertura de chocolate.",
  },
]

export const ESPECIALES_HELADOS_MOCK = [
  {
    id: 4201,
    nombre: "Helado S/TACC y Diet",
    descripcion: "Cremas heladas de distintos sabores, libres de gluten o en su versión dietética.",
    badge: "Sin TACC · Diet",
    color: "#eff6ff",
    textColor: "#1d4ed8",
  },
  {
    id: 4202,
    nombre: "Yogurt Helado",
    descripcion: "Crema helada sabor yogurt natural, guarnecida con crema chantilly y toppings.",
    badge: "Especial",
    color: "#fdf4ff",
    textColor: "#7e22ce",
  },
]
