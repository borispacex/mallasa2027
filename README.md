# Invitación digital · Preste Virgen de Candelaria 2027

Invitación web para celular y computadora, solo frontend.
**Stack:** Vite + React 19 + TypeScript + Tailwind CSS 4. Sin backend ni base de datos.

## Empezar
```bash
npm install
npm run dev        # http://localhost:5173  (también se abre desde el celular en la misma red)
```
Prueba un enlace personalizado: `http://localhost:5173/?n=Familia%20Quispe&c=4`

## Qué incluye
| Sección | Detalle |
|---|---|
| Sobre de entrada | "Señor(a): … Presente.-" con el nombre del invitado y sus cupos; inicia la música |
| Portada | Imagen de la Virgen con resplandor, fraternidad, lema, Prestes y Pasantes |
| Cuenta regresiva | Hasta la misa (zona horaria de Bolivia) |
| Invitación, Oración, Agradecimiento | Pergaminos dorados |
| Cronograma folklórico | Pestañas por día en celular, columnas en computadora |
| Lugares | "Cómo llegar" (Google Maps) y mapa que se carga solo si se pide |
| Artistas | Tarjetas con brillo holográfico |
| Fotos del recuerdo | Galería con visor (teclado y deslizar con el dedo) |
| Confirmación | Formulario que arma el mensaje de WhatsApp (personas y días) |
| Calendario | Google Calendar y archivo .ics (iPhone/Outlook) con recordatorio |
| Auspiciadores | Con botones de llamar y WhatsApp |
| Música | Botón flotante; si no hay archivo, no aparece |
| Menú superior | Solo en computadora |

## Personalizar
1. Edita **`src/data/evento.json`**. Todo lo que está entre `[corchetes]` es pendiente.
2. Reemplaza las imágenes en `public/img/` (las actuales son recortes de la invitación de 2018,
   solo de prueba) y `public/og.jpg` (1200x630, vista previa en WhatsApp).
3. Pon la canción en `public/musica.mp3`.
4. Cambia el tema en `"tema"`: `preste-candelaria`, `preste-dorado` o `floral-terracota`
   (en `src/themes/index.ts`).
5. `npm run validar` te dice qué falta o está mal (horas, orden, números, archivos).

## Enlaces para cada invitado
```bash
cp invitados.ejemplo.csv invitados.csv   # nombre,cupos
npm run enlaces -- invitados.csv
```
Genera `enlaces.csv` (ábrelo en Excel) con el enlace, el mensaje y un link de WhatsApp listo
para enviar a cada invitado.

## Publicar
```bash
npm run build      # valida y genera dist/
```
Sube el contenido de `dist/` a Netlify, Vercel, GitHub Pages o tu hosting (puede ir en una
subcarpeta). Antes del build, pon la dirección real en `urlBase`.

## Con Claude Code en VS Code
El proyecto trae `CLAUDE.md` y dos skills en `.claude/skills/`. Por ejemplo:
"cambia los nombres de los prestes", "agrega un día al cronograma",
"crea un tema para el preste de Copacabana".
