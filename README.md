# Showroom Virtual — Next.js

## Instalación local
```bash
npm install
npm run dev
```
Abrí http://localhost:3000

## Reemplazar tus assets
| Qué | Dónde va | Reemplaza en el código |
|---|---|---|
| Imagen de fondo del hero | `public/images/hero.jpg` | `app/globals.css` → `.hero { background: ... url("/images/hero.jpg") }` |
| Poster del video | `public/images/poster-video.jpg` | `app/page.js` |
| Video recorrido | `public/videos/recorrido.mp4` | `app/page.js` |
| Panoramas 360° (D5 Render) | `public/panoramas/living.jpg`, etc. | `components/PannellumViewer.js` → objeto `ESCENAS` |
| Número de WhatsApp | — | `app/page.js` (dos lugares, buscá `wa.me`) |

## Cambiar colores y tipografía
Todo sale de un solo lugar: el bloque `:root { ... }` al principio de
`app/globals.css`. Cambiás un valor hex ahí y se actualiza en todo el sitio.

## Agregar más escenas al tour 360°
En `components/PannellumViewer.js`, sumá una entrada más al objeto `ESCENAS`
con su `panorama` y sus `hotSpots` (para conectarla con otras escenas).

## Deploy
1. Subí esta carpeta a un repositorio de GitHub.
2. Entrá a vercel.com → "New Project" → importá el repo. Vercel detecta
   Next.js automáticamente, no hace falta configurar nada.
3. Una vez deployado, andá a Project Settings → Domains y agregá tu dominio
   propio (te va a pedir cargar un registro CNAME o A en el proveedor donde
   compraste el dominio).

## Próximo paso (cuando quieras escalar)
Cuando tengas varios proyectos o quieras el selector de piso/unidad con
disponibilidad en tiempo real, el siguiente paso es sumar una base de datos
(Supabase es la más simple para arrancar) y crear rutas dinámicas tipo
`app/buildings/[id]/floors/page.js`.
