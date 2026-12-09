# BUILD UP COMERCIAL — Sitio web

Landing page de **BUILD UP COMERCIAL**, empresa de diseño, construcción,
equipamiento y habilitación integral de espacios comerciales.

Desarrollada con **Next.js 16** (App Router) y TypeScript. El diseño, las
tipografías y las animaciones se mantienen exactamente iguales a la versión
estática original.

## Requisitos

- Node.js 20 o superior
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Build de producción

```bash
npm run build
npm start
```

## Estructura

```text
app/
  layout.tsx          Metadatos, fuentes y estilos globales
  page.tsx            Ensamblado de la landing y datos estructurados
  globals.css         Estilos del sitio
  fonts.css           @font-face locales
  icon.png            Favicon 512×512 (logo)
  apple-icon.png      Icono para iOS 180×180
  favicon.ico         Favicon 16/32/48 px
  sitemap.ts          Sitemap XML
  robots.ts           Robots.txt
components/           Secciones e interactividad
lib/site.ts           Datos de contacto y configuración del sitio
lib/faq.ts            Preguntas frecuentes (sección y schema FAQPage)
public/
  llms.txt            Resumen del sitio para modelos de lenguaje
  img/                Fotografías y portada para redes (og.jpg)
  fonts/              Montserrat y Roboto (archivos locales)
```

## Datos de contacto

Todos los datos están centralizados en `lib/site.ts`:

- Teléfono y WhatsApp: `+56 9 9996 0549`
- Correo: `jaimediazceo@gmail.com`
- Dirección: `Avenida Macul 3072, Santiago`
- Dominio: `https://buildupcomercial.cl`

El botón flotante, el cotizador, el footer y los datos estructurados leen estos
valores. Si cambia un dato, se actualiza en todo el sitio.

## Cotizador

El formulario de 4 pasos valida los datos y abre WhatsApp con un mensaje
resumido del proyecto. No requiere servidor ni base de datos.

## Fotografías

Las imágenes actuales son **referenciales** (Unsplash, licencia comercial) y así
se rotulan en la página. Reemplazar los archivos de `public/img/` manteniendo
los mismos nombres:

- `hero.webp` (portada)
- `cafe.webp`, `heladeria-vitrina.webp`, `pasteleria.webp`, `restaurante.webp`
- `antes.webp`, `despues.webp`
- `equipamiento.webp`, `obra.webp`, `cta.webp`
- `serv-diseno.webp`, `serv-obra.webp`, `serv-mobiliario.webp`, `serv-entrega.webp`
  (tarjetas de Servicios)
- `og.jpg` (vista previa al compartir el link, 1200×630; debe mantenerse en JPG)

Las fotos están en WebP de 1600 px de ancho: pesan menos y el optimizador de
Next/Vercel las sirve en el formato que acepte cada navegador. Al reemplazarlas,
mantener el formato WebP y ese ancho (idealmente menos de 400 KB).

## Publicación en Vercel

1. Subir el repositorio a GitHub.
2. En Vercel, elegir **Add New → Project** e importar el repositorio.
3. Vercel detecta Next.js automáticamente. No requiere configuración adicional.
4. (Opcional) Definir `NEXT_PUBLIC_SITE_URL=https://buildupcomercial.cl`.
   Si no se define, se usa ese mismo dominio por defecto.
5. Agregar `buildupcomercial.cl` en **Settings → Domains** y seguir las
   instrucciones de DNS de Vercel.

## Dominio y SEO

- Canonical, Open Graph y sitemap apuntan a `https://buildupcomercial.cl`.
- Los datos estructurados (`@graph`) incluyen `ProfessionalService` con catálogo de
  servicios y cobertura, `WebSite` y `FAQPage` con las 6 preguntas visibles.
- `public/llms.txt` ofrece un resumen en Markdown para modelos de lenguaje; se
  sirve en `/llms.txt` y debe actualizarse si cambian servicios o datos de contacto.
- La imagen `og.jpg` debe vivir en `public/img/og.jpg` para que Vercel la sirva
  en las vistas previas de WhatsApp y LinkedIn.

## Créditos de imágenes

Fotografías de Unsplash bajo la licencia Unsplash (uso comercial permitido).
Se rotulan como referenciales. La imagen `heladeria-vitrina.webp` (vitrina de
helados) es una imagen generada con IA. Reemplazar por el portafolio real de Leone
(Macul, Villa Alemana e Irarrázabal) cuando esté disponible.

Las cuatro fotos de Servicios provienen de estas imágenes de Unsplash:

- Evaluación y diseño — `https://images.unsplash.com/photo-1503387837-b154d5074bd2`
- Construcción y remodelación — `https://images.unsplash.com/photo-1504307651254-35680f356dfd`
- Mobiliario y equipamiento — `https://images.unsplash.com/photo-1505798577917-a65157d3320a`
- Permisos y llave en mano — `https://images.unsplash.com/photo-1472851294608-062f824d29cc`
