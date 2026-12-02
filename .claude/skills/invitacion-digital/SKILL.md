---
name: invitacion-digital
description: Crear o editar invitaciones digitales web (preste, boda, 15 años, bautizo) con esta plantilla React solo frontend - datos en evento.json, temas, enlaces por invitado y confirmación por WhatsApp.
---

# Invitación digital (solo frontend)

Plantilla Vite + React + TypeScript + Tailwind 4. Todo el contenido del evento vive en
`src/data/evento.json`; el código no se toca para un evento nuevo. Se ve en celular
(una columna) y en computadora (columnas, menú superior fijo).

## Mapa del proyecto
```
src/data/evento.json      contenido del evento (tipos en src/types.ts)
src/themes/index.ts       temas: colores y fuentes como variables CSS
src/index.css             clases visuales: titulo-festivo, titulo-oro, cinta, pergamino,
                          franja-wiphala, brillo, boton-oro, boton-borde, aparecer
src/components/           una sección por componente (Portada, Cronograma, Lugares, ...)
  ui.tsx                  Aparecer, Cinta, Seccion, FranjaWiphala, Icono
src/lib/invitado.ts       lee ?i=<token> o ?n=&c= del enlace
src/lib/validar.ts        reglas de revisión de evento.json
src/lib/enlaces.ts        WhatsApp, Google Maps, Google Calendar, .ics
src/lib/fecha.ts          fechas en es-BO y zona America/La_Paz
scripts/validar.ts        npm run validar (también corre antes de cada build)
scripts/generar-enlaces.ts npm run enlaces -- invitados.csv
public/                   img/, og.jpg (1200x630), musica.mp3
```

## Comandos
- `npm run dev` servidor local (con `--host` se prueba en el celular por la red local).
- `npm run validar` revisa datos, horas, orden, números de WhatsApp, textos `[pendientes]` y archivos.
- `npm run build` valida, revisa tipos y genera `dist/` (rutas relativas, sirve en cualquier subcarpeta).
- `npm run enlaces -- invitados.csv` genera `enlaces.csv` con enlace y mensaje por invitado.

## Flujo para un evento nuevo
1. **Pedir datos** (ver lista abajo). Lo que falte se deja como `[texto entre corchetes]`:
   el validador lo marca como pendiente.
2. **Editar `evento.json`**. Reglas:
   - `fecha` con zona horaria: `2027-02-02T11:00:00-04:00`. Es la cuenta regresiva y el calendario.
   - Días del cronograma en ISO (`2027-02-01`); el día de la semana se calcula solo, no se escribe.
   - Horas en 24 h (`07:00`, `16:30`). Se ordenan solas, pero el validador avisa si están desordenadas.
   - `lugar` de cada actividad = `id` de un elemento de `lugares`.
   - WhatsApp con código de país: `591` + 8 dígitos.
   - `secciones` define qué se muestra y en qué orden; quitar un id oculta la sección.
3. **Imágenes** en `public/img/` como WebP de 1600 px de ancho como máximo. `og.jpg` de 1200x630
   para la vista previa de WhatsApp. Canción en `public/musica.mp3` (128 kbps); si falta,
   la invitación funciona sin música.
4. **Tema**: `"tema"` en evento.json. Para un tema nuevo, copiar uno en `src/themes/index.ts`.
5. **Revisar** con `npm run validar` y `npm run dev`: ver a 375 px y a 1366 px, abrir con
   `?n=Familia%20Prueba&c=3`, probar el sobre, la música, la cuenta regresiva y los botones
   de Maps, WhatsApp y calendario.
6. **Publicar**: `npm run build` y subir `dist/` (Netlify, Vercel, GitHub Pages o cualquier
   hosting) en `/<slug>/`. Actualizar `urlBase` antes del build para que la vista previa funcione.
7. **Enlaces por invitado**: `npm run enlaces -- invitados.csv` y entregar `enlaces.csv`.

## Datos a pedir al cliente
Tipo de evento, título y lema, anfitriones (y familia), fecha y hora principal, cronograma por
día, lugares con dirección o enlace de Maps, texto de invitación, recomendaciones (vestimenta,
puntualidad), fotos, canción, artistas o grupos, auspiciadores, números de WhatsApp para
confirmar, fecha límite de confirmación, lista de invitados con cupos (`nombre,cupos`) y la
dirección web donde se publicará.

## Reglas de diseño y código
- Mobile-first: probar siempre primero a 375 px; desktop desde `md:` (768 px) y `lg:` (1024 px).
- Usar las clases de tema (`bg-fondo`, `text-oro`, `font-script`...) y nunca colores fijos,
  para que cambiar de tema funcione.
- Cada sección nueva: componente en `src/components`, id en `SeccionId` (types.ts) y entrada en
  el mapa `secciones` de `App.tsx`. Envolver bloques en `<Aparecer>` y títulos en `<Cinta>`.
- Sin backend: confirmación por WhatsApp (y opcional `rsvp.googleForm`). Nunca poner la lista
  completa de invitados en el código; el nombre y los cupos viajan en el enlace.
- La música solo arranca con el clic de "Abrir invitación" (restricción de iPhone y Chrome).
- Respetar `prefers-reduced-motion` en animaciones nuevas.
- Para una dirección visual nueva, cargar también el skill `frontend-design`.
- Para un preste, seguir además el skill `invitacion-preste`.
