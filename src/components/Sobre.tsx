import { useEffect, useState } from 'react'
import type { Evento, Invitado } from '../types'
import { FranjaWiphala, Icono } from './ui'
import textos from '../data/textos.json'

/**
 * Primera pantalla. El clic en "Abrir invitación" es lo que permite iniciar la música
 * (los navegadores, sobre todo iPhone, bloquean el audio sin una acción del usuario).
 */
export function Sobre({
  evento,
  invitado,
  alAbrir,
}: {
  evento: Evento
  invitado: Invitado
  alAbrir: () => void
}) {
  const [saliendo, setSaliendo] = useState(false)
  const [oculto, setOculto] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('bloqueado', !oculto)
    return () => document.body.classList.remove('bloqueado')
  }, [oculto])

  if (oculto) return null

  const abrir = () => {
    alAbrir()
    setSaliendo(true)
    setTimeout(() => setOculto(true), 800)
  }

  return (
    <div
      className={`brillo fixed inset-0 z-50 flex flex-col overflow-y-auto bg-gradient-to-b from-fondo via-fondo2 to-fondo transition-all duration-700 ${
        saliendo ? 'pointer-events-none scale-105 opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="Invitación"
    >
      <FranjaWiphala />
      <div className="relative z-10 m-auto flex w-full max-w-md flex-col items-center px-6 py-10 text-center">
        <p className="titulo-oro text-2xl tracking-wide sm:text-3xl">{evento.titulo}</p>
        <p className="mt-2 font-serif text-lg italic text-white/90">{evento.lema}</p>

        {evento.imagenPortada && (
          <div className="relative mt-6 w-40 sm:w-48">
            <div className="absolute -inset-2 rounded-t-full bg-gradient-to-b from-oro to-oro-oscuro" />
            <img
              src={evento.imagenPortada}
              alt={evento.advocacion}
              className="relative aspect-[3/4] w-full rounded-t-full object-cover"
            />
          </div>
        )}

        {evento.fraternidad && (
          <h1 className="titulo-festivo mt-6 text-3xl sm:text-4xl">{evento.fraternidad.nombre}</h1>
        )}

        {/* Etiqueta "Señor(a): ... Presente" como en la invitación impresa */}
        <div className="mt-8 w-full rounded-xl border-2 border-oro bg-gradient-to-b from-[#fff9e6] to-pergamino px-5 py-4 text-left text-tinta shadow-xl">
          <p className="font-script text-2xl text-rojo">{textos.sobre.saludo}</p>
          <p className="min-h-7 border-b border-dotted border-tinta/50 pb-1 text-lg font-bold">
            {invitado.nombre ?? textos.sobre.invitadoGeneral}
          </p>
          <p className="mt-1 text-right font-script text-xl text-rojo">{textos.sobre.presente}</p>
          {invitado.nombre && (
            <p className="mt-2 text-center text-sm font-semibold">
              {textos.cupos.antes} <span className="text-rojo">{invitado.cupos}</span>{' '}
              {invitado.cupos === 1 ? textos.cupos.lugar : textos.cupos.lugares} {textos.cupos.despues}
            </p>
          )}
        </div>

        <button type="button" onClick={abrir} className="boton-oro mt-8 text-lg">
          <Icono nombre="sobre" /> {textos.sobre.abrir}
        </button>
        {evento.musica && <p className="mt-3 text-xs text-white/70">{textos.sobre.avisoMusica}</p>}
      </div>
      <FranjaWiphala />
    </div>
  )
}
