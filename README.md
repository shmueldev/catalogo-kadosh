# Catálogo Kadosh Studio — cuadros por WhatsApp

Catálogo digital estático (React + Vite) para mostrar cuadros decorativos y recibir pedidos por WhatsApp.
Sin backend, sin base de datos, sin carrito y sin costos: se publica gratis en GitHub Pages o Cloudflare Pages.

- Portada, colecciones, catálogo con filtros y búsqueda, detalle de cada cuadro, proceso y personalizados.
- Botón de WhatsApp en cada producto con un mensaje que incluye nombre, referencia, colección y enlace.
- Enlace propio por producto (`/p/flo-001/`) que al compartirse muestra **la foto de ese cuadro**.
- **Las imágenes no se guardan en el proyecto**: se cargan desde Pinterest con enlaces. El sitio completo pesa menos de 400 KB.

---

## 1. Instalar

Necesitas [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install
npm run dev        # abre http://localhost:5173
```

## 2. Configurar el negocio

Abre **`src/config.js`**:

| Campo            | Qué es                                                                     |
| ---------------- | -------------------------------------------------------------------------- |
| `businessName`   | Nombre de la marca                                                         |
| `tagline`        | Frase corta                                                                |
| `whatsappNumber` | Número **con código de país, solo dígitos**. Ej: `573122455359`            |
| `instagram`      | Usuario sin @                                                              |
| `siteUrl`        | Dirección pública (solo para Cloudflare; en GitHub Pages se pone sola)     |
| `messages`       | Textos que se envían por WhatsApp                                          |
| `logo`           | `null` muestra el nombre como logotipo; o pon tu logo en `public/logo.png` y escribe `'logo.png'` |
| `hero`, `ticker`, `process`, `bespoke` | Textos e imágenes de la portada, franja dorada, proceso y personalizados |

Colores (negro y dorado) y tipografías (Sora + Inter): al inicio de `src/styles/global.css`.

## 3. Agregar productos

Todo se hace en **`src/data/products.js`**:

1. En Pinterest abre el pin → clic derecho sobre la imagen → **Copiar dirección de imagen**.
   Sirve cualquier enlace que empiece por `https://i.pinimg.com/...`.
2. Copia un bloque existente, pégalo antes del `];` final y cambia los datos:
   ```js
   {
     id: 34,
     name: 'Rosas rojas',
     reference: 'FLO-010',          // única: es el enlace /p/flo-010/
     category: 'flores',
     format: 'Tríptico',
     description: 'Rosas rojas sobre fondo crema con detalles dorados.',
     price: null,                   // o 229000
     image: 'https://i.pinimg.com/736x/aa/bb/cc/....jpg',
     featured: false,
   },
   ```
3. Guarda. Si estás en `npm run dev` se ve al instante.

El sitio elige solo el tamaño de la imagen (474, 736 o 1200 px) según la pantalla.

- **Quitar** un producto: borra su bloque.
- **Agotado**: agrega `available: false`.
- **Precio**: `price: 229000` (si es `null` se muestra "Precio a consultar").

> Si un pin se borra de Pinterest, ese cuadro mostrará "Imagen no disponible" hasta que cambies el enlace.
> Usa solo imágenes que puedas publicar y que correspondan a cuadros que realmente fabricas.

## 4. Colecciones

Edita **`src/data/categories.js`**: `slug`, `name`, `description`, `refPrefix`, `cover` (enlace de imagen)
y `custom: true` para la colección de personalizados. El orden de la lista es el orden en pantalla.

## 5. Publicar gratis

### a) Subir a GitHub
```bash
git init
git add .
git commit -m "Catálogo inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

### b) Opción A — GitHub Pages (GitHub Actions)
El proyecto trae el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Haz `git push` a `main` (o en **Actions** ejecuta *Publicar en GitHub Pages*).
3. En 1–2 minutos queda en `https://TU_USUARIO.github.io/TU_REPO/`.

El workflow le pasa al build la dirección y la subruta de GitHub Pages: enlaces `/p/<ref>/` y vistas
previas funcionan sin tocar `siteUrl`. Con dominio propio (Settings → Pages → Custom domain) también.

### c) Opción B — Cloudflare Pages
1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Build command: `npm run build` · Output directory: `dist` · (opcional) `NODE_VERSION` = `20`.
3. Copia la dirección `https://….pages.dev` en `siteUrl` de `src/config.js` y haz push.

### Actualizar
Edita `products.js` (en tu computador o directamente en GitHub con el lápiz) y haz commit/push:
el sitio se publica solo.

## 6. Correr con Docker (local)

```bash
docker compose up -d --build     # http://localhost:8090
docker compose down              # detener
```

Después de cambiar productos, vuelve a ejecutar `docker compose up -d --build`.

## 7. Estructura

```
public/                   favicon, ícono y _headers
scripts/prerender.mjs     Crea /p/<ref>/ con vista previa, sitemap, robots y 404
src/
  config.js               Datos del negocio, WhatsApp y textos
  data/categories.js      Colecciones
  data/products.js        Productos (con enlaces de imagen)
  utils/images.js         Tamaños de Pinterest y vistas previas
  components/             Header, Hero, Collections, Catalog, ProductCard,
                          ProductModal, Process, CustomOrder, Footer, SmartImage…
  styles/global.css       Estilos (mobile-first)
.github/workflows/        Publicación en GitHub Pages
Dockerfile, nginx.conf    Contenedor local
```

## 8. Comandos

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor local para ver cambios            |
| `npm run build`   | Genera el sitio final en `dist/`           |
| `npm run preview` | Muestra localmente el resultado de `build` |

## Notas

- WhatsApp guarda en caché las vistas previas: si cambias la foto de un producto ya compartido, puede tardar en actualizarse.
- Los enlaces usan `https://wa.me/`: no requieren API ni credenciales.
