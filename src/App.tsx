import { useMemo, useRef, type ReactNode } from 'react'
import datos from './data/evento.json'
import type { Evento, SeccionId } from './types'
import { aplicarTema } from './themes'
import { leerInvitado } from './lib/invitado'
import { validarEvento } from './lib/validar'
import { Sobre } from './components/Sobre'
import { Musica } from './components/Musica'
import { Navegacion } from './components/Navegacion'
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
import { FranjaWiphala, ProgresoScroll } from './components/ui'

const evento = datos as Evento
aplicarTema(evento.tema)

if (import.meta.env.DEV) {
  const avisos = validarEvento(evento)
  if (avisos.length) {
    console.groupCollapsed(`evento.json: ${avisos.length} observaciones`)
    avisos.forEach((a) => (a.nivel === 'error' ? console.error : console.warn)(`[${a.campo}] ${a.mensaje}`))
    console.groupEnd()
  }
}

export default function App() {
  const invitado = useMemo(() => leerInvitado(location.search, evento.cuposPorDefecto), [])
  const audio = useRef<HTMLAudioElement>(null)

  const abrir = () => {
    const a = audio.current
    if (!a) return
    a.volume = 0.4
    a.play().catch(() => {
      /* sin archivo de música o el navegador lo bloqueó: se sigue sin audio */
    })
  }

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
      <ProgresoScroll />
      {evento.musica && <audio ref={audio} src={evento.musica} loop preload="auto" />}
      <Sobre evento={evento} invitado={invitado} alAbrir={abrir} />
      <Navegacion evento={evento} />
      <main className="overflow-x-clip">
        {evento.secciones.map((id) => (
          <div key={id}>{secciones[id]}</div>
        ))}
      </main>
      <footer className="overflow-x-clip pb-24 text-center text-xs text-white/80">
        <FranjaWiphala className="mb-6" />
        {evento.fraternidad?.nombre} · {evento.localidad} · {evento.anio}
      </footer>
      {evento.musica && <Musica audio={audio} />}
    </>
  )
}
