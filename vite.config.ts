import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync, rmSync } from 'node:fs'

// Rellena las etiquetas Open Graph de index.html con los datos de evento.json,
// para que al compartir el enlace por WhatsApp salga el título y la imagen correctos.
function openGraphDelEvento(): Plugin {
  return {
    name: 'open-graph-del-evento',
    transformIndexHtml(html) {
      const e = JSON.parse(readFileSync('src/data/evento.json', 'utf8'))
      const base = String(e.urlBase ?? '').replace(/\/?$/, '/')
      const valores: Record<string, string> = {
        '%OG_TITLE%': e.og?.titulo ?? e.titulo,
        '%OG_DESCRIPTION%': e.og?.descripcion ?? e.lema ?? '',
        '%OG_IMAGE%': base + (e.og?.imagen ?? 'og.jpg'),
        '%OG_URL%': base,
        '%THEME_COLOR%': e.og?.colorTema ?? '#0e2c70',
      }
      return Object.entries(valores).reduce(
        (h, [k, v]) => h.replaceAll(k, String(v).replace(/"/g, '&quot;')),
        html,
      )
    },
  }
}

// Evita empaquetar en dist/ los originales pesados de public/pagina (PNG/PDF/MP4 sin optimizar).
function excluirOriginales(): Plugin {
  return {
    name: 'excluir-originales',
    closeBundle() {
      rmSync('dist/pagina', { recursive: true, force: true })
    },
  }
}

export default defineConfig({
  base: './', // rutas relativas: el build funciona en cualquier subcarpeta del hosting
  plugins: [react(), tailwindcss(), openGraphDelEvento(), excluirOriginales()],
})
