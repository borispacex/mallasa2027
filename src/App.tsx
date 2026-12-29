import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import datos from './data/evento.json'
import type { Evento, SeccionId } from './types'
import { aplicarTema } from './themes'
import { leerInvitado } from './lib/invitado'
import { validarEvento } from './lib/validar'
import { Sobre } from './components/Sobre'
import { Musica } from './components/Musica'
import { Navegacion } from './components/Navegacion'
import { IndicadorLateral, type ItemSeccion } from './components/IndicadorLateral'
import { Portada } from './components/Portada'
import { CuentaRegresiva } from './components/CuentaRegresiva'
import { TarjetaLibro } from './components/TarjetaLibro'
import { Agradecimiento, Cierre, Invitacion, Oracion, Recomendaciones } from './components/Textos'
import { Cronograma } from './components/Cronograma'
import { Lugares } from './components/Lugares'
import { Localidad } from './components/Localidad'
import { Artistas } from './components/Artistas'
import { Galeria } from './components/Galeria'
import { Confirmacion } from './components/Confirmacion'
import { Auspiciadores, Calendario } from './components/Extras'
import { FranjaDorada, ProgresoScroll } from './components/ui'
import { LuzCandelariaCanvas } from './components/LuzCandelariaCanvas'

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

  // Detecta la sección visible mientras el usuario hace scroll libremente
  useEffect(() => {
    if (!abierto) return
    const actualizar = () => {
      const mitad = window.innerHeight * 0.42
      let indice = 0
      itemsMenu.forEach((item, i) => {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= mitad) indice = i
      })
      setActivo(indice)
    }
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    window.addEventListener('resize', actualizar, { passive: true })
    return () => {
      window.removeEventListener('scroll', actualizar)
      window.removeEventListener('resize', actualizar)
    }
  }, [abierto, itemsMenu])

  const irASeccion = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const secciones: Record<SeccionId, ReactNode> = {
    portada: <Portada evento={evento} invitado={invitado} />,
    cuenta: <CuentaRegresiva evento={evento} />,
    tarjeta: <TarjetaLibro evento={evento} />,
    invitacion: <Invitacion evento={evento} />,
    oracion: <Oracion evento={evento} />,
    cronograma: <Cronograma evento={evento} />,
    lugares: <Lugares evento={evento} />,
    mallasa: <Localidad evento={evento} />,
    artistas: <Artistas evento={evento} />,
    recomendaciones: <Recomendaciones evento={evento} />,
    galeria: <Galeria evento={evento} />,
    confirmacion: <Confirmacion evento={evento} invitado={invitado} />,
    calendario: <Calendario evento={evento} />,
    agradecimiento: <Agradecimiento evento={evento} />,
    auspiciadores: <Auspiciadores evento={evento} />,
    cierre: <Cierre evento={evento} />,
  }

  return (
    <>
      <div className="fondo-fijo" aria-hidden />
      <LuzCandelariaCanvas />
      {abierto && <ProgresoScroll />}
      {evento.musica && <audio ref={audio} src={evento.musica} loop preload="metadata" />}
      <Sobre evento={evento} invitado={invitado} alAbrir={abrir} />
      {abierto && (
        <>
          <Navegacion evento={evento} items={itemsMenu} activo={activo} alIr={irASeccion} />
          <IndicadorLateral items={itemsMenu} activo={activo} alIr={irASeccion} />
          <main className="relative z-10 overflow-x-clip">
            {evento.secciones.map((id) => (
              <div key={id}>{secciones[id]}</div>
            ))}
          </main>
          <footer className="relative z-10 overflow-x-clip pb-24 text-center text-xs text-white/80">
            <FranjaDorada className="mb-6 px-6" />
            {evento.fraternidad?.nombre} · {evento.anio}
          </footer>
          {evento.musica && <Musica audio={audio} />}
        </>
      )}
    </>
  )
}
