import { useRef } from 'react'
import type { Evento, Invitado } from '../types'
import { fechaLarga } from '../lib/fecha'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Aparecer, FranjaWiphala, Ornamento } from './ui'
import textos from '../data/textos.json'

export function Portada({ evento, invitado }: { evento: Evento; invitado: Invitado }) {
  const { fraternidad, anfitriones } = evento
  const headerRef = useRef<HTMLElement>(null)

  useAnimacionScroll(headerRef, () => {
    const el = headerRef.current
    if (!el) return
    const scrub = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.5 }
    gsap.to('.capa-fondo', { yPercent: 18, scale: 1.12, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-virgen', { y: -38, scale: 1.04, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-iglesia', { y: -14, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-texto', { y: -22, opacity: 0.72, ease: 'none', scrollTrigger: scrub })
  })

  return (
    <header ref={headerRef} id="portada" className="brillo escena-3d relative flex min-h-[94svh] flex-col overflow-hidden">
      {evento.imagenFondoPortada && (
        <div className="capa-fondo pointer-events-none absolute inset-0 z-0 will-change-transform" aria-hidden>
          <img
            src={evento.imagenFondoPortada}
            alt=""
            className="size-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-fondo/90 via-fondo2/65 to-fondo" />
        </div>
      )}
      <FranjaWiphala className="relative z-10" />

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14 md:py-16">
        {/* Composición icónica: Virgen de Candelaria + Iglesia de Mallasa */}
        <Aparecer className="order-1">
          {evento.imagenPortada && (
            <figure className="relative isolate mx-auto w-[72%] max-w-xs sm:max-w-sm md:w-full">
              <div className="resplandor" aria-hidden />
              <div className="relative mx-auto flex aspect-[3/4] w-full items-end justify-center">
                <img
                  src={evento.imagenPortada}
                  alt={evento.advocacion}
                  className="capa-virgen relative z-10 max-h-full w-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)] will-change-transform"
                />
                {evento.imagenIglesiaPortada && (
                  <img
                    src={evento.imagenIglesiaPortada}
                    alt=""
                    aria-hidden
                    className="capa-iglesia pointer-events-none absolute bottom-0 left-1/2 z-20 w-[60%] -translate-x-1/2 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] will-change-transform"
                  />
                )}
              </div>
              <figcaption className="relative z-30 mx-auto -mt-3 w-fit rounded-full border border-oro/55 bg-fondo/90 px-5 py-1 text-center font-serif text-base font-semibold tracking-wider text-oro uppercase shadow-xl backdrop-blur">
                {evento.advocacion}
              </figcaption>
            </figure>
          )}
        </Aparecer>

        {/* Jerarquía tipográfica ceremonial */}
        <div className="capa-texto order-2 text-center will-change-transform md:text-left">
          <Aparecer>
            <span className="inline-flex items-center gap-2 rounded-full border border-oro/45 bg-oro/15 px-4 py-1 text-xs font-bold tracking-[0.26em] text-oro uppercase backdrop-blur-sm">
              ✦ {evento.titulo} ✦
            </span>
          </Aparecer>

          <Aparecer retraso={80}>
            <p className="mt-4 font-serif text-xl italic text-white/90 sm:text-2xl">{evento.lema}</p>
          </Aparecer>

          {fraternidad && (
            <Aparecer retraso={160}>
              <h1 className="titulo-festivo mt-3 text-[clamp(2.35rem,8vw,4.35rem)]">{fraternidad.nombre}</h1>
              {fraternidad.lema && (
                <p className="mt-2.5 text-xs font-bold tracking-[0.3em] text-oro/90 uppercase sm:text-sm">
                  ✦ {fraternidad.lema} ✦
                </p>
              )}
            </Aparecer>
          )}

          {/* Placa ceremonial de Prestes - Pasantes */}
          <Aparecer retraso={240}>
            <div className="panel-vidrio mt-6 rounded-2xl px-5 py-5 text-center md:text-left">
              <p className="font-script text-3xl text-oro sm:text-4xl">{anfitriones.titulo}</p>
              <ul className="mt-2 space-y-0.5 font-serif text-2xl font-bold text-white sm:text-[1.7rem]">
                {anfitriones.nombres.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              {anfitriones.subtitulo && (
                <p className="mt-1 font-serif text-xl italic text-oro">{anfitriones.subtitulo}</p>
              )}
              {anfitriones.hijos?.length ? (
                <p className="mt-2 text-sm text-white/80">
                  {textos.portada.hijos} {anfitriones.hijos.join(textos.portada.union)}
                </p>
              ) : null}
            </div>
          </Aparecer>

          <Aparecer retraso={320}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-4 py-2 text-xs font-semibold tracking-wide text-white/95 backdrop-blur sm:text-sm">
                <span className="text-oro">◆</span>
                {fechaLarga(evento.fecha)} · {evento.localidad}
              </p>
            </div>
            {invitado.nombre && (
              <p className="mt-3 text-sm text-white/85">
                {textos.portada.paraInvitado} <strong className="text-oro">{invitado.nombre}</strong>
              </p>
            )}
          </Aparecer>
        </div>
      </div>

      {/* Indicador sutil de scroll */}
      <div className="relative z-10 pb-5 text-center">
        <Ornamento className="mb-3 opacity-60" />
        <a
          href="#cuenta"
          aria-label="Deslizar hacia abajo"
          className="flotar-suave inline-flex flex-col items-center gap-1 text-[10px] font-semibold tracking-[0.28em] text-oro/80 uppercase transition hover:text-oro"
        >
          <span>Desliza</span>
          <span className="text-base leading-none">⌄</span>
        </a>
      </div>

      <FranjaWiphala className="relative z-10" />
    </header>
  )
}
