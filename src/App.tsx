import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import datos from './data/evento.json'
import type { Evento, SeccionId } from './types'
import { aplicarTema } from './themes'
import { leerInvitado } from './lib/invitado'
import { validarEvento } from './lib/validar'
import { Sobre } from './components/Sobre'
import { Musica } from './components/Musica'
import { Navegacion } from './components/Navegacion'
import { IndicadorLateral, type ItemSeccion } from './components/IndicadorLateral'
import { ProgresoScroll } from './components/ui'
import { LuzCandelariaCanvas } from './components/LuzCandelariaCanvas'

const cargarContenido = () => import('./components/ContenidoInvitacion')
const ContenidoInvitacion = lazy(cargarContenido)

const evento = datos as Evento
aplicarTema(evento.tema)

if (import.meta.env.DEV) {
  const avisos = validarEvento(evento)
  if (avisos.length) {
    console.groupCollapsed(`evento.json: ${avisos.length} observaciones`)
    avisos.forEach((a) =>
      (a.nivel === 'error' ? console.error : console.warn)(`[${a.campo}] ${a.mensaje}`),
    )
    console.groupEnd()
  }
}

const ETIQUETAS_MENU: Record<SeccionId, string> = {
  portada: 'Inicio',
  cuenta: 'Cuenta',
  invitacion: 'Invitación',
  oracion: 'Oración',
  cronograma: 'Cronograma',
  lugares: 'Ubicaciones',
  mallasa: 'Mallasa',
  artistas: 'Cartelera',
  recomendaciones: 'Notas',
  galeria: 'Fotos',
  confirmacion: 'Confirmar',
  calendario: 'Agenda',
  agradecimiento: 'Agradecimiento',
  auspiciadores: 'Producción',
  tarjeta: 'Nuestra invitación',
  cierre: 'Cierre',
}

export default function App() {
  const invitado = useMemo(() => leerInvitado(location.search, evento.cuposPorDefecto), [])
  const audio = useRef<HTMLAudioElement>(null)
  const [abierto, setAbierto] = useState(false)
  const [activo, setActivo] = useState(0)

  // Precarga silenciosa del cuerpo principal apenas se muestra el sobre (al abrir ya está listo)
  useEffect(() => {
    const id = setTimeout(() => {
      cargarContenido().catch(() => {})
    }, 180)
    return () => clearTimeout(id)
  }, [])

  const abrir = () => {
    setAbierto(true)
    const a = audio.current
    if (!a) return
    a.volume = 0.4
    a.play().catch(() => {
      /* sin archivo de música o el navegador lo bloqueó: se sigue sin audio */
    })
  }

  const itemsMenu = useMemo<ItemSeccion[]>(
    () =>
      evento.secciones
        .filter((id) => id !== 'cuenta' && id !== 'calendario')
        .map((id) => ({ id, etiqueta: ETIQUETAS_MENU[id] })),
    [],
  )

  // Scroll-spy con throttling por requestAnimationFrame (sin reflows por píxel)
  useEffect(() => {
    if (!abierto) return
    let raf = 0
    const actualizar = () => {
      raf = 0
      const mitad = window.innerHeight * 0.42
      let indice = 0
      for (let i = 0; i < itemsMenu.length; i++) {
        const el = document.getElementById(itemsMenu[i].id)
        if (el && el.getBoundingClientRect().top <= mitad) indice = i
      }
      setActivo((anterior) => (anterior === indice ? anterior : indice))
    }
    const programar = () => {
      if (!raf) raf = requestAnimationFrame(actualizar)
    }
    actualizar()
    window.addEventListener('scroll', programar, { passive: true })
    window.addEventListener('resize', programar, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', programar)
      window.removeEventListener('resize', programar)
    }
  }, [abierto, itemsMenu])

  const irASeccion = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <div className="fondo-fijo" aria-hidden />
      {abierto && <LuzCandelariaCanvas activo={abierto} />}
      {abierto && <ProgresoScroll />}
      {evento.musica && <audio ref={audio} src={evento.musica} loop preload="none" />}
      <Sobre evento={evento} invitado={invitado} alAbrir={abrir} />
      {abierto && (
        <>
          <Navegacion evento={evento} items={itemsMenu} activo={activo} alIr={irASeccion} />
          <IndicadorLateral items={itemsMenu} activo={activo} alIr={irASeccion} />
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center px-6 text-center text-sm text-oro/90">
                Preparando la invitación…
              </div>
            }
          >
            <ContenidoInvitacion evento={evento} invitado={invitado} />
          </Suspense>
          {evento.musica && <Musica audio={audio} />}
        </>
      )}
    </>
  )
}
