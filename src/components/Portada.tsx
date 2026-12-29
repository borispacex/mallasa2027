import { useRef } from 'react'
import type { Evento, Invitado } from '../types'
import { fechaLarga } from '../lib/fecha'
import { gsap, useAnimacionScroll } from '../lib/animacion'
import { Aparecer, FranjaDorada } from './ui'
import textos from '../data/textos.json'

export function Portada({ evento, invitado }: { evento: Evento; invitado: Invitado }) {
  const { fraternidad, anfitriones } = evento
  const headerRef = useRef<HTMLElement>(null)

  useAnimacionScroll(headerRef, () => {
    const el = headerRef.current
    if (!el) return
    const scrub = { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.45 }
    gsap.to('.capa-fondo', { yPercent: 16, scale: 1.1, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-virgen', { y: -26, scale: 1.03, ease: 'none', scrollTrigger: scrub })
    gsap.to('.capa-iglesia', { y: -10, ease: 'none', scrollTrigger: scrub })
  })

  return (
    <header
      ref={headerRef}
      id="portada"
      className="brillo escena-3d relative flex min-h-[100svh] flex-col justify-between overflow-hidden"
    >
      {/* Fondo panorámico de Mallasa con foco celestial esmeralda y oro */}
      {evento.imagenFondoPortada && (
        <div className="capa-fondo pointer-events-none absolute inset-0 z-0 will-change-transform" aria-hidden>
          <img
            src={evento.imagenFondoPortada}
            alt=""
            className="size-full object-cover object-center opacity-32"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_62%_at_50%_46%,rgb(255_226_110/0.24),transparent_62%),linear-gradient(180deg,color-mix(in_srgb,var(--c-fondo)_88%,transparent)_0%,color-mix(in_srgb,var(--c-fondo2)_50%,transparent)_46%,var(--c-fondo)_100%)]" />
        </div>
      )}

      <FranjaDorada className="relative z-10 px-6 pt-3 sm:pt-4" />

      {/* Composición bilateral 100 % simétrica en móvil y escritorio */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-5 py-3 text-center sm:px-8 sm:py-5">
        {/* Encabezado ceremonial */}
        <Aparecer className="flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-oro/55 bg-oro/15 px-4 py-1 text-[10px] font-bold tracking-[0.26em] text-oro uppercase shadow-[0_0_24px_rgba(255,212,59,0.28)] backdrop-blur-sm sm:text-xs">
            ✦ {evento.titulo} ✦
          </span>
          <p className="mt-1.5 font-serif text-base italic text-white/95 sm:mt-2 sm:text-xl">{evento.lema}</p>
          {fraternidad && (
            <>
              <h1 className="titulo-festivo mt-1 text-[clamp(1.7rem,6.2vw,3.3rem)]">
                {fraternidad.nombre}
              </h1>
              {fraternidad.lema && (
                <p className="mt-1 text-[10px] font-bold tracking-[0.28em] text-oro/95 uppercase sm:text-xs">
                  ✦ {fraternidad.lema} ✦
                </p>
              )}
            </>
          )}
        </Aparecer>

        {/* Altar central protagónico: Virgen de Candelaria grande y reluciente fundida con la Iglesia */}
        {evento.imagenPortada && (
          <Aparecer retraso={90} className="mt-1 w-full sm:mt-2">
            <figure className="relative isolate mx-auto flex h-[clamp(330px,49svh,440px)] w-full max-w-[390px] flex-col items-center justify-end sm:h-[clamp(400px,52svh,500px)] sm:max-w-[480px] lg:h-[clamp(460px,58svh,600px)] lg:max-w-[580px]">
              {/* Triple resplandor celestial envolvente */}
              <div className="resplandor" aria-hidden />
              <div className="resplandor-pulso" aria-hidden />
              <div className="halo-virgen" aria-hidden />

              {/* Estrellas titilantes simétricas alrededor de la corona y manto */}
              <span aria-hidden className="estrella-corona top-[3%] left-1/2 -translate-x-1/2" style={{ animationDelay: '0.2s' }}>✧</span>
              <span aria-hidden className="estrella-corona top-[8%] left-[20%]" style={{ animationDelay: '0s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[8%] right-[20%]" style={{ animationDelay: '1.0s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[22%] left-[10%]" style={{ animationDelay: '0.6s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[22%] right-[10%]" style={{ animationDelay: '1.6s' }}>✦</span>
              <span aria-hidden className="estrella-corona top-[40%] left-[6%]" style={{ animationDelay: '2.1s' }}>✧</span>
              <span aria-hidden className="estrella-corona top-[40%] right-[6%]" style={{ animationDelay: '1.3s' }}>✧</span>

              {/* Virgen grande con luz envolvente dorada (bordes suavizados en WebP + doble glow) */}
              <img
                src={evento.imagenPortada}
                alt={evento.advocacion}
                className="capa-virgen relative z-10 h-[92%] w-auto -translate-y-[6%] object-contain [filter:drop-shadow(0_0_14px_rgba(255,248,200,0.85))_drop-shadow(0_0_46px_rgba(255,208,54,0.65))] will-change-transform"
              />

              {/* Iglesia fundida suavemente al pie (costados y base desvanecidos sin bordes cuadrados) */}
              {evento.imagenIglesiaPortada && (
                <img
                  src={evento.imagenIglesiaPortada}
                  alt=""
                  aria-hidden
                  className="capa-iglesia pointer-events-none absolute bottom-0 left-1/2 z-20 h-[44%] w-auto -translate-x-1/2 object-contain [filter:drop-shadow(0_0_22px_rgba(255,218,85,0.45))_drop-shadow(0_10px_22px_rgba(0,0,0,0.45))] will-change-transform"
                />
              )}

              {/* Niebla luminosa dorada y velo esmeralda en la base para fundir por completo la escena */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -bottom-2 z-25 h-16 bg-[radial-gradient(ellipse_62%_75%_at_50%_75%,rgb(255_236_145/0.62),rgb(255_212_59/0.18)_45%,transparent_75%)] blur-md"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -bottom-3 z-26 h-12 bg-gradient-to-t from-fondo via-fondo/65 to-transparent"
              />

              <figcaption className="sr-only">{evento.advocacion}</figcaption>
            </figure>
          </Aparecer>
        )}

        {/* Placa simétrica de Prestes - Pasantes 2027 */}
        <Aparecer retraso={180} className="relative z-30 -mt-2 w-full max-w-xl sm:-mt-3">
          <div className="panel-vidrio relative overflow-hidden rounded-2xl px-4 py-3 text-center shadow-[0_14px_36px_rgba(0,0,0,0.42)] sm:px-7 sm:py-4">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-oro to-transparent"
            />
            <p className="font-script text-2xl leading-none text-oro sm:text-3xl">{anfitriones.titulo}</p>
            <ul className="mt-1 flex flex-col items-center gap-0.5 font-serif text-lg font-bold text-white sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:text-2xl">
              {anfitriones.nombres.map((n, idx) => (
                <li key={n} className="inline-flex items-center gap-3">
                  {idx > 0 && <span aria-hidden className="hidden text-sm text-oro sm:inline">·</span>}
                  <span>{n}</span>
                </li>
              ))}
            </ul>
            {anfitriones.subtitulo && (
              <p className="mt-0.5 font-serif text-base font-semibold italic text-oro sm:text-lg">
                {anfitriones.subtitulo}
              </p>
            )}
            {anfitriones.hijos?.length ? (
              <p className="mt-1 text-xs text-white/85 sm:text-sm">
                {textos.portada.hijos} {anfitriones.hijos.join(textos.portada.union)}
              </p>
            ) : null}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-oro/35 bg-black/30 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-white/95 backdrop-blur-sm sm:text-xs">
              <span className="text-oro">◆</span>
              <span className="capitalize">{fechaLarga(evento.fecha)}</span>
              <span className="text-oro/60">·</span>
              <span>{evento.localidad}</span>
            </p>
            {invitado.nombre && (
              <p className="rounded-full border border-oro/35 bg-oro/15 px-3.5 py-1.5 text-[11px] font-medium text-white sm:text-xs">
                {textos.portada.paraInvitado} <strong className="text-oro">{invitado.nombre}</strong>
              </p>
            )}
          </div>
        </Aparecer>
      </div>

      <FranjaDorada className="relative z-10 px-6 pb-3 sm:pb-4" />
    </header>
  )
}
