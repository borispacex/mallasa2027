import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fuentes utilizadas en el proyecto (incluidas localmente, sin depender de Google Fonts)
import '@fontsource/great-vibes/latin-400.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/latin-600.css'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import './index.css'
import { aplicarPerfilNavegador } from './lib/navegador'
import { ErrorBoundary } from './components/ErrorBoundary'
import App from './App'

// Detecta WebViews (lectores QR, WhatsApp, IG, FB, TikTok) antes del primer render
aplicarPerfilNavegador()

// Al recargar se vuelve a mostrar el sobre: la página debe empezar arriba (protegido para WebViews)
try {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual'
  }
} catch {
  /* algunos WebViews restringidos bloquean el acceso a history.scrollRestoration */
}

// Marca global para el watchdog ES5 de index.html
;(window as unknown as { __APP_MONTADA?: boolean }).__APP_MONTADA = true

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  )
}
