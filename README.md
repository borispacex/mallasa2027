# Invitación digital · Preste Virgen de Candelaria 2027

Invitación web para celular y computadora, solo frontend.
**Enlace oficial (compartir este):** https://mallasa2027.surge.sh/\n**Respaldo (GitHub Pages):** https://borispacex.github.io/mallasa2027/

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
   solo de prueba) y `public/og-v2.jpg` (1200x630, vista previa en WhatsApp; si la cambias, usa otro nombre
   y actualiza `og.imagen`, porque WhatsApp guarda la imagen anterior).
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

## Vista previa en WhatsApp y envío
Al pegar el enlace en WhatsApp aparece una tarjeta con imagen, título y descripción
(se llama **vista previa del enlace** u *Open Graph*).

| Qué se ve | Dónde se cambia |
|---|---|
| Imagen (1200x630) | `public/og-v2.jpg` y `og.imagen` en `src/data/evento.json` |
| Título | `og.titulo` |
| Descripción | `og.descripcion` |

Cómo se envía:
- **Genérica** (grupos, estados): https://mallasa2027.surge.sh/ muestra "Señor(a): Familia y amigos".
- **Personal**: https://mallasa2027.surge.sh/?n=Familia%20Quispe&c=4 muestra el nombre y los lugares reservados.
- **Muchos invitados**: `npm run enlaces -- invitados.csv` genera `enlaces.csv`; abre el link
  de WhatsApp de cada fila, elige el contacto y envía.

La vista previa es la misma para todos los enlaces; el nombre solo aparece al abrir la invitación.
WhatsApp guarda la imagen anterior: al cambiarla, usa un nombre nuevo (`og-v3.jpg`).

Pendiente por mejorar:
- [ ] Imagen definitiva con foto de la Virgen autorizada (la actual es un recorte de 2018).
- [ ] Revisar cómo se ve en un celular real (tarjeta grande y miniatura).
- [ ] Ajustar título, descripción y mensaje de envío (`scripts/generar-enlaces.ts`).

## Fotos de Mallasa
Sección `mallasa` (`sobreLocalidad` en `evento.json`). Fotos de Wikimedia Commons, reducidas a 1280 px.
La licencia obliga a mostrar autor y licencia; no quitar el crédito.

| Archivo en `public/img/` | Autor | Licencia |
|---|---|---|
| [`mallasa-3.jpg`](https://commons.wikimedia.org/wiki/File:La_Paz_-_Mallasa_-_panoramio.jpg) | Pavel Špindler | CC BY 3.0 |
| [`mallasa-1.jpg`](https://commons.wikimedia.org/wiki/File:Mallasa.jpg) | Nkforv | CC BY-SA 4.0 |
| [`mallasa-2.jpg`](https://commons.wikimedia.org/wiki/File:View_from_Mallasa.jpg) | Nkforv | CC BY-SA 4.0 |

Pendiente: foto de la Iglesia Virgen de Candelaria. Guardarla como `public/img/iglesia.jpg` y agregar
`"imagen": "img/iglesia.jpg"` al lugar `iglesia` en `evento.json`.

## Publicar
### Surge.sh (enlace oficial)
Cada push a `main` publica en https://mallasa2027.surge.sh/. Configurar **una sola vez**, en tu terminal:
```bash
npm install -g surge
surge login     # pide correo y contraseña (crea la cuenta si no existe)
surge token     # muestra el token; no lo guardes en el repositorio
gh secret set SURGE_TOKEN --repo borispacex/mallasa2027   # pegar el token
```

### GitHub Pages (respaldo)
La invitación se publica en GitHub Pages: https://borispacex.github.io/mallasa2027/

Cada `git push` a `main` ejecuta `.github/workflows/deploy.yml`, que valida, compila y publica.
En un pull request solo valida y compila.

Activar Pages **una sola vez** (o en GitHub: Settings → Pages → Source → GitHub Actions):
```bash
gh api -X POST repos/borispacex/mallasa2027/pages -f build_type=workflow
```

Seguir el despliegue:
```bash
gh run watch
```

Enlace de prueba con invitado: https://borispacex.github.io/mallasa2027/?n=Familia%20Quispe&c=4

Para publicar en otro hosting: cambia `urlBase`, ejecuta `npm run build` y sube `dist/`.

## Con Claude Code en VS Code
El proyecto trae `CLAUDE.md` y dos skills en `.claude/skills/`. Por ejemplo:
"cambia los nombres de los prestes", "agrega un día al cronograma",
"crea un tema para el preste de Copacabana".
