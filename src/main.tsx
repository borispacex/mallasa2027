import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fuentes incluidas en el proyecto (no dependen de Google Fonts)
import '@fontsource/lilita-one/latin-400.css'
import '@fontsource/great-vibes/latin-400.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/latin-600.css'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/montserrat/latin-800.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import './index.css'
import App from './App'

// Al recargar se vuelve a mostrar el sobre: la página debe empezar arriba y no donde quedó
history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
