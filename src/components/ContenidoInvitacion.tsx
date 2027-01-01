import type { ReactNode } from 'react'
import type { Evento, Invitado, SeccionId } from '../types'
import { Portada } from './Portada'
import { CuentaRegresiva } from './CuentaRegresiva'
import { TarjetaLibro } from './TarjetaLibro'
import { Agradecimiento, Cierre, Invitacion, Oracion, Recomendaciones } from './Textos'
import { Cronograma } from './Cronograma'
import { Lugares } from './Lugares'
import { Localidad } from './Localidad'
import { Artistas } from './Artistas'
import { Galeria } from './Galeria'
import { Confirmacion } from './Confirmacion'
import { Auspiciadores, Calendario } from './Extras'
import { FranjaDorada } from './ui'

/**
 * Cuerpo principal de la invitación cargado de forma diferida (code-splitting)
 * para que la primera pantalla del QR (Sobre) aparezca casi al instante.
 */
export default function ContenidoInvitacion({ evento, invitado }: { evento: Evento; invitado: Invitado }) {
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
      <main className="relative z-10 overflow-x-clip">
        {evento.secciones.map((id) => (
          <div key={id}>{secciones[id]}</div>
        ))}
      </main>
      <footer className="relative z-10 overflow-x-clip pb-24 text-center text-xs text-white/80">
        <FranjaDorada className="mb-6 px-6" />
        {evento.fraternidad?.nombre} · {evento.anio}
      </footer>
    </>
  )
}
