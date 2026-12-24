# La Chiara: sitio web

Next.js 16 y React 19, con CSS propio. Los sabores y tamaños salen del backend (`lachiara-backend`).

## Levantar en desarrollo

Con el backend corriendo en `http://localhost:8080`:

```bash
npm install
npm run dev
```

Las variables están explicadas en `.env.example`. Para revisar antes de subir: `npm run lint`, `npm run typecheck` y `npm run build`.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Páginas del sitio | `app/(sitio)/` |
| Panel de franquicias (`/panel`) y administración (`/administracion`) | `app/panel/`, `app/administracion/`, `components/panel/` |
| Menú y datos de contacto | `lib/site.ts` (lo que está en `null` no se muestra) |
| Mis puntos (clientes) | `app/(sitio)/mis-puntos/`, `components/MemberArea.tsx` |
| Abrí tu franquicia | `app/(sitio)/franquicias/`, `components/FranchiseForm.tsx` (la hoja) y `components/Envelope.tsx` (el sobre y la estampilla). La carta le llega por mail al dueño (`NOTIFY_FRANCHISES_TO` en el backend) |
| Comunicación con el backend | `lib/api.ts`, `lib/catalog.ts`, `lib/session.ts` (con ingreso) |
| Ilustraciones | `components/Art.tsx` |
| Armado del pedido | `components/OrderBuilder.tsx` |
| Colores y estilos | `app/globals.css` |

## Antes de publicar

- Completar dirección, horarios e Instagram en `lib/site.ts`, y `NEXT_PUBLIC_WHATSAPP`.
- Revisar el texto de "Quiénes somos" con la heladería.
- Definir `NEXT_PUBLIC_API_URL` y `API_URL` antes del build: quedan fijas. El panel llega al backend por `/api/v1/…` del mismo sitio (`next.config.ts`).

## Página de inicio

- **Pedido por WhatsApp** (`components/HomeOrder.tsx`): arma el mensaje y abre WhatsApp. No pasa por el backend ni queda guardado. Usa el WhatsApp que cada dueño carga en el panel y, si falta, `NEXT_PUBLIC_WHATSAPP`.
- **Locales**: salen del backend y se editan en `/administracion/locales`. Los cargados son un listado de 2021, a confirmar antes de publicar.
- **Mapa** (`components/StoreMap.tsx`): Leaflet con imágenes de OpenStreetMap, sin clave. Con mucho tráfico hay que pasar a un proveedor propio.
- **Notas** (`components/Nota.tsx`): datos que faltan. Se ven con `npm run dev`, no en producción.
- **Sabores**: las 8 fotos de `assets/sabores/` son ilustrativas, generadas con IA (Higgsfield), con el logo agregado. Para usar una real, reemplazar el archivo: 720 × 900, fondo transparente. Qué sabores se destacan y sus colores están en `lib/showcase.ts`. El diseño parte de "Smoothie Slider" de motionsites.ai.
- **Pote del pedido**: `components/Pot.tsx` lo muestra y `lib/tub-scene.ts` lo dibuja en 3D (WebGL2, sin librerías). El color sale del catálogo; las vetas y los trozos, del nombre del sabor en `lib/tub-flavors.ts`. Sin WebGL2 queda el dibujo simple.
- **Portada** (`components/Hero.tsx`): dos potes entre las palabras ICE- y CREAM; cada sabor de `lib/showcase.ts` cambia los potes y el color de fondo, y se puede sumar al pedido. Composición inspirada en "Berrywell" de motionsites.ai. Letras de Google Fonts: Bagel Fat One en los títulos y League Gothic en ICE- CREAM.
