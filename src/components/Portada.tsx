import type { Evento, Invitado } from '../types'
import { fechaLarga } from '../lib/fecha'
import { Aparecer, FranjaWiphala } from './ui'
import textos from '../data/textos.json'

export function Portada({ evento, invitado }: { evento: Evento; invitado: Invitado }) {
  const { fraternidad, anfitriones } = evento
  return (
    <header id="portada" className="brillo relative overflow-hidden">
      <FranjaWiphala />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14 md:pt-16 md:pb-24">
        <Aparecer className="order-2 md:order-1">
          {evento.imagenPortada && (
            <figure className="relative isolate mx-auto w-[78%] max-w-sm md:w-full">
              <div className="resplandor" aria-hidden />
              <div className="absolute -inset-3 rounded-t-full bg-gradient-to-b from-oro via-oro-oscuro to-rojo shadow-2xl" />
              <div className="absolute -inset-1 rounded-t-full bg-fondo" />
              <img
                src={evento.imagenPortada}
                alt={evento.advocacion}
                className="relative aspect-[3/4] w-full rounded-t-full object-cover"
              />
              <figcaption className="titulo-oro absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-fondo px-5 py-1 text-center text-lg whitespace-nowrap shadow-lg ring-2 ring-oro">
                {evento.advocacion}
              </figcaption>
            </figure>
          )}
        </Aparecer>

        <div className="order-1 text-center md:order-2 md:text-left">
          <Aparecer>
            <span className="inline-block rounded-full bg-gradient-to-b from-oro to-oro-oscuro px-6 py-1.5 font-titulo text-xl text-[#3a2300] shadow-lg sm:text-2xl">
              {evento.titulo}
            </span>
          </Aparecer>
          <Aparecer retraso={100}>
            <p className="titulo-festivo mt-5 text-2xl sm:text-3xl">{evento.lema}</p>
          </Aparecer>
          {fraternidad && (
            <Aparecer retraso={200}>
              <h1 className="titulo-festivo mt-4 text-[clamp(2.6rem,9vw,4.6rem)]">{fraternidad.nombre}</h1>
              {fraternidad.lema && (
                <p className="mt-3 font-serif text-2xl font-bold tracking-[0.2em] text-white uppercase">
                  {fraternidad.lema}
                </p>
              )}
            </Aparecer>
          )}
          <Aparecer retraso={300}>
            <p className="mt-6 font-script text-4xl text-oro sm:text-5xl">{anfitriones.titulo}</p>
            <ul className="mt-2 space-y-1 text-xl font-extrabold text-white sm:text-2xl">
              {anfitriones.nombres.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            {anfitriones.hijos?.length ? (
              <p className="mt-2 text-white/85">{textos.portada.hijos} {anfitriones.hijos.join(textos.portada.union)}</p>
            ) : null}
          </Aparecer>
          <Aparecer retraso={400}>
            <p className="mt-6 inline-block rounded-xl bg-white/10 px-4 py-2 font-semibold text-white ring-1 ring-white/20 backdrop-blur">
              {fechaLarga(evento.fecha)} · {evento.localidad}
            </p>
            {invitado.nombre && (
              <p className="mt-4 text-white/90">
                {textos.portada.paraInvitado} <strong className="text-oro">{invitado.nombre}</strong>
              </p>
            )}
          </Aparecer>
        </div>
      </div>
      <FranjaWiphala />
    </header>
  )
}
