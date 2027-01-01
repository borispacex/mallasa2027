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
        '%THEME_COLOR%': e.og?.colorTema ?? '#064420',
        '%EVENTO_TITULO%': e.fraternidad?.nombre ?? e.titulo,
        '%EVENTO_LEMA%': e.lema ?? '',
        '%EVENTO_LOCALIDAD%': `${e.localidad ?? ''} · ${e.anio ?? ''}`.trim(),
      }
      return Object.entries(valores).reduce(
        (h, [k, v]) => h.replaceAll(k, String(v).replace(/"/g, '&quot;')),
        html,
      )
    },
  }
}

/**
 * Quita las referencias duplicadas `.woff` de @fontsource dejando solo `.woff2`
 * (compatible desde Android 5 WebView / Chrome 36 / Safari 10), ahorrando 8 archivos de fuente.
 */
function soloFuentesWoff2(): Plugin {
  return {
    name: 'solo-fuentes-woff2',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('@fontsource') && id.endsWith('.css')) {
        return code.replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g, '')
      }
    },
  }
}

/**
 * Convierte el script final de producción de `<script type="module" crossorigin>`
 * a `<script defer>` clásico (junto con formato IIFE) y elimina `crossorigin` del CSS.
 * Garantiza compatibilidad con lectores QR y WebViews Android/iOS sin afectar `npm run dev`.
 */
function scriptClasicoCompatible(): Plugin {
  return {
    name: 'script-clasico-compatible',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html
          .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
          .replace(
            /<script\s+type="module"\s+(?:crossorigin\s+)?src="([^"]+)"><\/script>/g,
            '<script defer src="$1"></script>',
          )
          .replace(
            /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+)">/g,
            '<link rel="stylesheet" href="$1">',
          )
      },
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
  plugins: [
    soloFuentesWoff2(),
    react(),
    tailwindcss(),
    openGraphDelEvento(),
    scriptClasicoCompatible(),
    excluirOriginales(),
  ],
  build: {
    // Sintaxis ES2015 clásica en IIFE + CSS externo separado (cero inyección pesada de CSS por JS)
    target: ['es2015', 'chrome60', 'safari11'],
    cssTarget: ['chrome60', 'safari11'],
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: {
      output: {
        format: 'iife',
      },
    },
  },
})
